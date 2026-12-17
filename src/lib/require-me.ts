import "server-only";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { getMe } from "@/actions/users/get-me";
import type { ApiError } from "@/interfaces/api-error";
import type { Me } from "@/interfaces/user";
import { sessionValidationErrorCode } from "@/lib/session-error-codes";

export async function requireMe(): Promise<{ me: Me; error: null } | { me: null; error: ApiError }> {
  const { userId } = await auth();
  if (!userId) redirect("/auth/login");
  const result = await getMe();
  if (result.ok) return { me: result.data, error: null };
  if (result.error.code === "ACCOUNT_CLOSED") redirect("/account-closed");
  if (result.error.code === "UNAUTHENTICATED") {
    return { me: null, error: { ...result.error, code: sessionValidationErrorCode } };
  }
  return { me: null, error: result.error };
}
