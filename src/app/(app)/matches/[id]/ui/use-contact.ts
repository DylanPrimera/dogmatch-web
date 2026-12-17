"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { acceptContact } from "@/actions/contact/accept-contact";
import { getContact } from "@/actions/contact/get-contact";
import { revokeContact } from "@/actions/contact/revoke-contact";
import { updateMe } from "@/actions/users/update-me";
import type { ApiResult } from "@/interfaces/api-error";
import type { ContactStatus } from "@/interfaces/chat";
import type { Me } from "@/interfaces/user";
import { queryKeys } from "@/lib/query-keys";

interface UseContactOptions {
  matchId: string;
  me: Me;
  initialContact: ContactStatus;
  onDissolved: () => void;
}

export function useContact({ matchId, me, initialContact, onDissolved }: UseContactOptions) {
  const queryClient = useQueryClient();
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [askOpen, setAskOpen] = useState(false);
  const [askErrorCode, setAskErrorCode] = useState<string | null>(null);
  const [hasNumber, setHasNumber] = useState(me.whatsappNumber !== null);

  const { data: contact = initialContact } = useQuery({
    queryKey: queryKeys.contact(matchId),
    queryFn: async () => {
      const result = await getContact(matchId);
      if (!result.ok) throw new Error(result.error.code);
      return result.data;
    },
    initialData: initialContact,
  });

  function settle(result: ApiResult<ContactStatus>): boolean {
    if (result.ok) {
      queryClient.setQueryData(queryKeys.contact(matchId), result.data);
      setErrorCode(null);
      return true;
    }
    if (result.error.code === "MATCH_DISSOLVED" || result.error.code === "MATCH_NOT_FOUND") onDissolved();
    else if (result.error.code === "WHATSAPP_REQUIRED") {
      setHasNumber(false);
      setAskOpen(true);
    } else setErrorCode(result.error.code);
    return false;
  }

  const accept = useMutation({ mutationFn: () => acceptContact(matchId), onSuccess: settle });
  const revoke = useMutation({ mutationFn: () => revokeContact(matchId), onSuccess: settle });
  const saveNumber = useMutation({
    mutationFn: async (number: string) => {
      const saved = await updateMe({ whatsappNumber: number });
      if (!saved.ok) return { saved };
      return { saved, shared: await acceptContact(matchId) };
    },
    onSuccess: ({ saved, shared }) => {
      if (!saved.ok) {
        setAskErrorCode(saved.error.code);
        return;
      }
      queryClient.setQueryData(queryKeys.me, saved.data);
      setHasNumber(true);
      setAskErrorCode(null);
      setAskOpen(false);
      if (shared) settle(shared);
    },
  });

  return {
    contact,
    errorCode,
    pending: accept.isPending || revoke.isPending,
    onAccept: () => {
      if (hasNumber) accept.mutate();
      else setAskOpen(true);
    },
    onRevoke: () => revoke.mutate(),
    ask: {
      open: askOpen,
      pending: saveNumber.isPending,
      errorCode: askErrorCode,
      onSubmit: (number: string) => saveNumber.mutate(number),
      onClose: () => {
        setAskOpen(false);
        setAskErrorCode(null);
      },
    },
  };
}
