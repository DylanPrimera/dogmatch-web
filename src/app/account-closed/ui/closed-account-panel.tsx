import { SignOutButton } from "@clerk/nextjs";
import { IconMail, IconUserOff } from "@tabler/icons-react";

export function ClosedAccountPanel({ supportEmail }: { supportEmail: string }) {
  const appealLink = `mailto:${supportEmail}?subject=${encodeURIComponent("Apelación de cuenta cerrada")}`;
  return (
    <div className="mx-auto max-w-lg">
      <div className="card p-6 sm:p-8">
        <span className="flex size-12 items-center justify-center rounded-full bg-ivory text-ink-2">
          <IconUserOff className="size-6" aria-hidden="true" />
        </span>
        <h1 className="mt-4 text-[1.75rem] font-bold leading-tight tracking-[-0.03em] text-headline">Tu cuenta está cerrada</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
          Un administrador cerró tu cuenta por no cumplir las reglas de DogMatch. Mientras esté cerrada no puedes entrar y tus perros no aparecen en
          Descubrir ni en Buscar.
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-2">
          Si crees que es un error, escríbenos a <span className="font-semibold text-ink">{supportEmail}</span> y revisamos tu caso.
        </p>
        <div className="mt-6 grid gap-3">
          <a href={appealLink} className="btn btn-primary">
            <IconMail className="size-5 shrink-0" aria-hidden="true" />
            Apelar por correo
          </a>
          <SignOutButton redirectUrl="/auth/login">
            <button type="button" className="btn btn-secondary">
              Cerrar sesión
            </button>
          </SignOutButton>
        </div>
      </div>
    </div>
  );
}
