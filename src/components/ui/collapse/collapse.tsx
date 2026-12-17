"use client";

import { useEffect, useState, type ReactNode } from "react";

interface CollapseProps {
  open: boolean;
  keepMounted?: boolean;
  className?: string;
  children: ReactNode;
}

export function Collapse({ open, keepMounted = false, className, children }: CollapseProps) {
  const [mounted, setMounted] = useState(open || keepMounted);

  if (open && !mounted) setMounted(true);

  useEffect(() => {
    if (open) return;
    if (keepMounted) return;
    const timer = window.setTimeout(() => setMounted(false), 260);
    return () => window.clearTimeout(timer);
  }, [open, keepMounted]);

  return (
    <div className={className ? `expand-panel ${className}` : "expand-panel"} data-open={open ? "true" : "false"} inert={!open}>
      <div className="expand-panel-inner">{mounted || open ? children : null}</div>
    </div>
  );
}
