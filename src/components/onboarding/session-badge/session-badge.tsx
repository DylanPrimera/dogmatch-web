import { currentUser } from "@clerk/nextjs/server";

export async function SessionBadge() {
  const user = await currentUser();
  const withGoogle = user?.externalAccounts.some((account) => account.provider.includes("google")) ?? false;
  return (
    <span className="text-[15px] text-ink-2">{withGoogle ? "Sesión iniciada con Google" : "Sesión iniciada con tu correo"}</span>
  );
}
