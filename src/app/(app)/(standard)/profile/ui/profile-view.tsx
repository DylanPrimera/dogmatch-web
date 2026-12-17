"use client";

import { useState } from "react";
import { Notice } from "@/components/ui/notice/notice";
import type { Dog } from "@/interfaces/dogs";
import type { BlockedOwner } from "@/interfaces/moderation";
import type { Me } from "@/interfaces/user";
import { AccountSection } from "./account-section";
import { BlockedOwners } from "./blocked-owners";
import { EmailNotifications } from "./email-notifications";
import { MyDogsList } from "./my-dogs-list";
import { OwnerDataForm } from "./owner-data-form";

interface ProfileViewProps {
  me: Me;
  dogs: Dog[];
  blocks: BlockedOwner[];
  signInMethod: string;
}

export function ProfileView({ me, dogs, blocks, signInMethod }: ProfileViewProps) {
  const [saved, setSaved] = useState(false);
  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-[1.75rem] font-bold leading-none tracking-[-0.03em] lg:text-[2.25rem]">Perfil</h1>
      <p className="mt-2 text-[15px] text-ink-2">
        {me.email} · {signInMethod}
      </p>
      {saved ? (
        <Notice tone="success" className="mt-5">
          Guardamos tus cambios.
        </Notice>
      ) : null}
      <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-10">
        <div className="grid gap-8">
          <MyDogsList dogs={dogs} />
          <OwnerDataForm me={me} onSaved={() => setSaved(true)} />
        </div>
        <div className="grid gap-8">
          <EmailNotifications me={me} />
          <BlockedOwners blocks={blocks} />
          <AccountSection />
        </div>
      </div>
    </div>
  );
}
