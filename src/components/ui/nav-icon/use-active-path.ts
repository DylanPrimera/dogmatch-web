"use client";

import { usePathname } from "next/navigation";

export function useIsActive(): (href: string) => boolean {
  const pathname = usePathname();
  return (href) => pathname === href || pathname.startsWith(`${href}/`);
}
