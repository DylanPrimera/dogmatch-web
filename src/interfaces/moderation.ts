export type ReportReason =
  | "FAKE_PROFILE_OR_PHOTOS"
  | "FAKE_BREED_OR_DOCUMENTS"
  | "PUPPY_SALE_OR_PAYMENT"
  | "HARASSMENT_OR_OFFENSIVE_MESSAGES"
  | "ANIMAL_ABUSE"
  | "OTHER";

export type ReportStatus = "OPEN" | "RESOLVED";

export type ReportAction = "DISMISS" | "CLOSE_ACCOUNT";

export interface BlockedOwner {
  userId: string;
  label: string;
  createdAt: string;
}

export interface ReportInput {
  matchId: string;
  reason: ReportReason;
  details?: string;
}

export interface ReportQueueItem {
  id: string;
  reason: ReportReason;
  reportedLabel: string;
  createdAt: string;
  resolvedAt: string | null;
  hoursWaiting: number;
  overTarget: boolean;
}

export interface ReportMessage {
  id: string;
  body: string;
  createdAt: string;
  senderLabel: string;
  fromReported: boolean;
  reported: boolean;
}

export interface ReportDetail {
  id: string;
  reason: ReportReason;
  details: string | null;
  status: ReportStatus;
  createdAt: string;
  reported: { userId: string | null; label: string; email: string | null; dogName: string | null; breedName: string | null };
  reporter: { label: string; email: string };
  resolution: { action: ReportAction | null; note: string | null; resolvedAt: string; resolvedByEmail: string | null } | null;
  messages: ReportMessage[];
}

export type ResolveReportInput = { action: "DISMISS"; note?: string } | { action: "CLOSE_ACCOUNT"; reason: string };

export interface ClosedAccount {
  id: string;
  label: string;
  email: string;
  closedReason: string | null;
  closedAt: string;
  closedByEmail: string | null;
}
