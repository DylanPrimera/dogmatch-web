import { IconBrandWhatsapp, IconCircleCheck, IconClock } from "@tabler/icons-react";
import type { ReactNode } from "react";
import { FieldError } from "@/components/ui/field/field";
import type { ContactStatus } from "@/interfaces/chat";
import { errorMessage } from "@/utils/error-messages";
import { formatWhatsapp, whatsappLink } from "@/utils/whatsapp";

export type ContactBannerState = "none" | "waiting" | "other-accepted" | "shared";

export function contactBannerState(contact: ContactStatus): ContactBannerState {
  if (contact.mine === "ACCEPTED" && contact.other === "ACCEPTED" && contact.otherWhatsapp) return "shared";
  if (contact.mine === "ACCEPTED") return "waiting";
  if (contact.other === "ACCEPTED") return "other-accepted";
  return "none";
}

interface WhatsappBannerProps {
  contact: ContactStatus;
  otherDogName: string;
  pending: boolean;
  errorCode: string | null;
  onAccept: () => void;
  onRevoke: () => void;
}

function BannerRow({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-card text-accent-ink">{icon}</span>
      <div className="min-w-0 flex-1">
        <h2 className="text-base font-bold leading-tight">{title}</h2>
        {children}
      </div>
    </div>
  );
}

export function WhatsappBanner({ contact, otherDogName, pending, errorCode, onAccept, onRevoke }: WhatsappBannerProps) {
  const state = contactBannerState(contact);
  const owner = `el dueño de ${otherDogName}`;
  const acceptButton = (
    <button type="button" className="btn btn-primary btn-sm mt-3" disabled={pending} onClick={onAccept}>
      Aceptar compartir mi WhatsApp
    </button>
  );
  return (
    <section aria-label="WhatsApp" className="border-b border-line bg-ivory px-4 py-3 lg:border-x lg:border-line">
      {state === "none" ? (
        <BannerRow icon={<IconBrandWhatsapp className="size-5 shrink-0" aria-hidden="true" />} title="Compartir WhatsApp">
          <p className="mt-1 text-sm leading-snug text-ink-2">
            Tu número solo se muestra si los dos dueños aceptan. Es opcional y puedes dejar de compartirlo cuando quieras.
          </p>
          {acceptButton}
        </BannerRow>
      ) : null}
      {state === "waiting" ? (
        <BannerRow icon={<IconClock className="size-5 shrink-0" aria-hidden="true" />} title="Aceptaste compartir tu WhatsApp">
          <p className="mt-1 text-sm leading-snug text-ink-2">
            Falta que {owner} también acepte. Hasta entonces nadie ve ningún número.
          </p>
          <button type="button" className="btn btn-secondary btn-sm mt-3" disabled={pending} onClick={onRevoke}>
            Retirar mi aceptación
          </button>
        </BannerRow>
      ) : null}
      {state === "other-accepted" ? (
        <BannerRow
          icon={<IconBrandWhatsapp className="size-5 shrink-0" aria-hidden="true" />}
          title={`El dueño de ${otherDogName} aceptó compartir su WhatsApp`}
        >
          <p className="mt-1 text-sm leading-snug text-ink-2">Si tú también aceptas, los dos podrán ver el número. Es opcional.</p>
          {acceptButton}
        </BannerRow>
      ) : null}
      {state === "shared" && contact.otherWhatsapp ? (
        <BannerRow icon={<IconCircleCheck className="size-5 shrink-0" aria-hidden="true" />} title="Los dos aceptaron compartir WhatsApp">
          <p className="mt-1 text-sm leading-snug text-ink-2">
            WhatsApp del dueño de {otherDogName}: <span className="font-semibold text-ink">{formatWhatsapp(contact.otherWhatsapp)}</span>
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <a href={whatsappLink(contact.otherWhatsapp)} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
              <IconBrandWhatsapp className="size-[18px] shrink-0" aria-hidden="true" />
              Abrir en WhatsApp
            </a>
            <button type="button" className="btn btn-secondary btn-sm" disabled={pending} onClick={onRevoke}>
              Dejar de compartir el mío
            </button>
          </div>
        </BannerRow>
      ) : null}
      {errorCode ? <FieldError id="whatsapp-banner-error">{errorMessage(errorCode)}</FieldError> : null}
    </section>
  );
}
