"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

export default function WishTeaser() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-berry px-6 py-20 text-background sm:px-10 lg:px-16">
      <div
        className="pointer-events-none absolute right-[-4rem] top-[-3rem] font-display text-[10rem] leading-none text-white/10 select-none sm:text-[14rem]"
        aria-hidden="true"
      >
        50
      </div>
      <motion.div
        {...(reduceMotion
          ? {}
          : {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true, margin: "-80px" },
              transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
            })}
        className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end"
      >
        <div>
          <p className="inline-flex items-center gap-3 text-[0.65rem] font-medium uppercase tracking-[0.32em] text-[#F6E7D7]">
            <span className="h-px w-8 bg-gold-soft" aria-hidden="true" />
            A note for Mrs Abidemi Bamidele
          </p>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-[0.98] tracking-tight text-[#FFF9F7] sm:text-5xl lg:text-6xl">
            Got a wish for her
            <span className="block italic text-[#F3DCC4]">50th chapter?</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-[#F7EDEA] sm:text-lg">
            A prayer, a funny memory, a sweet message, or a big cheer for the
            year ahead. Leave something Mrs Abidemi Bamidele can smile at again and again.
          </p>
        </div>

        <div className="lg:justify-self-end">
          <div className="mb-6 flex items-center gap-3 text-sm text-[#F7EDEA]">
            <Sparkles className="h-4 w-4 text-gold-soft" strokeWidth={1.6} aria-hidden="true" />
            <span>It only takes a moment.</span>
          </div>
          <Link
            href="/wishes"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFF9F7] px-7 py-3.5 text-sm font-medium text-berry shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-berry"
          >
            Write your wish
            <Heart className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
