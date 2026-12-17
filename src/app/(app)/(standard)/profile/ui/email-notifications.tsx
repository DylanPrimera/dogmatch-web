"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getMe } from "@/actions/users/get-me";
import { updateMe } from "@/actions/users/update-me";
import { Switch } from "@/components/ui/switch/switch";
import type { Me } from "@/interfaces/user";
import { queryKeys } from "@/lib/query-keys";

type NotificationField = "notifyMatchEmail" | "notifyOfflineMessageEmail";

const options: Array<{ field: NotificationField; id: string; title: string; description: string }> = [
  { field: "notifyMatchEmail", id: "mail-match", title: "Nuevos matches", description: "Cuando tu perro y otro se dan like." },
  {
    field: "notifyOfflineMessageEmail",
    id: "mail-offline",
    title: "Mensajes sin leer",
    description:
      "Si recibes un mensaje mientras no estás conectado. Como máximo un aviso por conversación cada 24 horas.",
  },
];

export function EmailNotifications({ me: initialMe }: { me: Me }) {
  const queryClient = useQueryClient();
  const { data: me } = useQuery({
    queryKey: queryKeys.me,
    queryFn: async () => {
      const result = await getMe();
      if (!result.ok) throw new Error(result.error.code);
      return result.data;
    },
    initialData: initialMe,
    staleTime: Infinity,
  });

  const mutation = useMutation({
    mutationFn: async (input: Partial<Record<NotificationField, boolean>>) => {
      const result = await updateMe(input);
      if (!result.ok) throw new Error(result.error.code);
      return result.data;
    },
    onMutate: async (input) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.me });
      const previous = queryClient.getQueryData<Me>(queryKeys.me);
      if (previous) queryClient.setQueryData<Me>(queryKeys.me, { ...previous, ...input });
      return { previous };
    },
    onError: (_error, _input, context) => {
      if (context?.previous) queryClient.setQueryData(queryKeys.me, context.previous);
    },
    onSuccess: (data) => queryClient.setQueryData(queryKeys.me, data),
  });

  return (
    <section aria-labelledby="mail-title" className="card p-5 lg:p-6">
      <h2 id="mail-title" className="text-xl font-bold tracking-[-0.02em]">
        Avisos por correo
      </h2>
      <ul className="mt-4 grid gap-3">
        {options.map((option) => (
          <li key={option.field}>
            <label
              htmlFor={option.id}
              className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-line bg-paper px-4 py-3"
            >
              <span>
                <span className="block text-[15px] font-semibold">{option.title}</span>
                <span className="block text-[13px] leading-snug text-ink-2">{option.description}</span>
              </span>
              <Switch
                id={option.id}
                name={option.field}
                checked={me[option.field]}
                onChange={(event) => mutation.mutate({ [option.field]: event.target.checked })}
              />
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
