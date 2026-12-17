"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
} from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Images,
  Maximize2,
  X,
} from "lucide-react";
import AddMemoryDialog from "@/components/memories/AddMemoryDialog";
import Button from "@/components/ui/button";
import type { MemoryPhoto } from "@/lib/memories";

type MemoriesGalleryProps = {
  initialPhotos: MemoryPhoto[];
};

const SWIPE_THRESHOLD = 70;

function wrapIndex(index: number, total: number) {
  return (index + total) % total;
}

export default function MemoriesGallery({
  initialPhotos,
}: MemoriesGalleryProps) {
  const reduceMotion = useReducedMotion();
  const [photos, setPhotos] = useState(initialPhotos);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const total = photos.length;
  const isLightboxOpen = lightboxIndex !== null;
  const lightboxPhoto =
    lightboxIndex === null ? null : photos[lightboxIndex];

  const go = useCallback(
    (nextDirection: number) => {
      setDirection(nextDirection);
      setIndex((current) => wrapIndex(current + nextDirection, total));
    },
    [total],
  );

  const goTo = useCallback(
    (nextIndex: number) => {
      setDirection(nextIndex > index ? 1 : -1);
      setIndex(wrapIndex(nextIndex, total));
    },
    [index, total],
  );

  const openLightbox = useCallback((photoIndex: number) => {
    setLightboxIndex(photoIndex);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const stepLightbox = useCallback(
    (nextDirection: number) => {
      setLightboxIndex((current) =>
        current === null ? current : wrapIndex(current + nextDirection, total),
      );
    },
    [total],
  );

  const openAddDialog = useCallback(() => setIsAddOpen(true), []);
  const closeAddDialog = useCallback(() => setIsAddOpen(false), []);

  const handleMemoryAdded = useCallback(
    (photo: MemoryPhoto) => {
      if (photos.some((item) => item.src === photo.src)) return;
      setDirection(1);
      setIndex(photos.length);
      setPhotos([...photos, photo]);
    },
    [photos],
  );

  useEffect(() => {
    if (!isLightboxOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stepLightbox(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepLightbox(-1);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLightboxOpen, closeLightbox, stepLightbox]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (isLightboxOpen || isAddOpen) return;
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [go, isLightboxOpen, isAddOpen]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -SWIPE_THRESHOLD || info.velocity.x < -350) {
      go(1);
    } else if (info.offset.x > SWIPE_THRESHOLD || info.velocity.x > 350) {
      go(-1);
    }
  };

  const stack = [0, 1, 2]
    .filter((offset) => offset < total)
    .map((offset) => {
      const photoIndex = wrapIndex(index + offset, total);
      return { offset, photoIndex, photo: photos[photoIndex] };
    })
    .reverse();

  return (
    <>
      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div className="mx-auto w-full max-w-[32rem]">
          <div className="relative aspect-[4/5] select-none">
            {stack.map(({ offset, photoIndex, photo }) => {
              const isTop = offset === 0;
              const scale = 1 - offset * 0.045;
              const y = offset * 18;
              const rotate = offset === 0 ? 0 : offset === 1 ? 2.2 : -2.2;
              const opacity = offset === 2 ? 0.55 : offset === 1 ? 0.8 : 1;

              if (isTop) {
                return (
                  <AnimatePresence initial={false} custom={direction} mode="popLayout" key="top-card">
                    <motion.button
                      key={photo.src}
                      type="button"
                      custom={direction}
                      initial={
                        reduceMotion
                          ? { opacity: 1 }
                          : { x: direction > 0 ? 120 : -120, opacity: 0, rotate: direction > 0 ? 6 : -6 }
                      }
                      animate={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 0 }}
                      exit={
                        reduceMotion
                          ? { opacity: 0 }
                          : { x: direction > 0 ? -160 : 160, opacity: 0, rotate: direction > 0 ? -8 : 8 }
                      }
                      transition={{ type: "spring", stiffness: 320, damping: 30, mass: 0.8 }}
                      drag={reduceMotion ? false : "x"}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.7}
                      onDragEnd={handleDragEnd}
                      onClick={() => openLightbox(photoIndex)}
                      className="absolute inset-0 z-20 cursor-grab overflow-hidden rounded-[2rem] border border-line bg-surface-alt shadow-[0_24px_70px_-30px_rgba(59,42,44,0.45)] active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                      aria-label={`Open photo ${photoIndex + 1} of ${total}`}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 1024px) 32rem, 90vw"
                        className="object-cover"
                        priority={photoIndex < 2}
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3B2A2C]/25 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                      <span className="pointer-events-none absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-background/90 text-berry shadow-sm">
                        <Maximize2 className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                      </span>
                    </motion.button>
                  </AnimatePresence>
                );
              }

              return (
                <div
                  key={`${photo.src}-stack-${offset}`}
                  className="absolute inset-0 overflow-hidden rounded-[2rem] border border-line bg-surface-alt shadow-sm"
                  style={{
                    transform: `translateY(${y}px) scale(${scale}) rotate(${rotate}deg)`,
                    transformOrigin: "center bottom",
                    opacity,
                    zIndex: 10 - offset,
                  }}
                  aria-hidden="true"
                >
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 32rem, 90vw"
                    className="object-cover"
                  />
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface/80 text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-berry/30 hover:text-berry focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-label="Previous memory"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
            </button>

            <div className="text-center">
              <p className="font-display text-2xl italic text-foreground">
                {index + 1} <span className="text-muted">/</span> {total}
              </p>
              <p className="mt-1 text-[0.62rem] font-medium uppercase tracking-[0.24em] text-muted">
                Swipe or use arrows
              </p>
            </div>

            <button
              type="button"
              onClick={() => go(1)}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface/80 text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-berry/30 hover:text-berry focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-label="Next memory"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="max-w-md lg:justify-self-center">
          <p className="inline-flex items-center gap-3 text-[0.65rem] font-medium uppercase tracking-[0.32em] text-berry">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            Swipe the deck
          </p>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-[1] tracking-tight text-foreground sm:text-5xl">
            Every photo holds
            <span className="block italic text-berry">a little story.</span>
          </h2>
          <p className="mt-6 text-base leading-8 text-muted sm:text-lg">
            Drag the card, tap the arrows, or open it full screen. These are
            little pieces of Mrs Abidemi Bamidele&apos;s world, gathered here for her 50th.
          </p>

          <div className="mt-8 flex items-center gap-3 text-sm text-muted">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blush text-berry">
              <Images className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
            </span>
            <span>
              {total} memories in this collection
            </span>
          </div>

          <div className="mt-8 rounded-2xl border border-line bg-surface/60 p-5">
            <Button onClick={openAddDialog}>
              <ImagePlus className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              Add a memory
            </Button>
            <p className="mt-3 text-xs leading-6 text-muted">
              Have a photo of Mrs Abidemi Bamidele? Add it and it joins the deck in the same
              format for everyone to see.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {photos.map((photo, photoIndex) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => goTo(photoIndex)}
                aria-label={`Go to memory ${photoIndex + 1}`}
                aria-current={photoIndex === index ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all duration-200 ${
                  photoIndex === index
                    ? "w-7 bg-berry"
                    : "w-2.5 bg-line hover:bg-gold"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isLightboxOpen && lightboxPhoto && lightboxIndex !== null ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Photo ${lightboxIndex + 1} of ${total}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B2A2C]/88 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative h-[78vh] w-full max-w-5xl"
            >
              <Image
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
              <button
                type="button"
                onClick={closeLightbox}
                className="absolute right-2 top-2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm transition-colors hover:text-berry focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry"
                aria-label="Close photo"
              >
                <X className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                className="absolute left-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm transition-colors hover:text-berry focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepLightbox(1)}
                className="absolute right-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm transition-colors hover:text-berry focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry"
                aria-label="Next photo"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
              </button>
              <p className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-background/90 px-4 py-2 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-muted shadow-sm">
                {lightboxIndex + 1} / {total}
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AddMemoryDialog
        open={isAddOpen}
        onClose={closeAddDialog}
        onAdded={handleMemoryAdded}
      />
    </>
  );
}
