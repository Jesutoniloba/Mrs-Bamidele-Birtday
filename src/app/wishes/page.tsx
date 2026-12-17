import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Heart } from "lucide-react";
import WishForm from "@/components/wishes/WishForm";

export const metadata: Metadata = {
  title: "Send a Wish | Mrs Abidemi Bamidele's 50th Birthday Celebration",
  description: "Leave a birthday wish for Mrs Abidemi Bamidele as she celebrates her 50th.",
};

export default function WishesPage() {
  return (
    <main className="relative flex-1 overflow-hidden px-6 pb-24 pt-10 sm:px-10 sm:pt-14 lg:px-16">
      <div
        className="ambient-float pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-[#F2D8D8] opacity-70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="ambient-drift pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#F1DFC8] opacity-80 blur-3xl"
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

        <div className="mt-8 grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
          <div className="max-w-xl">
            <p className="mb-5 inline-flex items-center gap-3 text-[0.65rem] font-medium uppercase tracking-[0.32em] text-berry">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              A keepsake note
            </p>
            <h1 className="font-display text-5xl font-semibold leading-[0.95] tracking-tight text-balance text-foreground sm:text-6xl">
              Leave a little love
              <span className="block italic text-berry">for her 50th.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-8 text-muted sm:text-lg">
              Write a wish, a prayer, a memory, or a cheer for the beautiful
              chapter ahead. Your note will be part of Mrs Abidemi Bamidele&apos;s birthday keepsake.
            </p>

            <div className="mt-10 rounded-[1.75rem] border border-line bg-[#F7ECE8] p-6">
              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blush text-berry">
                  <Heart className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-2xl italic text-foreground">
                    Make it personal.
                  </p>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    The best wishes sound like you. Sweet, funny, heartfelt, or all three.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <WishForm />
        </div>
      </section>
    </main>
  );
}
