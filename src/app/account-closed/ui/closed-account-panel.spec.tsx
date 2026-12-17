import { render, screen } from "@testing-library/react";
import { ClosedAccountPanel } from "./closed-account-panel";

vi.mock("@clerk/nextjs", () => ({ SignOutButton: ({ children }: { children: React.ReactNode }) => children }));

describe("ClosedAccountPanel", () => {
  it("explains the closure and offers the appeal email", () => {
    render(<ClosedAccountPanel supportEmail="soporte@example.com" />);
    expect(screen.getByRole("heading", { name: "Tu cuenta está cerrada" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Apelar por correo/ })).toHaveAttribute(
      "href",
      "mailto:soporte@example.com?subject=Apelaci%C3%B3n%20de%20cuenta%20cerrada",
    );
    expect(screen.getByRole("button", { name: "Cerrar sesión" })).toBeInTheDocument();
  });
});
