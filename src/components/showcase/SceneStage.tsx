import { LazyScene } from "@/components/showcase/LazyScene";
import { cn } from "@/lib/utils";

/** The lit stage around a 760×500 demonstration scene; `--z` (set by the caller) scales it. */
export function SceneStage({ slug, className }: { slug: string; className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "relative flex h-[calc(500px*var(--z)+56px)] items-center justify-center overflow-hidden rounded-[28px] bg-[radial-gradient(130%_100%_at_50%_0%,#ffffff_0%,#e6e9ee_62%,#d9dde4_100%)] shadow-[inset_0_0_0_1px_rgb(14_18_32/0.05)]",
        className,
      )}
    >
      <div className="[zoom:var(--z)]">
        <LazyScene slug={slug} />
      </div>
    </div>
  );
}
