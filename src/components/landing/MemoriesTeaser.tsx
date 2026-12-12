"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MEMORY_PHOTOS } from "@/lib/memories";

const PREVIEW = MEMORY_PHOTOS.slice(0, 4);

export default function MemoriesTeaser() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="px-6 py-20 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <motion.div
          {...(reduceMotion
            ? {}
            : {
                initial: { opacity: 0, y: 24 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, margin: "-80px" },
                transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
              })}
          className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="inline-flex items-center gap-3 text-[0.65rem] font-medium uppercase tracking-[0.32em] text-berry">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              Memory lane
            </p>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-[0.98] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Moments worth
              <span className="block italic text-berry">holding close.</span>
            </h2>
          </div>
          <Link
            href="/memories"
            className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-surface/70 px-5 py-3 text-sm font-medium text-berry transition-all duration-200 hover:-translate-y-0.5 hover:border-berry/30 hover:text-berry-dark sm:self-auto"
          >
            Swipe through the memories
            <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </motion.div>

        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {PREVIEW.map((photo, index) => (
            <motion.div
              key={photo.src}
              {...(reduceMotion
                ? {}
                : {
                    initial: { opacity: 0, y: 28 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, margin: "-60px" },
                    transition: {
                      duration: 0.65,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  })}
              className={`group relative overflow-hidden rounded-[1.5rem] border border-line bg-surface-alt shadow-sm ${
                index % 2 === 1 ? "lg:translate-y-6" : ""
              }`}
            >
              <div className="relative aspect-[4/5]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 22vw, 45vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3B2A2C]/20 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
