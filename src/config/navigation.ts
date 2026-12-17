export const mainNavigation = [
  { href: "/discover", label: "Descubrir", icon: "discover" },
  { href: "/search", label: "Buscar", icon: "search" },
  { href: "/matches", label: "Matches", icon: "matches" },
  { href: "/profile", label: "Perfil", icon: "profile" },
] as const;

export type NavigationIcon = (typeof mainNavigation)[number]["icon"];

export function showsBottomNav(pathname: string): boolean {
  return !/^\/matches\/[^/]+/.test(pathname);
}
