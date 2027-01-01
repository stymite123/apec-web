import { LazyScene } from "@/components/showcase/LazyScene";
import { cn } from "@/lib/utils";

/** The lit stage around a 760×500 demonstration scene; `--z` (set by the caller) scales it. */
export function SceneStage({ slug, className }: { slug: string; className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "relative flex h-[calc(500px*var(--z)+56px)] items-center justify-center overflow-hidden rounded-[4px] bg-star/14",
        className,
      )}
    >
      <div className="[zoom:var(--z)]">
        <LazyScene slug={slug} />
      </div>
    </div>
  );
}
