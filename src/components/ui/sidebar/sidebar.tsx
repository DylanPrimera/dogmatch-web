"use client";

import Link from "next/link";
import { BrandIcon } from "@/components/ui/icons";
import { NavIcon } from "@/components/ui/nav-icon/nav-icon";
import { useIsActive } from "@/components/ui/nav-icon/use-active-path";
import { mainNavigation } from "@/config/navigation";

export function Sidebar() {
  const isActive = useIsActive();
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-line bg-paper px-5 py-8 lg:flex">
      <Link href="/discover" className="flex items-center gap-2 px-3 text-xl font-extrabold tracking-[-0.03em] text-ink no-underline">
        <BrandIcon className="size-7 shrink-0 text-accent-ink" />
        DogMatch
      </Link>
      <nav aria-label="Principal" className="mt-10 grid gap-1">
        {mainNavigation.map((item) => (
          <Link key={item.href} href={item.href} className="nav-link" aria-current={isActive(item.href) ? "page" : undefined}>
            <NavIcon icon={item.icon} />
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
