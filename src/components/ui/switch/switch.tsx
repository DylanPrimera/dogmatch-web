import type { InputHTMLAttributes } from "react";

type SwitchProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "role" | "className"> & { checked: boolean };

export function Switch({ checked, ...props }: SwitchProps) {
  return <input type="checkbox" role="switch" className="switch" checked={checked} aria-checked={checked} {...props} />;
}
