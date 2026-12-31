"use client";

import { Share2Icon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";

/** Left and right arrow keys walk through the five, as in a gallery. */
export function MemberKeys({ previous, next }: { previous: string; next: string }) {
  const router = useRouter();
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.repeat) return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      // A text cursor or selection on the page (caret browsing) needs the arrows itself.
      if (getSelection()?.rangeCount) return;
      // Inside something that uses the arrows itself (a field, a menu), they stay there.
      if ((event.target as Element).closest("input, textarea, select, [role=dialog]")) return;
      if (event.key === "ArrowLeft") router.push(previous);
      if (event.key === "ArrowRight") router.push(next);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [router, previous, next]);
  return null;
}

/** The phone's own share sheet; a copied link where there is none. */
export function ShareButton({
  title,
  labels,
  className,
}: {
  title: string;
  labels: { share: string; copied: string };
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  // Not in the served HTML: without scripts the button could do nothing.
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const share = async () => {
    const url = location.origin + location.pathname;
    try {
      if (navigator.share) return await navigator.share({ title, url });
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (error) {
      // Closing the share sheet is a choice; a refused clipboard gets the address to copy by hand.
      if ((error as Error).name !== "AbortError") prompt(labels.share, url);
    }
  };
  if (!ready) return null;
  return (
    <button type="button" onClick={share} className={className}>
      <Share2Icon aria-hidden className="size-4.5" />
      <span aria-live="polite">{copied ? labels.copied : labels.share}</span>
    </button>
  );
}
