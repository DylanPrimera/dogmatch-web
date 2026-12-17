import type { Metadata } from "next";
import { getDiscovery } from "@/actions/discovery/get-discovery";
import { getLikeQuota } from "@/actions/discovery/get-like-quota";
import { getMyDogs } from "@/actions/dogs/get-my-dogs";
import { ApiErrorPanel } from "@/components/ui/api-error-panel/api-error-panel";
import { requireMe } from "@/lib/require-me";
import { DiscoverView } from "./ui/discover-view";

export const metadata: Metadata = { title: "Descubrir" };

export default async function DiscoverPage() {
  const [{ me, error }, dogs, quota] = await Promise.all([requireMe(), getMyDogs(), getLikeQuota()]);
  if (error) return <ApiErrorPanel error={error} />;
  if (!dogs.ok) return <ApiErrorPanel error={dogs.error} />;
  if (!quota.ok) return <ApiErrorPanel error={quota.error} />;
  const activeDog = dogs.data.find((dog) => dog.id === me.activeDogId) ?? dogs.data[0];
  if (!activeDog) return null;
  const deck = await getDiscovery(activeDog.id);
  if (!deck.ok) return <ApiErrorPanel error={deck.error} />;
  return <DiscoverView dogs={dogs.data} activeDog={activeDog} initialDogs={deck.data} remaining={quota.data.remaining} limit={quota.data.limit} />;
}
