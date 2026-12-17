import type { InputHTMLAttributes, ReactNode } from "react";

interface ChipProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "className"> {
  children: ReactNode;
}

export function Chip({ children, type = "radio", ...props }: ChipProps) {
  return (
    <label className="chip">
      <input type={type} className="sr-only" {...props} />
      {children}
    </label>
  );
}
