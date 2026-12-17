export interface DogFlow {
  formPath: string;
  photosPath: string;
  verificationPath: string;
  backFromForm: string;
  donePath: string;
}

export const onboardingDogFlow: DogFlow = {
  formPath: "/onboarding/dog",
  photosPath: "/onboarding/photos",
  verificationPath: "/onboarding/verification",
  backFromForm: "/onboarding/profile",
  donePath: "/discover",
};

export const newDogFlow: DogFlow = {
  formPath: "/dogs/new",
  photosPath: "/dogs/new/photos",
  verificationPath: "/dogs/new/verification",
  backFromForm: "/profile",
  donePath: "/profile",
};
