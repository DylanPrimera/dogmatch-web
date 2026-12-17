import { render, screen, within } from "@testing-library/react";
import { seriousViolations } from "@/test/axe";
import { Benefits } from "./benefits";
import { ClosingCta } from "./closing-cta";
import { Faq } from "./faq";
import { Hero } from "./hero";
import { HowItWorks } from "./how-it-works";
import { PhotoCredits } from "./photo-credits";
import { Rules } from "./rules";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { VerificationBand } from "./verification-band";

vi.mock("@/config/support", () => ({ supportEmail: () => "soporte@dogmatch.co" }));

function Landing() {
  return (
    <div>
      <SiteHeader showSections />
      <main id="content">
        <Hero />
        <Benefits />
        <HowItWorks />
        <Rules />
        <VerificationBand />
        <Faq />
        <ClosingCta />
      </main>
      <SiteFooter />
      <PhotoCredits />
    </div>
  );
}

describe("Landing", () => {
  it("sends both calls to action to the sign-up and Entrar to the sign-in", () => {
    render(<Landing />);
    const ctas = screen.getAllByRole("link", { name: "Crear el perfil de mi perro" });
    expect(ctas).toHaveLength(2);
    ctas.forEach((link) => expect(link).toHaveAttribute("href", "/auth/register"));
    expect(screen.getByRole("link", { name: "Entrar" })).toHaveAttribute("href", "/auth/login");
    screen.getAllByRole("link", { name: "Cómo funciona" }).forEach((link) => expect(link).toHaveAttribute("href", "#como-funciona"));
  });

  it("links the legal pages and the contact email from the footer", () => {
    render(<Landing />);
    const legal = within(screen.getByRole("navigation", { name: "Legal" }));
    expect(legal.getByRole("link", { name: "Términos" })).toHaveAttribute("href", "/terms");
    expect(legal.getByRole("link", { name: "Tratamiento de datos" })).toHaveAttribute("href", "/privacy");
    expect(legal.getByRole("link", { name: "Contacto" })).toHaveAttribute("href", "mailto:soporte@dogmatch.co");
  });

  it("credits the authors and licenses of the example photos", () => {
    render(<Landing />);
    expect(screen.getByText(/de Dietmar Rabich/)).toBeInTheDocument();
    expect(screen.getByText(/de John Haslam/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "CC BY-SA 4.0" })).toHaveAttribute("href", "https://creativecommons.org/licenses/by-sa/4.0/deed.es");
    expect(screen.getByRole("link", { name: "CC BY 2.0" })).toHaveAttribute("href", "https://creativecommons.org/licenses/by/2.0/deed.es");
  });

  it("describes the example photos in Spanish", () => {
    render(<Landing />);
    expect(screen.getByAltText("Golden Retriever de pelo claro mirando hacia la derecha, foto de ejemplo")).toBeInTheDocument();
    expect(screen.getByAltText("Border Collie blanco y marrón mirando a la cámara, foto de ejemplo")).toBeInTheDocument();
  });

  it("has no serious accessibility violations", async () => {
    const { container } = render(<Landing />);
    expect(await seriousViolations(container)).toEqual([]);
  });
});
