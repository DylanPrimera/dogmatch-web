"use client";

import { IconArrowLeft, IconFlag, IconUserOff } from "@tabler/icons-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { BrandIcon, VerifiedIcon } from "@/components/ui/icons";
import { useIsActive } from "@/components/ui/nav-icon/use-active-path";
import { adminNavigation, type AdminNavIcon } from "@/config/admin-navigation";

function AdminIcon({ icon }: { icon: AdminNavIcon }) {
  if (icon === "verified") return <VerifiedIcon className="size-6 shrink-0" />;
  if (icon === "reports") return <IconFlag className="size-6 shrink-0" aria-hidden="true" />;
  return <IconUserOff className="size-6 shrink-0" aria-hidden="true" />;
}

export function AdminShell({ children }: { children: ReactNode }) {
  const isActive = useIsActive();
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-line bg-paper px-5 py-8 lg:flex">
        <Link href="/admin/verification" className="flex items-center gap-2 px-3 text-xl font-extrabold tracking-[-0.03em] text-ink no-underline">
          <BrandIcon className="size-7 shrink-0 text-accent-ink" />
          DogMatch
        </Link>
        <p className="mt-2 px-3">
          <span className="badge badge-pending">Administración</span>
        </p>
        <nav aria-label="Administración" className="mt-8 grid gap-1">
          {adminNavigation.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link" aria-current={isActive(item.href) ? "page" : undefined}>
              <AdminIcon icon={item.icon} />
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/discover" className="nav-link mt-auto">
          <IconArrowLeft className="size-6 shrink-0" aria-hidden="true" />
          Volver a la app
        </Link>
      </aside>
      <header className="flex items-center justify-between border-b border-line bg-paper px-5 py-3 lg:hidden">
        <span className="flex items-center gap-2 text-lg font-extrabold tracking-[-0.03em]">
          <BrandIcon className="size-6 shrink-0 text-accent-ink" />
          DogMatch <span className="badge badge-pending">Admin</span>
        </span>
        <Link href="/discover" className="btn btn-secondary btn-sm">
          Volver a la app
        </Link>
      </header>
      <nav
        aria-label="Administración"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-line bg-paper pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        {adminNavigation.map((item) => (
          <Link key={item.href} href={item.href} className="tab-link" aria-current={isActive(item.href) ? "page" : undefined}>
            <span className="tab-icon">
              <AdminIcon icon={item.icon} />
            </span>
            {item.label}
          </Link>
        ))}
      </nav>
      <main id="content" className="lg:pl-64">
        <div className="mx-auto max-w-7xl px-5 pb-28 pt-5 lg:px-8 lg:pb-10 lg:pt-8">{children}</div>
      </main>
    </>
  );
}
