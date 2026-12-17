"use client";

import { IconUserOff } from "@tabler/icons-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { getBlocks } from "@/actions/moderation/get-blocks";
import { unblockOwner } from "@/actions/moderation/unblock-owner";
import { EmptySolidIcon } from "@/components/ui/icons";
import type { BlockedOwner } from "@/interfaces/moderation";
import { queryKeys } from "@/lib/query-keys";
import { dayMonthYear } from "@/utils/moderation-dates";
import { UnblockDialog } from "./unblock-dialog";

export function BlockedOwners({ blocks: initialBlocks }: { blocks: BlockedOwner[] }) {
  const queryClient = useQueryClient();
  const [unblocking, setUnblocking] = useState<BlockedOwner | null>(null);
  const { data: blocks } = useQuery({
    queryKey: queryKeys.blocks,
    queryFn: async () => {
      const result = await getBlocks();
      if (!result.ok) throw new Error(result.error.code);
      return result.data;
    },
    initialData: initialBlocks,
  });

  const mutation = useMutation({
    mutationFn: unblockOwner,
    onSuccess: async (result, userId) => {
      if (!result.ok) return;
      queryClient.setQueryData<BlockedOwner[]>(queryKeys.blocks, (current) => current?.filter((block) => block.userId !== userId));
      setUnblocking(null);
      await queryClient.invalidateQueries({ queryKey: queryKeys.blocks });
    },
  });
  const errorCode = mutation.data && !mutation.data.ok ? mutation.data.error.code : null;

  return (
    <section aria-labelledby="blocked-title" className="card p-5 lg:p-6">
      <h2 id="blocked-title" className="text-xl font-bold tracking-[-0.02em]">
        Dueños bloqueados
      </h2>
      {blocks.length > 0 ? (
        <ul className="mt-4 grid gap-3">
          {blocks.map((block) => (
            <li key={block.userId} className="flex items-center gap-3 rounded-xl border border-line bg-paper p-3.5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-ivory text-ink-2">
                <IconUserOff className="size-6" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-base font-bold">{block.label}</p>
                <p className="text-sm text-ink-2">Bloqueado el {dayMonthYear(block.createdAt)}</p>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  mutation.reset();
                  setUnblocking(block);
                }}
              >
                Desbloquear
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 flex flex-col items-center gap-2 rounded-xl border border-dashed border-line-strong px-4 py-8 text-center">
          <EmptySolidIcon className="size-12 text-accent" />
          <p className="text-base font-bold">No has bloqueado a nadie</p>
          <p className="text-sm text-ink-2">Los dueños que bloquees aparecerán aquí.</p>
        </div>
      )}
      {unblocking ? (
        <UnblockDialog
          owner={unblocking}
          pending={mutation.isPending}
          errorCode={errorCode}
          onConfirm={() => mutation.mutate(unblocking.userId)}
          onClose={() => setUnblocking(null)}
        />
      ) : null}
    </section>
  );
}
