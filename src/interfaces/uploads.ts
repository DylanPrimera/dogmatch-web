export type UploadKind = "DOG_PHOTO" | "VERIFICATION_DOCUMENT";

export interface UploadSignature {
  cloudName: string;
  apiKey: string;
  timestamp: number;
  signature: string;
  publicId: string;
  uploadPreset: string;
  resourceType: "image";
  type: "upload" | "authenticated";
}
