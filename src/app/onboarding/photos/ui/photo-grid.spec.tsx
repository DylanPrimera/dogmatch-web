import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { onboardingDogFlow } from "@/config/dog-flows";
import { OnboardingDraftProvider, type DogDraft } from "@/store/onboarding-draft-context";
import { breedsFixture } from "@/test/breeds-fixture";
import { PhotosStep } from "./photos-step";

const uploadToCloudinary = vi.fn();
const push = vi.fn();
const replace = vi.fn();

vi.mock("@/lib/cloudinary-upload", () => ({
  maxUploadBytes: 10 * 1024 * 1024,
  uploadToCloudinary: (file: File, kind: string) => uploadToCloudinary(file, kind),
}));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push, replace }) }));

const luna: DogDraft = { name: "Luna", breed: breedsFixture[0], sex: "FEMALE", birthDate: "2024-03-14", bio: "" };

function photo(name: string, size = 1024): File {
  const file = new File([new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46])], name, { type: "image/jpeg" });
  Object.defineProperty(file, "size", { value: size });
  return file;
}

function renderStep(dog: DogDraft | null = luna) {
  return render(
    <OnboardingDraftProvider initialDog={dog}>
      <PhotosStep flow={onboardingDogFlow} />
    </OnboardingDraftProvider>,
  );
}

describe("PhotosStep", () => {
  beforeEach(() => {
    uploadToCloudinary.mockReset();
    push.mockReset();
    replace.mockReset();
    vi.stubGlobal("URL", Object.assign(URL, { createObjectURL: () => "blob:preview" }));
    let index = 0;
    uploadToCloudinary.mockImplementation(async () => {
      index += 1;
      return { publicId: `dogmatch/users/u1/photos/p${index}` };
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("asks for a second photo with one photo and keeps Continuar disabled", async () => {
    const user = userEvent.setup();
    renderStep();
    const [firstInput] = document.querySelectorAll<HTMLInputElement>('input[type="file"]');
    await user.upload(firstInput, photo("luna.jpg"));
    expect(await screen.findByText("1 de 6")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Necesitas al menos 2 fotos para continuar.");
    expect(screen.getByRole("button", { name: /Continuar/ })).toBeDisabled();
    expect(screen.getByText("Principal")).toBeInTheDocument();
  });

  it("does not upload a photo over 10 MB and explains why", async () => {
    const user = userEvent.setup();
    renderStep();
    const [firstInput] = document.querySelectorAll<HTMLInputElement>('input[type="file"]');
    await user.upload(firstInput, [photo("luna.jpg"), photo("luna-parque.heic", 14 * 1024 * 1024)]);
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "La foto «luna-parque.heic» pesa 14 MB y no se subió. El máximo es 10 MB por foto. Necesitas al menos 2 fotos para continuar.",
    );
    expect(screen.getByText("No se subió")).toBeInTheDocument();
    expect(uploadToCloudinary).toHaveBeenCalledTimes(1);
  });

  it("does not upload an unsupported format and names the file", async () => {
    const user = userEvent.setup({ applyAccept: false });
    renderStep();
    const [firstInput] = document.querySelectorAll<HTMLInputElement>('input[type="file"]');
    const gif = new File([new Uint8Array([0x47, 0x49, 0x46, 0x38, 0x39, 0x61, 0x01, 0x00])], "luna.gif", { type: "image/gif" });
    await user.upload(firstInput, [photo("luna.jpg"), gif]);
    expect(await screen.findByRole("alert")).toHaveTextContent("La foto «luna.gif» no se subió. Ese archivo no se puede usar.");
    expect(uploadToCloudinary).toHaveBeenCalledTimes(1);
  });

  it("uploads an AVIF photo", async () => {
    const user = userEvent.setup();
    renderStep();
    const [firstInput] = document.querySelectorAll<HTMLInputElement>('input[type="file"]');
    const avifBytes = new Uint8Array([0, 0, 0, 0x20, 0x66, 0x74, 0x79, 0x70, 0x61, 0x76, 0x69, 0x66, 0, 0, 0, 0, 0x61, 0x76, 0x69, 0x66]);
    await user.upload(firstInput, [new File([avifBytes], "luna.avif", { type: "image/avif" }), photo("b.jpg")]);
    await waitFor(() => expect(screen.getByRole("button", { name: /Continuar/ })).toBeEnabled());
    expect(uploadToCloudinary).toHaveBeenCalledTimes(2);
  });

  it("continues to verification with two photos", async () => {
    const user = userEvent.setup();
    renderStep();
    const [firstInput] = document.querySelectorAll<HTMLInputElement>('input[type="file"]');
    await user.upload(firstInput, [photo("a.jpg"), photo("b.jpg")]);
    await waitFor(() => expect(screen.getByRole("button", { name: /Continuar/ })).toBeEnabled());
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Continuar/ }));
    expect(push).toHaveBeenCalledWith("/onboarding/verification");
  });

  it("sends the owner back to the dog step without a draft", () => {
    renderStep(null);
    expect(replace).toHaveBeenCalledWith("/onboarding/dog");
  });
});
