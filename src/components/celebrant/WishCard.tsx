import { CalendarDays, Heart } from "lucide-react";
import type { Wish } from "@/types/db";

export type WishWithPhotoUrl = Wish & { photoUrl?: string | null };

type WishCardProps = {
  wish: WishWithPhotoUrl;
  index: number;
  onOpen: () => void;
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "medium",
    timeZone: "Africa/Lagos",
  }).format(new Date(value));
}

export default function WishCard({ wish, index, onOpen }: WishCardProps) {
  const sender = wish.sender_name ?? "Someone special";

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      aria-label={`Open wish from ${sender}`}
    >
      <div className="relative overflow-hidden rounded-[1.5rem] border border-line bg-[#FFFBF8] p-6 shadow-[0_18px_50px_-35px_rgba(59,42,44,0.35)] transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-[0_24px_60px_-35px_rgba(59,42,44,0.45)]">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-[linear-gradient(180deg,#F6EAE6_0%,rgba(246,234,230,0)_100%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-10 w-20 -translate-x-1/2 rounded-b-[1.25rem] border-x border-b border-line bg-[#F7ECE8]"
          aria-hidden="true"
        />
        <div className="relative flex items-start justify-between gap-4 pt-4">
          <div className="min-w-0">
            <p className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-muted">
              Wish #{index + 1}
            </p>
            <p className="mt-3 font-display text-2xl italic text-foreground sm:text-3xl">
              {sender}
            </p>
            <p className="mt-3 inline-flex items-center gap-2 text-xs tracking-[0.12em] text-muted">
              <CalendarDays className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              {formatDate(wish.created_at)}
            </p>
          </div>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blush text-berry">
            <Heart className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
          </span>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-dashed border-line pt-4">
          <p className="font-display text-lg italic text-berry">Tap to open</p>
          <span className="text-[0.62rem] font-medium uppercase tracking-[0.2em] text-muted">
            {wish.photoUrl ? "Photo inside" : "A note inside"}
          </span>
        </div>
      </div>
    </button>
  );
}
