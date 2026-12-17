import { currentUser } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import { getMyDogs } from "@/actions/dogs/get-my-dogs";
import { getBlocks } from "@/actions/moderation/get-blocks";
import { ApiErrorPanel } from "@/components/ui/api-error-panel/api-error-panel";
import { requireMe } from "@/lib/require-me";
import { ProfileView } from "./ui/profile-view";

export const metadata: Metadata = { title: "Perfil" };

export default async function ProfilePage() {
  const [{ me, error }, dogs, blocks, user] = await Promise.all([requireMe(), getMyDogs(), getBlocks(), currentUser()]);
  if (error) return <ApiErrorPanel error={error} />;
  if (!dogs.ok) return <ApiErrorPanel error={dogs.error} />;
  if (!blocks.ok) return <ApiErrorPanel error={blocks.error} />;
  const withGoogle = user?.externalAccounts.some((account) => account.provider.includes("google")) ?? false;
  return <ProfileView me={me} dogs={dogs.data} blocks={blocks.data} signInMethod={withGoogle ? "Entras con Google" : "Entras con tu correo"} />;
}
