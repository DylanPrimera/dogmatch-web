import { IconSearch } from "@tabler/icons-react";
import { DiscoverIcon, MatchesIcon, ProfileIcon } from "@/components/ui/icons";
import type { NavigationIcon } from "@/config/navigation";

export function NavIcon({ icon }: { icon: NavigationIcon }) {
  const className = "size-6 shrink-0";
  if (icon === "discover") return <DiscoverIcon className={className} />;
  if (icon === "matches") return <MatchesIcon className={className} />;
  if (icon === "profile") return <ProfileIcon className={className} />;
  return <IconSearch className={className} aria-hidden="true" />;
}
