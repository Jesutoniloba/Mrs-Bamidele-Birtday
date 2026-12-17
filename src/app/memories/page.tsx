import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import MemoriesGallery from "@/components/memories/MemoriesGallery";
import { MEMORY_PHOTOS } from "@/lib/memories";
import { getMemoryPhotos } from "@/lib/memories-server";

export const metadata: Metadata = {
  title: "Memories | Mrs Abidemi Bamidele's 50th Birthday Celebration",
  description:
    "A little collection of favourite memories gathered for Mrs Abidemi Bamidele's 50th birthday.",
};

async function MemoryDeck() {
  const photos = await getMemoryPhotos();
  return <MemoriesGallery initialPhotos={photos} />;
}

export default function MemoriesPage() {
  return (
    <main className="relative flex-1 overflow-hidden px-6 pb-24 pt-10 sm:px-10 sm:pt-14 lg:px-16">
      <div
        className="ambient-float pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-[#F2D8D8] opacity-70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="ambient-drift pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#F1DFC8] opacity-80 blur-3xl"
        aria-hidden="true"
      />

      <section className="relative z-10 mx-auto w-full max-w-6xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-muted transition-colors hover:text-berry"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
          Back home
        </Link>

        <div className="mt-8 max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-3 text-[0.65rem] font-medium uppercase tracking-[0.32em] text-berry">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            The memory deck
          </p>
          <h1 className="font-display text-5xl font-semibold leading-[0.95] tracking-tight text-balance text-foreground sm:text-6xl lg:text-7xl">
            A little collection of
            <span className="block italic text-berry">beautiful moments.</span>
          </h1>
          <p className="mt-6 text-base leading-8 text-muted sm:text-lg">
            Some moments are too good to keep still. Swipe through the memories
            and tap any photo to see it up close &mdash; and add one of your own
            to the deck.
          </p>
        </div>

        <Suspense fallback={<MemoriesGallery initialPhotos={MEMORY_PHOTOS} />}>
          <MemoryDeck />
        </Suspense>
      </section>
    </main>
  );
}
