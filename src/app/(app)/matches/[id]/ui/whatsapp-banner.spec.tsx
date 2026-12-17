import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ContactStatus } from "@/interfaces/chat";
import { WhatsappBanner, contactBannerState } from "./whatsapp-banner";

function renderBanner(contact: ContactStatus) {
  const onAccept = vi.fn();
  const onRevoke = vi.fn();
  render(<WhatsappBanner contact={contact} otherDogName="Max" pending={false} errorCode={null} onAccept={onAccept} onRevoke={onRevoke} />);
  return { onAccept, onRevoke };
}

describe("contactBannerState", () => {
  it("maps the contact response to the four states", () => {
    expect(contactBannerState({ mine: "NONE", other: "NONE", otherWhatsapp: null })).toBe("none");
    expect(contactBannerState({ mine: "ACCEPTED", other: "NONE", otherWhatsapp: null })).toBe("waiting");
    expect(contactBannerState({ mine: "NONE", other: "ACCEPTED", otherWhatsapp: null })).toBe("other-accepted");
    expect(contactBannerState({ mine: "ACCEPTED", other: "ACCEPTED", otherWhatsapp: "+573001234567" })).toBe("shared");
  });
});

describe("WhatsappBanner", () => {
  it("offers to share when nobody accepted", async () => {
    const { onAccept } = renderBanner({ mine: "NONE", other: "NONE", otherWhatsapp: null });
    expect(screen.getByRole("heading", { name: "Compartir WhatsApp" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Aceptar compartir mi WhatsApp" }));
    expect(onAccept).toHaveBeenCalled();
  });

  it("waits for the other owner after accepting", async () => {
    const { onRevoke } = renderBanner({ mine: "ACCEPTED", other: "NONE", otherWhatsapp: null });
    expect(screen.getByRole("heading", { name: "Aceptaste compartir tu WhatsApp" })).toBeInTheDocument();
    expect(screen.getByText("Falta que el dueño de Max también acepte. Hasta entonces nadie ve ningún número.")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Retirar mi aceptación" }));
    expect(onRevoke).toHaveBeenCalled();
  });

  it("tells that the other owner accepted, without a number", () => {
    renderBanner({ mine: "NONE", other: "ACCEPTED", otherWhatsapp: null });
    expect(screen.getByRole("heading", { name: "El dueño de Max aceptó compartir su WhatsApp" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Aceptar compartir mi WhatsApp" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Abrir en WhatsApp/ })).not.toBeInTheDocument();
  });

  it("shows the number and the WhatsApp link when both accepted", async () => {
    const { onRevoke } = renderBanner({ mine: "ACCEPTED", other: "ACCEPTED", otherWhatsapp: "+573001234567" });
    expect(screen.getByRole("heading", { name: "Los dos aceptaron compartir WhatsApp" })).toBeInTheDocument();
    expect(screen.getByText("+57 300 123 4567")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Abrir en WhatsApp" })).toHaveAttribute("href", "https://wa.me/573001234567");
    await userEvent.click(screen.getByRole("button", { name: "Dejar de compartir el mío" }));
    expect(onRevoke).toHaveBeenCalled();
  });
});
