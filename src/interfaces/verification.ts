import type { VerificationKind } from "./discovery";
import type { Sex } from "./dogs";

export type VerificationStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface DocumentSummary {
  type: VerificationKind;
  status: VerificationStatus | null;
  rejectionReason: string | null;
  validUntil: string | null;
  submittedAt: string | null;
  attemptsLeft: number;
  exhausted: boolean;
}

export interface VerificationQueueItem {
  id: string;
  type: VerificationKind;
  status: VerificationStatus;
  format: "PDF" | "IMAGE";
  createdAt: string;
  hoursWaiting: number;
  overTarget: boolean;
  ownerEmail: string;
  ownerLabel: string;
  dog: { id: string; name: string; breedName: string; sex: Sex; birthDate: string; photoUrl: string | null };
}

export interface DocumentFile {
  url: string;
  mimeType: string;
  expiresAt: string;
}

export type ReviewInput = { decision: "APPROVE"; validUntil?: string } | { decision: "REJECT"; reason: string };
