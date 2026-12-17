import { render } from "@testing-library/react";
import { onboardingDogFlow } from "@/config/dog-flows";
import type { Me } from "@/interfaces/user";
import { OnboardingDraftProvider } from "@/store/onboarding-draft-context";
import { breedsFixture } from "@/test/breeds-fixture";
import { seriousViolations } from "@/test/axe";
import { renderWithQuery } from "@/test/render-with-query";
import { DogForm } from "./dog/ui/dog-form";
import { LegalForm } from "./legal/ui/legal-form";
import { PhotosStep } from "./photos/ui/photos-step";
import { ProfileForm } from "./profile/ui/profile-form";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn(), replace: vi.fn() }) }));
vi.mock("@/actions/users/update-me", () => ({ updateMe: vi.fn() }));
vi.mock("@/actions/breeds/get-municipalities", () => ({ getMunicipalities: async () => ({ ok: true, data: [] }) }));
vi.mock("@/lib/cloudinary-upload", () => ({ maxUploadBytes: 10 * 1024 * 1024, uploadToCloudinary: vi.fn() }));

const me: Me = {
  id: "user-1",
  email: "ana@correo.com",
  role: "USER",
  municipality: null,
  hasLocation: false,
  whatsappNumber: null,
  activeDogId: null,
  notifyMatchEmail: true,
  notifyOfflineMessageEmail: true,
  onboardingStep: "PROFILE",
};

describe("Onboarding accessibility", () => {
  it("has no serious violations in the legal step", async () => {
    const { container } = renderWithQuery(<LegalForm />);
    expect(await seriousViolations(container)).toEqual([]);
  });

  it("has no serious violations in the profile step", async () => {
    const { container } = renderWithQuery(<ProfileForm me={me} />);
    expect(await seriousViolations(container)).toEqual([]);
  });

  it("has no serious violations in the dog step", async () => {
    const { container } = render(<DogForm breeds={breedsFixture} initial={null} backHref="/onboarding/profile" onSubmit={vi.fn()} />);
    expect(await seriousViolations(container)).toEqual([]);
  });

  it("has no serious violations in the photos step", async () => {
    const { container } = render(
      <OnboardingDraftProvider initialDog={{ name: "Luna", breed: breedsFixture[0], sex: "FEMALE", birthDate: "2024-03-14", bio: "" }}>
        <PhotosStep flow={onboardingDogFlow} />
      </OnboardingDraftProvider>,
    );
    expect(await seriousViolations(container)).toEqual([]);
  });
});
