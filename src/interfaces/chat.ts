export interface ChatMessage {
  id: string;
  body: string;
  createdAt: string;
  mine: boolean;
}

export interface MessagePage {
  items: ChatMessage[];
  nextCursor: string | null;
}

export type ConsentState = "NONE" | "ACCEPTED";

export interface ContactStatus {
  mine: ConsentState;
  other: ConsentState;
  otherWhatsapp: string | null;
}

export type MessageAck = { ok: true; message: ChatMessage } | { ok: false; code: string };
