import Link from "next/link";
import { IconLogout } from "@tabler/icons-react";
import { SessionSignOutButton } from "@/components/auth/session-sign-out-button/session-sign-out-button";
import { BrandIcon } from "@/components/ui/icons";

export function AppHeader() {
  return (
    <header className="shrink-0 border-b border-line bg-paper lg:pl-64">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-1.5 lg:justify-end lg:px-10 lg:py-2.5">
        <Link href="/discover" className="flex min-w-0 items-center gap-2 text-base font-extrabold tracking-[-0.03em] text-ink no-underline lg:hidden">
          <BrandIcon className="size-6 shrink-0 text-accent-ink" aria-hidden="true" />
          DogMatch
        </Link>
        <SessionSignOutButton className="btn-sm min-h-8 shrink-0 px-2.5 text-sm lg:min-h-10 lg:px-3 lg:text-[15px]">
          <IconLogout className="size-4 shrink-0 lg:size-5" aria-hidden="true" />
          Cerrar sesión
        </SessionSignOutButton>
      </div>
    </header>
  );
}
