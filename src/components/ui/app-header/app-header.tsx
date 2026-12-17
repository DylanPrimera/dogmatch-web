import Link from "next/link";
import { IconLogout } from "@tabler/icons-react";
import { SessionSignOutButton } from "@/components/auth/session-sign-out-button/session-sign-out-button";
import { BrandIcon } from "@/components/ui/icons";

export function AppHeader() {
  return (
    <header className="shrink-0 border-b border-line bg-paper lg:pl-64">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-2.5 lg:justify-end lg:px-10">
        <Link href="/discover" className="flex min-w-0 items-center gap-2 text-lg font-extrabold tracking-[-0.03em] text-ink no-underline lg:hidden">
          <BrandIcon className="size-7 shrink-0 text-accent-ink" aria-hidden="true" />
          DogMatch
        </Link>
        <SessionSignOutButton className="btn-sm shrink-0 px-3 text-[15px]">
          <IconLogout className="size-5 shrink-0" aria-hidden="true" />
          Cerrar sesión
        </SessionSignOutButton>
      </div>
    </header>
  );
}
