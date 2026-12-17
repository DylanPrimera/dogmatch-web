import { render, screen } from "@testing-library/react";
import { WhatsappField } from "./whatsapp-field";

describe("WhatsappField", () => {
  it("shows the 10 digit error returned by the API", () => {
    render(<WhatsappField value="300 123 45" onChange={() => undefined} errorCode="WHATSAPP_INVALID" />);
    const input = screen.getByRole("textbox", { name: /WhatsApp/ });
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Revisa el número: debe tener 10 dígitos, por ejemplo 300 123 4567.");
  });

  it("shows the privacy hint without error", () => {
    render(<WhatsappField value="" onChange={() => undefined} />);
    expect(screen.getByRole("textbox", { name: /WhatsApp/ })).toHaveAccessibleDescription(/Solo se muestra a otro dueño/);
  });
});

describe("WhatsappField when the number is needed", () => {
  it("drops the optional mark and requires the number", () => {
    render(<WhatsappField value="" onChange={() => undefined} optional={false} />);
    const input = screen.getByRole("textbox", { name: "WhatsApp" });
    expect(input).toBeRequired();
    expect(screen.queryByText("(opcional)")).not.toBeInTheDocument();
  });
});
