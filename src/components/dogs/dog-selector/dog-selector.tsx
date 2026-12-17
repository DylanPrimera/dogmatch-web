"use client";

import { IconCheck, IconChevronDown, IconLogout } from "@tabler/icons-react";
import Image from "next/image";
import { useSignOutToLogin } from "@/components/auth/use-sign-out-to-login/use-sign-out-to-login";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Dog } from "@/interfaces/dogs";
import { sexLabel } from "@/utils/dog-dates";

interface DogSelectorProps {
  dogs: Dog[];
  activeDogId: string;
  onSelect: (dogId: string) => void;
}

const itemClass = "flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-xl p-2 pr-4 text-left text-base text-ink focus:text-ink";

function Avatar({ dog }: { dog: Dog }) {
  const cover = dog.photos[0];
  return (
    <span className="size-10 shrink-0 overflow-hidden rounded-full bg-line">
      {cover ? <Image src={cover.url} alt="" width={80} height={80} unoptimized className="size-full object-cover" /> : null}
    </span>
  );
}

export function DogSelector({ dogs, activeDogId, onSelect }: DogSelectorProps) {
  const { pending, signOutToLogin } = useSignOutToLogin();
  const active = dogs.find((dog) => dog.id === activeDogId) ?? dogs[0];

  if (!active) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="group flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-2xl border border-line-strong bg-card py-2 pl-2 pr-4 sm:w-auto sm:min-w-72">
        <Avatar dog={active} />
        <span className="min-w-0 flex-1 text-left">
          <span className="block text-[13px] leading-4 text-ink-2">Perro activo</span>
          <span className="block truncate text-base font-bold leading-6 tracking-[-0.01em]">
            {active.name} <span className="font-medium text-ink-2">· {active.breed.name}</span>
          </span>
        </span>
        <IconChevronDown
          className="size-5 shrink-0 text-ink-2 transition-transform duration-200 ease-[cubic-bezier(.22,1,.36,1)] group-data-[state=open]:rotate-180 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        sideOffset={8}
        className="grid gap-1 rounded-2xl border border-line bg-card p-2 text-ink shadow-[0_18px_40px_-18px_rgba(43,26,31,.45)] ring-0 duration-200 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:animate-none"
      >
        {dogs.map((dog) => {
          const current = dog.id === active.id;
          return (
            <DropdownMenuItem
              key={dog.id}
              aria-current={current ? "true" : undefined}
              className={`${itemClass} ${current ? "bg-accent-soft focus:bg-accent-soft" : ""}`}
              onSelect={() => {
                if (!current) onSelect(dog.id);
              }}
            >
              <Avatar dog={dog} />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-bold">{dog.name}</span>
                <span className="block truncate text-sm text-ink-2">
                  {dog.breed.name} · {sexLabel(dog.sex)}
                </span>
              </span>
              {current ? <IconCheck className="size-5 shrink-0 text-accent-ink" aria-hidden="true" /> : null}
            </DropdownMenuItem>
          );
        })}
        <DropdownMenuSeparator className="mx-0 my-1 bg-line" />
        <DropdownMenuItem disabled={pending} className="flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-left text-[15px] font-semibold text-ink focus:text-ink" onSelect={signOutToLogin}>
          <IconLogout className="size-5 shrink-0 text-ink-2" aria-hidden="true" />
          Cerrar sesión
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
