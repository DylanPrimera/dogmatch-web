import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { onboardingDogFlow } from "@/config/dog-flows";
import { OnboardingDraftProvider } from "@/store/onboarding-draft-context";
import { breedsFixture } from "@/test/breeds-fixture";
import { renderWithQuery } from "@/test/render-with-query";
import { VerificationStep } from "./verification-step";

const createDog = vi.fn();
const uploadToCloudinary = vi.fn();
const submitDocument = vi.fn();
const push = vi.fn();
const replace = vi.fn();

vi.mock("@/actions/dogs/create-dog", () => ({ createDog: (input: unknown) => createDog(input) }));
vi.mock("@/lib/cloudinary-upload", () => ({ uploadToCloudinary: (file: File, kind: string) => uploadToCloudinary(file, kind) }));
vi.mock("@/actions/verification/submit-document", () => ({
  submitDocument: (dogId: string, type: string, uploadId: string) => submitDocument(dogId, type, uploadId),
}));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push, replace }) }));

function renderStep() {
  renderWithQuery(
    <OnboardingDraftProvider
      initialDog={{ name: "Luna", breed: breedsFixture[0], sex: "FEMALE", birthDate: "2024-03-14", bio: "Juguetona" }}
      initialPhotos={[
        { publicId: "p1", previewUrl: "blob:1" },
        { publicId: "p2", previewUrl: "blob:2" },
      ]}
    >
      <VerificationStep flow={onboardingDogFlow} />
    </OnboardingDraftProvider>,
  );
}

describe("VerificationStep", () => {
  beforeEach(() => {
    createDog.mockReset();
    uploadToCloudinary.mockReset();
    submitDocument.mockReset();
    push.mockReset();
    replace.mockReset();
  });

  it("creates the dog with Ahora no and goes to Descubrir", async () => {
    createDog.mockResolvedValue({ ok: true, data: { id: "dog-1" } });
    const user = userEvent.setup();
    renderStep();
    expect(screen.getByRole("button", { name: "Enviar y crear perfil" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Ahora no" }));
    expect(createDog).toHaveBeenCalledWith({
      name: "Luna",
      breedSlug: "golden-retriever",
      sex: "FEMALE",
      birthDate: "2024-03-14",
      bio: "Juguetona",
      photoUploadIds: ["p1", "p2"],
    });
    expect(push).toHaveBeenCalledWith("/discover");
  });

  it("shows the API error in Spanish", async () => {
    createDog.mockResolvedValue({ ok: false, error: { code: "BREED_BLOCKED" } });
    const user = userEvent.setup();
    renderStep();
    await user.click(screen.getByRole("button", { name: "Ahora no" }));
    expect(screen.getByRole("alert")).toHaveTextContent(/no está permitida en DogMatch/);
    expect(push).not.toHaveBeenCalled();
  });

  it("keeps the error visible and asks for new photos when they were discarded", async () => {
    createDog.mockResolvedValue({ ok: false, error: { code: "FILE_TYPE_NOT_ALLOWED" } });
    const user = userEvent.setup();
    renderStep();
    await user.click(screen.getByRole("button", { name: "Ahora no" }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Hay un problema con las fotos de Luna, no con la verificación. Ese archivo no se puede usar. Sube una foto de hasta 10 MB. Vuelve al paso de fotos y súbelas de nuevo.",
    );
    expect(screen.getByRole("link", { name: "Volver al paso de fotos" })).toHaveAttribute("href", "/onboarding/photos");
    expect(screen.getByRole("button", { name: "Ahora no" })).toBeDisabled();
    expect(replace).not.toHaveBeenCalled();
  });

  it("creates the dog and then sends the document to review", async () => {
    uploadToCloudinary.mockResolvedValue({ publicId: "doc-1" });
    createDog.mockResolvedValue({ ok: true, data: { id: "dog-1" } });
    submitDocument.mockResolvedValue({ ok: true, data: [] });
    const user = userEvent.setup();
    renderStep();
    await user.click(screen.getByRole("radio", { name: "Pedigrí" }));
    const file = new File(["%PDF"], "carne-luna.pdf", { type: "application/pdf" });
    await user.upload(screen.getByLabelText(/Elegir una foto o un PDF/), file);
    expect(screen.getByText("carne-luna.pdf")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Enviar y crear perfil" }));
    expect(uploadToCloudinary).toHaveBeenCalledWith(file, "VERIFICATION_DOCUMENT");
    expect(createDog).toHaveBeenCalled();
    expect(submitDocument).toHaveBeenCalledWith("dog-1", "PEDIGREE", "doc-1");
    expect(push).toHaveBeenCalledWith("/discover");
  });

  it("lets the owner remove the chosen document", async () => {
    const user = userEvent.setup();
    renderStep();
    await user.upload(screen.getByLabelText(/Elegir una foto o un PDF/), new File(["%PDF"], "carne.pdf", { type: "application/pdf" }));
    await user.click(screen.getByRole("button", { name: "Quitar el documento" }));
    expect(screen.getByRole("button", { name: "Enviar y crear perfil" })).toBeDisabled();
  });

  it("names a file that cannot be used and does not create the dog", async () => {
    const user = userEvent.setup({ applyAccept: false });
    renderStep();
    await user.upload(screen.getByLabelText(/Elegir una foto o un PDF/), new File(["x"], "carne-luna.docx", { type: "application/msword" }));
    expect(screen.getByRole("alert")).toHaveTextContent("«carne-luna.docx» no se puede usar. Sube una foto o un PDF de hasta 10 MB.");
    expect(screen.getByRole("button", { name: "Enviar y crear perfil" })).toBeDisabled();
    expect(createDog).not.toHaveBeenCalled();
  });

  it("opens the dog page when the document fails after the dog was created", async () => {
    uploadToCloudinary.mockResolvedValue({ publicId: "doc-1" });
    createDog.mockResolvedValue({ ok: true, data: { id: "dog-1" } });
    submitDocument.mockResolvedValue({ ok: false, error: { code: "FILE_TYPE_NOT_ALLOWED" } });
    const user = userEvent.setup();
    renderStep();
    await user.upload(screen.getByLabelText(/Elegir una foto o un PDF/), new File(["%PDF"], "carne.pdf", { type: "application/pdf" }));
    await user.click(screen.getByRole("button", { name: "Enviar y crear perfil" }));
    expect(push).toHaveBeenCalledWith("/dogs/dog-1");
  });
});
