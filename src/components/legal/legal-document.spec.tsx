import { render, screen } from "@testing-library/react";
import { privacySections } from "@/app/(public)/privacy/privacy-sections";
import { termsSections } from "@/app/(public)/terms/terms-sections";
import { seriousViolations } from "@/test/axe";
import { LegalDocument } from "./legal-document";

describe("LegalDocument", () => {
  it("marks the data controller and the rights contact as placeholders in the privacy policy", () => {
    render(<LegalDocument title="Política de tratamiento de datos" intro={<p>Intro</p>} sections={privacySections} />);
    expect(screen.getByText("[NOMBRE DEL RESPONSABLE DEL TRATAMIENTO]").tagName).toBe("MARK");
    expect(screen.getAllByText("[CORREO PARA EJERCER DERECHOS]").length).toBeGreaterThan(0);
    expect(screen.getByText("Versión del 9 de diciembre de 2026")).toBeInTheDocument();
    for (const provider of ["Clerk:", "Cloudinary:", "Vercel:", "Railway:", "Resend:"]) {
      expect(screen.getByText(provider)).toBeInTheDocument();
    }
  });

  it("says in the terms that the app only connects owners and does not replace the vet", () => {
    render(<LegalDocument title="Términos de uso" intro={<p>Intro</p>} sections={termsSections("soporte@dogmatch.co")} />);
    expect(screen.getByText(/DogMatch solo conecta dueños. No reemplaza el criterio de tu veterinario/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "soporte@dogmatch.co" })).toHaveAttribute("href", "mailto:soporte@dogmatch.co");
  });

  it("links every section from the table of contents without serious accessibility violations", async () => {
    const { container } = render(<LegalDocument title="Términos de uso" intro={<p>Intro</p>} sections={termsSections("")} />);
    expect(screen.getByRole("link", { name: "Qué es DogMatch" })).toHaveAttribute("href", "#servicio");
    expect(await seriousViolations(container)).toEqual([]);
  });
});
