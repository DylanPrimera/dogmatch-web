"use client";

import { cn } from "cn";
import type { ComponentProps, ReactNode } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Sheet as SheetRoot, SheetContent } from "@/components/ui/sheet";

type SheetVariant = "dialog" | "sheet";

interface SheetProps {
  open: boolean;
  title?: string;
  variant?: SheetVariant;
  className?: string;
  onClose: () => void;
  children: ReactNode;
}

const surfaceClass =
  "max-h-[92dvh] overflow-y-auto rounded-none rounded-t-[1.25rem] bg-card px-5 pt-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] text-base text-ink ring-0 shadow-none outline-none duration-200 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:animate-none sm:rounded-[1rem] sm:p-7 sm:shadow-modal";

const dialogClass =
  "top-auto bottom-0 left-0 block w-full max-w-none translate-x-0 translate-y-0 gap-0 data-open:slide-in-from-bottom-6 data-closed:slide-out-to-bottom-6 sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:w-[calc(100%-2rem)] sm:max-w-[30rem] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:data-open:slide-in-from-bottom-2.5 sm:data-closed:slide-out-to-bottom-2.5";

const sheetClass =
  "block gap-0 border-t-0 sm:data-[side=bottom]:inset-x-auto sm:data-[side=bottom]:bottom-auto sm:data-[side=bottom]:top-1/2 sm:data-[side=bottom]:left-1/2 sm:data-[side=bottom]:w-[calc(100%-2rem)] sm:data-[side=bottom]:max-w-[30rem] sm:data-[side=bottom]:-translate-x-1/2 sm:data-[side=bottom]:-translate-y-1/2 sm:data-[side=bottom]:data-open:slide-in-from-bottom-2.5 sm:data-[side=bottom]:data-open:zoom-in-[.97] sm:data-[side=bottom]:data-closed:slide-out-to-bottom-2.5 sm:data-[side=bottom]:data-closed:zoom-out-[.97]";

export function SheetTitle({ className, ...props }: ComponentProps<typeof DialogTitle>) {
  return <DialogTitle className={cn("text-xl font-bold tracking-[-0.02em] text-ink", className)} {...props} />;
}

export function Sheet({ open, title, variant = "dialog", className, onClose, children }: SheetProps) {
  const content = (
    <>
      {title ? <SheetTitle>{title}</SheetTitle> : null}
      {children}
    </>
  );

  function handleOpenChange(next: boolean) {
    if (!next) onClose();
  }

  if (variant === "sheet") {
    return (
      <SheetRoot open={open} onOpenChange={handleOpenChange}>
        <SheetContent side="bottom" showCloseButton={false} aria-describedby={undefined} className={cn(surfaceClass, sheetClass, className)}>
          {content}
        </SheetContent>
      </SheetRoot>
    );
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent showCloseButton={false} aria-describedby={undefined} className={cn(surfaceClass, dialogClass, className)}>
        {content}
      </DialogContent>
    </Dialog>
  );
}
