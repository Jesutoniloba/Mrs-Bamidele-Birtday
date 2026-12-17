"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  ImagePlus,
  LoaderCircle,
  Upload,
  X,
} from "lucide-react";
import {
  addMemoryPhoto,
  type AddMemoryState,
} from "@/app/actions/memories";
import Button from "@/components/ui/button";
import Field from "@/components/ui/field";
import Input from "@/components/ui/input";
import type { MemoryPhoto } from "@/lib/memories";

const initialState: AddMemoryState = { status: "idle" };

const ALLOWED_PHOTO_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/heic",
  "image/heif",
];
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

type AddMemoryDialogProps = {
  open: boolean;
  onClose: () => void;
  onAdded: (photo: MemoryPhoto) => void;
};

export default function AddMemoryDialog({
  open,
  onClose,
  onAdded,
}: AddMemoryDialogProps) {
  // The content mounts fresh on each open, so its form state starts clean.
  return (
    <AnimatePresence>
      {open ? (
        <AddMemoryDialogContent onClose={onClose} onAdded={onAdded} />
      ) : null}
    </AnimatePresence>
  );
}

function AddMemoryDialogContent({
  onClose,
  onAdded,
}: Omit<AddMemoryDialogProps, "open">) {
  const reduceMotion = useReducedMotion();
  const [state, formAction, pending] = useActionState(
    addMemoryPhoto,
    initialState,
  );
  const [name, setName] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);

  const previewUrlRef = useRef<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const handledPhotoRef = useRef<string | null>(null);

  const clearPreview = () => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    setPreview(null);
  };

  useEffect(() => {
    closeButtonRef.current?.focus();
    return () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    };
  }, []);

  // Lock scrolling and close on Escape while the dialog is open.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  // Drop the new photo into the deck once the upload succeeds.
  useEffect(() => {
    if (state.status !== "success" || !state.photo) return;
    if (handledPhotoRef.current === state.photo.src) return;
    handledPhotoRef.current = state.photo.src;
    onAdded(state.photo);
  }, [state, onAdded]);

  const handleFileChange = (file: File | null) => {
    clearPreview();

    if (!file) {
      setFileName(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    if (!ALLOWED_PHOTO_TYPES.includes(file.type)) {
      setFileName(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setLocalError("Please choose an image file (JPG, PNG, WEBP, or GIF).");
      return;
    }

    if (file.size > MAX_PHOTO_BYTES) {
      setFileName(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setLocalError("Photo is too large. Please use an image under 5MB.");
      return;
    }

    const url = URL.createObjectURL(file);
    previewUrlRef.current = url;
    setFileName(file.name);
    setPreview(url);
    setLocalError(null);
  };

  const error = localError ?? (state.status === "error" ? state.message : null);
  const isSuccess = state.status === "success";

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-memory-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#3B2A2C]/88 p-4 backdrop-blur-sm sm:items-center"
    >
      <motion.div
        initial={reduceMotion ? false : { y: 16, scale: 0.98, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={reduceMotion ? { opacity: 0 } : { y: 12, scale: 0.98, opacity: 0 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
        className="relative my-auto w-full max-w-lg overflow-hidden rounded-[2rem] border border-line bg-[#FFFBF8] p-6 shadow-[0_30px_90px_-35px_rgba(59,42,44,0.6)] sm:p-8"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm transition-colors hover:text-berry focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry"
          aria-label="Close add memory dialog"
        >
          <X className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
        </button>

        {isSuccess ? (
          <div className="py-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blush text-berry">
              <CheckCircle2 className="h-7 w-7" strokeWidth={1.6} aria-hidden="true" />
            </div>
            <p className="mt-6 text-[0.65rem] font-medium uppercase tracking-[0.32em] text-berry">
              Photo added
            </p>
            <h2
              id="add-memory-title"
              className="mt-4 font-display text-4xl font-semibold leading-[1] tracking-tight text-foreground"
            >
              Your memory is
              <span className="block italic text-berry">in the deck.</span>
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-muted">
              Thank you for adding to Mrs Abidemi Bamidele&apos;s 50th. Your photo now sits
              with the rest of the collection.
            </p>
            <Button onClick={onClose} className="mt-8">
              See it in the deck
            </Button>
          </div>
        ) : (
          <>
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.32em] text-berry">
              Add to the collection
            </p>
            <h2
              id="add-memory-title"
              className="mt-4 pr-10 font-display text-4xl font-semibold leading-[1] tracking-tight text-foreground"
            >
              Share a photo
              <span className="block italic text-berry">with Mrs Abidemi Bamidele.</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-muted">
              Pick a favourite moment and it will join the memory deck for
              everyone to see.
            </p>

            <form
              action={formAction}
              noValidate
              onSubmit={(event) => {
                if (!fileName) {
                  event.preventDefault();
                  setLocalError("Please choose a photo to add.");
                }
              }}
              className="mt-6 space-y-5"
            >
              <input
                ref={fileInputRef}
                id="memory-photo"
                type="file"
                name="photo"
                accept="image/*"
                className="sr-only"
                onChange={(event) =>
                  handleFileChange(event.target.files?.[0] ?? null)
                }
              />

              {preview ? (
                <div className="overflow-hidden rounded-2xl border border-line bg-background/70">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={preview}
                      alt="Selected memory photo preview"
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-4 px-4 py-3">
                    <p className="truncate text-sm text-muted">{fileName}</p>
                    <div className="flex items-center gap-4">
                      <label
                        htmlFor="memory-photo"
                        className="cursor-pointer text-sm text-muted transition-colors hover:text-berry"
                      >
                        Change
                      </label>
                      <button
                        type="button"
                        onClick={() => handleFileChange(null)}
                        className="inline-flex items-center gap-1.5 text-sm text-berry transition-colors hover:text-berry-dark"
                      >
                        <X className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <label
                  htmlFor="memory-photo"
                  className="flex cursor-pointer items-center gap-4 rounded-2xl border border-dashed border-line bg-background/40 px-4 py-5 transition-colors hover:border-berry/30 hover:bg-background/80"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blush text-berry">
                    <ImagePlus className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-foreground">
                      Choose a photo
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-muted">
                      JPG, PNG, WEBP, or GIF up to 5MB.
                    </span>
                  </span>
                </label>
              )}

              <Field label="Your name" htmlFor="memory-name" hint="Optional">
                <Input
                  id="memory-name"
                  name="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Who is this memory from?"
                  autoComplete="name"
                  maxLength={80}
                />
              </Field>

              {error ? (
                <p
                  className="rounded-2xl border border-berry/20 bg-blush/40 px-4 py-3 text-sm text-berry"
                  role="status"
                >
                  {error}
                </p>
              ) : null}

              <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-muted">
                  Photos are shared with everyone who visits.
                </p>
                <Button type="submit" disabled={pending}>
                  {pending ? (
                    <>
                      <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Adding...
                    </>
                  ) : (
                    <>
                      Add photo
                      <Upload className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
