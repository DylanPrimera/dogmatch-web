"use client";

import { IconArrowBackUp, IconBan, IconDotsVertical, IconFlag } from "@tabler/icons-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const itemClass = "flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-left text-[15px] font-semibold text-ink focus:text-ink";

interface ChatMenuProps {
  onUndo: () => void;
  onBlock: () => void;
  onReport: () => void;
}

export function ChatMenu({ onUndo, onBlock, onReport }: ChatMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex size-11 cursor-pointer items-center justify-center rounded-full text-ink hover:bg-ivory data-[state=open]:bg-ivory" aria-label="Opciones del match">
        <IconDotsVertical className="size-6 shrink-0" aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="grid w-64 gap-1 rounded-2xl border border-line bg-card p-2 text-ink shadow-[0_18px_40px_-18px_rgba(43,26,31,.45)] ring-0 duration-200 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:animate-none"
      >
        <DropdownMenuItem className={itemClass} onSelect={onUndo}>
          <IconArrowBackUp className="size-5 shrink-0 text-ink-2" aria-hidden="true" />
          Deshacer match
        </DropdownMenuItem>
        <DropdownMenuItem className={itemClass} onSelect={onBlock}>
          <IconBan className="size-5 shrink-0 text-ink-2" aria-hidden="true" />
          Bloquear al dueño
        </DropdownMenuItem>
        <DropdownMenuItem className={itemClass} onSelect={onReport}>
          <IconFlag className="size-5 shrink-0 text-ink-2" aria-hidden="true" />
          Reportar
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
