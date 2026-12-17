"use client";

import { IconUserOff } from "@tabler/icons-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { getClosedAccounts } from "@/actions/admin/get-closed-accounts";
import { reopenAccount } from "@/actions/admin/reopen-account";
import { EmptySolidIcon } from "@/components/ui/icons";
import { Notice } from "@/components/ui/notice/notice";
import type { ClosedAccount } from "@/interfaces/moderation";
import { queryKeys } from "@/lib/query-keys";
import { dayMonthYear } from "@/utils/moderation-dates";
import { ownerPhrase } from "@/utils/owner-label";
import { ReopenDialog } from "./reopen-dialog";

export function ClosedList({ initialAccounts }: { initialAccounts: ClosedAccount[] }) {
  const queryClient = useQueryClient();
  const [reopening, setReopening] = useState<ClosedAccount | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const { data: accounts } = useQuery({
    queryKey: queryKeys.adminClosed,
    queryFn: async () => {
      const result = await getClosedAccounts();
      if (!result.ok) throw new Error(result.error.code);
      return result.data;
    },
    initialData: initialAccounts,
  });

  const mutation = useMutation({
    mutationFn: (account: ClosedAccount) => reopenAccount(account.id),
    onSuccess: async (result, account) => {
      if (!result.ok) return;
      setReopening(null);
      setNotice(`Reabriste la cuenta del ${ownerPhrase(account.label)}.`);
      queryClient.setQueryData<ClosedAccount[]>(queryKeys.adminClosed, (current) => current?.filter((item) => item.id !== account.id));
      await queryClient.invalidateQueries({ queryKey: queryKeys.adminClosed });
    },
  });
  const errorCode = mutation.isError ? "INTERNAL_ERROR" : mutation.data && !mutation.data.ok ? mutation.data.error.code : null;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-[1.75rem] font-bold leading-none tracking-[-0.03em] lg:text-[2.25rem]">Cuentas cerradas</h1>
      </div>
      <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-2">
        Los dueños apelan por correo. Si decides reabrir una cuenta, vuelve a funcionar, pero no se recuperan los mensajes ni los documentos que ya
        se borraron.
      </p>

      {notice ? (
        <Notice tone="success" className="mt-5">
          {notice}
        </Notice>
      ) : null}

      {accounts.length === 0 ? (
        <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-line-strong px-6 py-16 text-center">
          <EmptySolidIcon className="size-16 text-accent" />
          <h2 className="text-xl font-bold">No hay cuentas cerradas</h2>
          <p className="max-w-sm text-[15px] text-ink-2">Las cuentas que cierres aparecerán aquí.</p>
        </div>
      ) : (
        <ul className="mt-6 grid gap-3">
          {accounts.map((account) => (
            <li key={account.id} className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center lg:p-5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-ivory text-ink-2">
                <IconUserOff className="size-6" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-base font-bold">
                  {account.label} · {account.email}
                </p>
                {account.closedReason ? <p className="mt-0.5 text-[15px] text-ink-2">{account.closedReason}</p> : null}
                <p className="mt-1 text-[13px] text-ink-2">
                  Cerrada el {dayMonthYear(account.closedAt)} por {account.closedByEmail ?? "un administrador"}
                </p>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm shrink-0 self-start sm:self-center"
                onClick={() => {
                  mutation.reset();
                  setReopening(account);
                }}
              >
                Reabrir cuenta
              </button>
            </li>
          ))}
        </ul>
      )}

      {reopening ? (
        <ReopenDialog
          ownerLabel={reopening.label}
          pending={mutation.isPending}
          errorCode={errorCode}
          onConfirm={() => mutation.mutate(reopening)}
          onClose={() => setReopening(null)}
        />
      ) : null}
    </div>
  );
}
