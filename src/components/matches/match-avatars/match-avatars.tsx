import Image from "next/image";
import { HeartPawIcon } from "@/components/ui/icons";

interface MatchAvatarsProps {
  myPhotoUrl: string | null;
  otherPhotoUrl: string | null;
  size?: "row" | "header" | "sheet";
}

const sizes = {
  row: { wrapper: "relative flex shrink-0", circle: "size-12 overflow-hidden rounded-full bg-line ring-2 ring-card", overlap: "-ml-4", heart: "pair-heart", icon: "size-4", pixels: 96 },
  header: { wrapper: "relative flex shrink-0", circle: "size-11 overflow-hidden rounded-full bg-line ring-2 ring-paper", overlap: "-ml-4", heart: "pair-heart", icon: "size-4", pixels: 88 },
  sheet: { wrapper: "relative mx-auto flex w-fit", circle: "size-20 overflow-hidden rounded-full bg-line ring-4 ring-card", overlap: "-ml-5", heart: "pair-heart pair-heart--lg", icon: "size-6", pixels: 160 },
};

function Photo({ url, pixels }: { url: string | null; pixels: number }) {
  return url ? <Image src={url} alt="" width={pixels} height={pixels} unoptimized className="size-full object-cover" /> : null;
}

export function MatchAvatars({ myPhotoUrl, otherPhotoUrl, size = "row" }: MatchAvatarsProps) {
  const style = sizes[size];
  return (
    <span className={style.wrapper} aria-hidden="true" data-testid="match-avatars">
      <span className={style.circle}>
        <Photo url={myPhotoUrl} pixels={style.pixels} />
      </span>
      <span className={`${style.overlap} ${style.circle}`}>
        <Photo url={otherPhotoUrl} pixels={style.pixels} />
      </span>
      <span className={style.heart}>
        <HeartPawIcon className={`${style.icon} shrink-0`} />
      </span>
    </span>
  );
}
