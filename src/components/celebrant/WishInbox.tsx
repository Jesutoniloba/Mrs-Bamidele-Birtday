"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  LogOut,
  MailOpen,
  Sparkles,
  X,
} from "lucide-react";
import { lockCelebrantInbox } from "@/app/actions/celebrant";
import WishCard, { type WishWithPhotoUrl } from "@/components/celebrant/WishCard";

type WishInboxProps = {
  wishes: WishWithPhotoUrl[];
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "long",
    timeZone: "Africa/Lagos",
  }).format(new Date(value));
}

export default function WishInbox({ wishes }: WishInboxProps) {
  const reduceMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isOpened, setIsOpened] = useState(false);
  const [direction, setDirection] = useState(0);

  const selectedWish = selectedIndex === null ? null : wishes[selectedIndex];

  const close = useCallback(() => {
    setSelectedIndex(null);
    setIsOpened(false);
  }, []);

  const openWish = (index: number) => {
    setDirection(0);
    setSelectedIndex(index);
    setIsOpened(false);
  };

  const goNext = useCallback(() => {
    if (selectedIndex === null) return;
    setDirection(1);
    setSelectedIndex((selectedIndex + 1) % wishes.length);
    setIsOpened(false);
  }, [selectedIndex, wishes.length]);

  const goPrev = useCallback(() => {
    if (selectedIndex === null) return;
    setDirection(-1);
    setSelectedIndex((selectedIndex - 1 + wishes.length) % wishes.length);
    setIsOpened(false);
  }, [selectedIndex, wishes.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") goNext();
      if (event.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [close, goNext, goPrev, selectedIndex]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [selectedIndex]);

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-6xl"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-3 text-[0.65rem] font-medium uppercase tracking-[0.32em] text-berry">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            Mrs Abidemi Bamidele&apos;s inbox
          </p>
          <h1 className="mt-5 font-display text-5xl font-semibold leading-[0.95] tracking-tight text-foreground sm:text-6xl">
            Wishes for your
            <span className="block italic text-berry">50th chapter.</span>
          </h1>
          <p className="mt-6 text-base leading-8 text-muted sm:text-lg">
            Tap an envelope to open it and read your message.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-2 text-sm text-muted">
            <Sparkles className="h-4 w-4 text-gold" strokeWidth={1.6} aria-hidden="true" />
            {wishes.length} {wishes.length === 1 ? "wish" : "wishes"} so far
          </p>
        </div>

        <form action={lockCelebrantInbox}>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-5 py-3 text-sm font-medium text-muted transition-colors hover:text-berry focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <LogOut className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
            Lock inbox
          </button>
        </form>
      </div>

      {wishes.length === 0 ? (
        <div className="mt-12 rounded-[2rem] border border-line bg-surface/70 p-10 text-center">
          <p className="font-display text-3xl italic text-foreground">No wishes yet.</p>
          <p className="mt-3 text-sm leading-7 text-muted">
            When people send messages, they&apos;ll show up here.
          </p>
        </div>
      ) : (
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {wishes.map((wish, index) => (
            <motion.div
              key={wish.id}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: reduceMotion ? 0 : index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <WishCard wish={wish} index={index} onOpen={() => openWish(index)} />
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {selectedWish && selectedIndex !== null ? (
          <motion.div
            className="fixed inset-0 z-50 overflow-y-auto bg-[#2A1E1F]/55 p-4 backdrop-blur-sm sm:p-6"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={`Wish from ${selectedWish.sender_name ?? "Someone special"}`}
          >
            <motion.div
              className="relative mx-auto flex min-h-full w-full max-w-3xl flex-col items-center justify-center"
              initial={reduceMotion ? false : { y: 24, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { y: 16, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-4 flex w-full items-center justify-between gap-4 text-background">
                <p className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-background/80">
                  Wish {selectedIndex + 1} of {wishes.length}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-background/25 bg-background/10 text-background transition-colors hover:bg-background/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background"
                    aria-label="Previous wish"
                  >
                    <ChevronLeft className="h-5 w-5" strokeWidth={1.7} />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-background/25 bg-background/10 text-background transition-colors hover:bg-background/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background"
                    aria-label="Next wish"
                  >
                    <ChevronRight className="h-5 w-5" strokeWidth={1.7} />
                  </button>
                  <button
                    type="button"
                    onClick={close}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-background/25 bg-background/10 text-background transition-colors hover:bg-background/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background"
                    aria-label="Close"
                  >
                    <X className="h-5 w-5" strokeWidth={1.7} />
                  </button>
                </div>
              </div>

              <div className="w-full overflow-hidden rounded-[2rem] border border-line/70 bg-[#F6ECE8] p-4 shadow-2xl sm:p-6">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={selectedWish.id + (isOpened ? "-open" : "-closed")}
                    initial={reduceMotion ? false : { opacity: 0, x: direction * 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, x: direction * -24 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    drag={isOpened ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.18}
                    onDragEnd={(_, info) => {
                      if (!isOpened) return;
                      if (info.offset.x < -60) goNext();
                      if (info.offset.x > 60) goPrev();
                    }}
                  >
                    {!isOpened ? (
                      <button
                        type="button"
                        onClick={() => setIsOpened(true)}
                        className="group relative mx-auto block w-full max-w-xl rounded-[1.5rem] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry"
                        aria-label="Open envelope"
                      >
                        <div className="relative overflow-hidden rounded-[1.5rem] border border-line bg-[#FBF3F0] px-6 pb-10 pt-16 sm:px-10 sm:pb-12 sm:pt-20">
                          <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,#F0DCD8_0%,rgba(240,220,216,0)_100%)]" />
                          <motion.div
                            className="pointer-events-none absolute left-0 top-0 h-0 w-0 border-l-[min(42vw,300px)] border-r-[min(42vw,300px)] border-t-[170px] border-l-transparent border-r-transparent border-t-[#ECD2CF]"
                            style={{ transformOrigin: "top center" }}
                            initial={false}
                            animate={{ rotateX: 0 }}
                          />
                          <div className="pointer-events-none absolute left-1/2 top-[108px] z-10 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full border border-gold/40 bg-[#FFF9F5] shadow-sm">
                            <span className="font-display text-2xl font-semibold text-berry">50</span>
                          </div>
                          <div className="relative z-10 mx-auto mt-16 max-w-sm rounded-2xl border border-line bg-[#FFFCFA] px-6 py-8 text-center shadow-sm">
                            <p className="text-[0.62rem] font-medium uppercase tracking-[0.28em] text-muted">
                              A birthday note for
                            </p>
                            <p className="mt-4 font-display text-4xl italic text-berry">Mrs Abidemi Bamidele</p>
                            <p className="mt-6 font-display text-2xl text-foreground">
                              From {selectedWish.sender_name ?? "Someone special"}
                            </p>
                            <p className="mt-3 text-sm text-muted">{formatDate(selectedWish.created_at)}</p>
                            <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-blush px-4 py-2 text-sm font-medium text-berry transition-transform group-hover:scale-[1.02]">
                              <MailOpen className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                              Tap to open envelope
                            </div>
                          </div>
                        </div>
                      </button>
                    ) : (
                      <div className="mx-auto w-full max-w-2xl">
                        <div className="relative mx-auto mb-[-18px] h-24 max-w-xl overflow-hidden" aria-hidden="true">
                          <div className="absolute inset-x-0 top-0 mx-auto h-0 w-0 border-l-[min(42vw,320px)] border-r-[min(42vw,320px)] border-t-[110px] border-l-transparent border-r-transparent border-t-[#E7CBC8]" />
                        </div>
                        <article className="relative overflow-hidden rounded-[1.75rem] border border-line bg-[#FFFBF8] px-6 py-8 shadow-[0_24px_70px_-35px_rgba(59,42,44,0.45)] sm:px-10 sm:py-10">
                          <div className="pointer-events-none absolute right-5 top-5 flex h-14 w-14 rotate-[12deg] items-center justify-center rounded-full border border-gold/35 bg-gold-soft/30 text-berry">
                            <span className="font-display text-lg font-semibold">50</span>
                          </div>
                          <p className="text-[0.62rem] font-medium uppercase tracking-[0.28em] text-muted">
                            {formatDate(selectedWish.created_at)}
                          </p>
                          <p className="mt-5 font-display text-3xl italic text-berry sm:text-4xl">
                            Dear Mrs Abidemi Bamidele,
                          </p>
                          <div className="mt-6 space-y-5">
                            <p className="whitespace-pre-wrap text-base leading-8 text-foreground sm:text-lg">
                              {selectedWish.message}
                            </p>
                          </div>

                          {selectedWish.photoUrl ? (
                            <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-surface-alt">
                              <div className="relative aspect-[4/3]">
                                <Image
                                  src={selectedWish.photoUrl}
                                  alt={`Photo from ${selectedWish.sender_name ?? "a well-wisher"}`}
                                  fill
                                  sizes="(min-width: 768px) 42rem, 90vw"
                                  className="object-cover"
                                />
                              </div>
                            </div>
                          ) : null}

                          <div className="mt-8 border-t border-line pt-6">
                            <p className="font-display text-2xl italic text-foreground">
                              With love, {selectedWish.sender_name ?? "Someone special"}
                            </p>
                            <p className="mt-3 inline-flex items-center gap-2 text-xs tracking-[0.14em] text-muted">
                              <Heart className="h-3.5 w-3.5 text-berry" strokeWidth={1.7} aria-hidden="true" />
                              For your 50th birthday
                            </p>
                          </div>
                        </article>
                        <p className="mt-4 text-center text-xs tracking-[0.14em] text-muted">
                          Swipe or use arrows to read another wish
                        </p>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}


