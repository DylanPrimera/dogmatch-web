export function Skeleton({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`block animate-pulse rounded-xl bg-ivory motion-reduce:animate-none ${className}`} />;
}
