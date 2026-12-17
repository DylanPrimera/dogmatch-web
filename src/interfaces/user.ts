export type OnboardingStep = "LEGAL" | "PROFILE" | "DOG" | "DONE";

export type UserRole = "USER" | "ADMIN";

export interface Municipality {
  code: string;
  name: string;
  departmentName: string;
}

export interface Me {
  id: string;
  email: string;
  role: UserRole;
  municipality: Municipality | null;
  hasLocation: boolean;
  whatsappNumber: string | null;
  activeDogId: string | null;
  notifyMatchEmail: boolean;
  notifyOfflineMessageEmail: boolean;
  onboardingStep: OnboardingStep;
}

export interface UpdateMeInput {
  acceptLegal?: { adult: boolean; terms: boolean; internationalTransfer: boolean };
  municipalityCode?: string;
  location?: { latitude: number; longitude: number } | null;
  whatsappNumber?: string | null;
  notifyMatchEmail?: boolean;
  notifyOfflineMessageEmail?: boolean;
  activeDogId?: string;
}
