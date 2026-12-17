"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Heart, Sparkles } from "lucide-react";
import CelebrationConfetti from "@/components/landing/CelebrationConfetti";
import Countdown from "@/components/landing/Countdown";
import { getBirthdayState, type BirthdayState } from "@/lib/countdown";
import { cn } from "@/lib/utils";

type HeroProps = {
  photoSrc?: string;
  className?: string;
};

const subscribeToBirthday = (onChange: () => void) => {
  const interval = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(interval);
};

const getBirthdaySnapshot = () => getBirthdayState();
const getServerBirthdaySnapshot = (): BirthdayState => "before";

const COPY: Record<BirthdayState, { eyebrow: string; lead: string }> = {
  before: {
    eyebrow: "Golden jubilee",
    lead: "The candles are getting ready, the love is already here, and the countdown to Mrs Abidemi Bamidele's 50th has begun.",
  },
  today: {
    eyebrow: "Today is the day",
    lead: "Fifty looks beautiful on you, Mrs Abidemi Bamidele. Today is for joy, laughter, and all the love you deserve.",
  },
  after: {
    eyebrow: "A 50th to remember",
    lead: "The candles may be out, but the love is still glowing. Thank you for celebrating Mrs Abidemi Bamidele's 50th.",
  },
};

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero({ photoSrc, className }: HeroProps) {
  const reduceMotion = useReducedMotion();
  const birthdayState = useSyncExternalStore(
    subscribeToBirthday,
    getBirthdaySnapshot,
    getServerBirthdaySnapshot,
  );
  const copy = COPY[birthdayState];

  const reveal = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease },
        };

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden px-6 pb-24 pt-8 sm:px-10 sm:pt-12 lg:px-16 lg:pb-28",
        className,
      )}
    >
      {birthdayState === "today" ? <CelebrationConfetti /> : null}

      <div
        className="ambient-float pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-[#F2D8D8] opacity-80 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="ambient-drift pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#F1DFC8] opacity-80 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-px w-40 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/60 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div className="relative text-center lg:text-left">
          <div
            className="pointer-events-none absolute -left-4 -top-10 font-display text-[9rem] font-semibold leading-none tracking-[-0.06em] text-berry/[0.07] select-none sm:-left-2 sm:-top-16 sm:text-[13rem] lg:-left-8 lg:text-[16rem]"
            aria-hidden="true"
          >
            50
          </div>

          <motion.p
            {...reveal(0)}
            className="mb-6 inline-flex items-center gap-3 text-[0.65rem] font-medium uppercase tracking-[0.32em] text-berry"
          >
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            {copy.eyebrow}
          </motion.p>

          <motion.div {...reveal(0.08)}>
            <p className="font-display text-[1.1rem] italic tracking-wide text-gold sm:text-xl">
              CHAPTER FIFTY
            </p>
            <h1 className="mt-3 font-display text-5xl font-semibold leading-[0.9] tracking-tight text-balance text-foreground sm:text-7xl lg:text-[5.6rem]">
              Happy 50th birthday,
              <span className="mt-1 block italic text-berry">Mrs Abidemi Bamidele.</span>
            </h1>
          </motion.div>

          <motion.p
            {...reveal(0.16)}
            className="mx-auto mt-7 max-w-lg text-base leading-8 text-muted sm:text-lg lg:mx-0"
          >
            {copy.lead}
          </motion.p>

          <motion.div {...reveal(0.24)} className="mx-auto mt-10 max-w-md lg:mx-0">
            <Countdown />
          </motion.div>

          <motion.div
            {...reveal(0.32)}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <span className="rounded-full border border-gold/35 bg-surface/70 px-4 py-2 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-muted">
              DECEMBER 18, 2026
            </span>
            <span className="rounded-full border border-line bg-blush/50 px-4 py-2 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-berry">
              Fifty &amp; golden
            </span>
          </motion.div>

          <motion.div
            {...reveal(0.4)}
            className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
          >
            <Link
              href="/wishes"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-berry px-7 py-3.5 text-sm font-medium text-background shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-berry-dark hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Send a wish
              <Heart className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </Link>
            <Link
              href="/memories"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface/70 px-7 py-3.5 text-sm font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-berry/30 hover:text-berry focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              See the memories
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        <motion.div
          {...(reduceMotion
            ? {}
            : {
                initial: { opacity: 0, y: 24, scale: 0.98 },
                animate: { opacity: 1, y: 0, scale: 1 },
                transition: { duration: 0.9, delay: 0.18, ease },
              })}
          className="relative mx-auto w-full max-w-sm"
        >
          <div
            className="absolute -inset-5 -z-10 rotate-3 rounded-t-[12rem] rounded-b-[2.5rem] border border-gold/45"
            aria-hidden="true"
          />
          <div
            className="absolute -right-3 top-8 z-20 flex h-20 w-20 items-center justify-center rounded-full border border-gold/50 bg-surface/95 shadow-sm backdrop-blur-sm sm:-right-6 sm:h-24 sm:w-24"
            aria-hidden="true"
          >
            <div className="text-center">
              <span className="block font-display text-3xl font-semibold leading-none text-berry sm:text-4xl">
                50
              </span>
              <span className="mt-1 block text-[0.5rem] font-medium uppercase tracking-[0.22em] text-muted">
                &amp; golden
              </span>
            </div>
          </div>
          <div
            className="absolute inset-x-8 -bottom-4 -z-10 h-24 rounded-full bg-berry/15 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative rounded-t-[11rem] rounded-b-[2.25rem] border border-line bg-surface p-3 shadow-[0_24px_60px_-30px_rgba(59,42,44,0.4)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[10rem] rounded-b-[1.6rem] bg-surface-alt">
              {photoSrc ? (
                <Image
                  src={photoSrc}
                  alt="Portrait of Mrs Abidemi Bamidele"
                  fill
                  sizes="(min-width: 1024px) 380px, 80vw"
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
                  <span className="flex h-24 w-24 items-center justify-center rounded-full border border-gold/50 bg-background/80 font-display text-5xl italic text-berry">
                    S
                  </span>
                  <p className="text-[0.6rem] font-medium uppercase tracking-[0.28em] text-muted">
                    A portrait of Mrs Abidemi Bamidele
                  </p>
                </div>
              )}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3B2A2C]/15 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>

          <Sparkles
            className="absolute -left-4 top-16 h-5 w-5 text-gold/80"
            strokeWidth={1.4}
            aria-hidden="true"
          />
          <Sparkles
            className="absolute -right-2 top-44 h-4 w-4 text-berry/50"
            strokeWidth={1.4}
            aria-hidden="true"
          />

          <div className="absolute -left-4 bottom-24 z-20 rotate-[-8deg] rounded-full border border-berry/20 bg-[#FFF9F7] px-4 py-2 shadow-sm sm:-left-8">
            <span className="font-display text-base italic text-berry sm:text-lg">
              GOLDEN JUBILEE
            </span>
          </div>

          <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-full border border-line bg-background px-4 py-2.5 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-gold" strokeWidth={1.6} aria-hidden="true" />
            <span className="font-display text-sm italic text-foreground">
              {birthdayState === "today" ? "today we celebrate you" : "a little love, a lot of joy"}
            </span>
            <Sparkles className="h-3.5 w-3.5 text-gold" strokeWidth={1.6} aria-hidden="true" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
