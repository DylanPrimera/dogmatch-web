"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavIcon } from "@/components/ui/nav-icon/nav-icon";
import { useIsActive } from "@/components/ui/nav-icon/use-active-path";
import { mainNavigation, showsBottomNav } from "@/config/navigation";

export function BottomNav() {
  const isActive = useIsActive();
  const pathname = usePathname();
  if (!showsBottomNav(pathname)) return null;
  return (
    <nav
      aria-label="Principal"
      className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-line bg-paper pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      {mainNavigation.map((item) => (
        <Link key={item.href} href={item.href} className="tab-link" aria-current={isActive(item.href) ? "page" : undefined}>
          <span className="tab-icon">
            <NavIcon icon={item.icon} />
          </span>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
