export const adminNavigation = [
  { href: "/admin/verification", label: "Verificación", icon: "verified" },
  { href: "/admin/reports", label: "Reportes", icon: "reports" },
  { href: "/admin/closed-accounts", label: "Cuentas cerradas", icon: "closed" },
] as const;

export type AdminNavIcon = (typeof adminNavigation)[number]["icon"];
