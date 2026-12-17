import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { DocumentSummary } from "@/interfaces/verification";
import { renderWithQuery } from "@/test/render-with-query";
import { VerificationSection } from "./verification-section";

const uploadToCloudinary = vi.fn();
const submitDocument = vi.fn();

vi.mock("@/lib/cloudinary-upload", () => ({ uploadToCloudinary: (file: File, kind: string) => uploadToCloudinary(file, kind) }));
vi.mock("@/actions/verification/submit-document", () => ({
  submitDocument: (dogId: string, type: string, uploadId: string) => submitDocument(dogId, type, uploadId),
}));
vi.mock("@/actions/verification/get-documents", () => ({ getDocuments: vi.fn() }));

const none = (type: DocumentSummary["type"]): DocumentSummary => ({
  type,
  status: null,
  rejectionReason: null,
  validUntil: null,
  submittedAt: null,
  attemptsLeft: 4,
  exhausted: false,
});

const approvedCard: DocumentSummary = { ...none("VACCINATION_CARD"), status: "APPROVED", validUntil: "2099-03-14", submittedAt: "2026-12-01T10:00:00.000Z" };

function renderSection(documents: DocumentSummary[], verified = false) {
  renderWithQuery(
    <VerificationSection
      dogId="dog-1"
      initialDocuments={documents}
      verification={{ verified, kinds: verified ? ["VACCINATION_CARD"] : [], inReview: false }}
      supportEmail="soporte@example.com"
    />,
  );
}

describe("VerificationSection", () => {
  beforeEach(() => {
    uploadToCloudinary.mockReset();
    submitDocument.mockReset();
  });

  it("shows the approved card with its expiry and the verified badge", () => {
    renderSection([approvedCard, none("PEDIGREE")], true);
    expect(screen.getByText("Verificado · Vacunas")).toBeInTheDocument();
    expect(screen.getByText("Vale hasta el 14 de marzo de 2099. Después de esa fecha deja de contar.")).toBeInTheDocument();
  });

  it("shows the rejection reason and the attempts left", () => {
    renderSection([approvedCard, { ...none("PEDIGREE"), status: "REJECTED", rejectionReason: "el nombre no coincide", attemptsLeft: 3 }]);
    expect(screen.getByText("Motivo: el nombre no coincide")).toBeInTheDocument();
    expect(screen.getByText("Te quedan 3 intentos.")).toBeInTheDocument();
  });

  it("does not offer a type that is in review", () => {
    renderSection([approvedCard, { ...none("PEDIGREE"), status: "PENDING", submittedAt: "2026-12-08T10:00:00.000Z" }]);
    expect(screen.getByText("Un administrador lo está revisando. Respondemos en unas 48 horas.")).toBeInTheDocument();
    expect(screen.queryByRole("radio", { name: "Pedigrí" })).not.toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Carné de vacunas" })).toBeChecked();
  });

  it("hides the file picker when no type can be sent and links to support", () => {
    renderSection([
      { ...none("VACCINATION_CARD"), status: "PENDING", submittedAt: "2026-12-08T10:00:00.000Z" },
      { ...none("PEDIGREE"), status: "REJECTED", rejectionReason: "no se lee", attemptsLeft: 0, exhausted: true },
    ]);
    expect(screen.queryByLabelText(/Elegir una foto o un PDF/)).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Enviar a revisión" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Escribir por correo" })).toHaveAttribute("href", "mailto:soporte@example.com");
  });

  it("uploads the chosen document and sends it to review", async () => {
    uploadToCloudinary.mockResolvedValue({ publicId: "doc-1" });
    submitDocument.mockResolvedValue({ ok: true, data: [approvedCard, { ...none("PEDIGREE"), status: "PENDING", submittedAt: "2026-12-09T10:00:00.000Z" }] });
    const user = userEvent.setup();
    renderSection([approvedCard, none("PEDIGREE")]);
    await user.click(screen.getByRole("radio", { name: "Pedigrí" }));
    const file = new File(["%PDF"], "pedigri.pdf", { type: "application/pdf" });
    await user.upload(screen.getByLabelText(/Elegir una foto o un PDF/), file);
    expect(screen.getByText("pedigri.pdf")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Enviar a revisión" }));
    expect(uploadToCloudinary).toHaveBeenCalledWith(file, "VERIFICATION_DOCUMENT");
    expect(submitDocument).toHaveBeenCalledWith("dog-1", "PEDIGREE", "doc-1");
    const list = screen.getByRole("list", { name: "Documentos" });
    expect(await within(list).findByText("En revisión")).toBeInTheDocument();
  });

  it("names a file that cannot be used", async () => {
    const user = userEvent.setup({ applyAccept: false });
    renderSection([none("VACCINATION_CARD"), none("PEDIGREE")]);
    await user.upload(screen.getByLabelText(/Elegir una foto o un PDF/), new File(["x"], "carne-luna.docx", { type: "application/msword" }));
    expect(screen.getByRole("alert")).toHaveTextContent("«carne-luna.docx» no se puede usar. Sube una foto o un PDF de hasta 10 MB.");
    expect(uploadToCloudinary).not.toHaveBeenCalled();
  });
});
