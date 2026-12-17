import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "text";

const variants: Record<Variant, string> = {
  primary: "btn btn-primary",
  secondary: "btn btn-secondary",
  text: "btn btn-text",
};

function classes(variant: Variant, small: boolean, extra?: string): string {
  return [variants[variant], small ? "btn-sm" : "", extra ?? ""].filter(Boolean).join(" ");
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  small?: boolean;
  children: ReactNode;
}

export function Button({ variant = "primary", small = false, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={classes(variant, small, className)} {...props} />;
}

interface ButtonLinkProps extends ComponentProps<typeof Link> {
  variant?: Variant;
  small?: boolean;
}

export function ButtonLink({ variant = "primary", small = false, className, ...props }: ButtonLinkProps) {
  return <Link className={classes(variant, small, className)} {...props} />;
}
