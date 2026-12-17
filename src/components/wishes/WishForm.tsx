"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Camera, CheckCircle2, ImagePlus, LoaderCircle, Send, X } from "lucide-react";
import { submitWish, type WishActionState } from "@/app/actions/wishes";
import Button from "@/components/ui/button";
import Field from "@/components/ui/field";
import Input from "@/components/ui/input";
import Textarea from "@/components/ui/textarea";

const initialState: WishActionState = { status: "idle" };

export default function WishForm() {
  const reduceMotion = useReducedMotion();
  const [state, formAction, pending] = useActionState(submitWish, initialState);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [photoName, setPhotoName] = useState<string | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [localErrors, setLocalErrors] = useState<{ name?: string; message?: string; photo?: string }>({});
  const previewUrlRef = useRef<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    };
  }, []);

  const handlePhotoChange = (file: File | null) => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    if (!file) {
      setPhotoName(null);
      setPhotoPreview(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/heic", "image/heif"];
    if (!allowedTypes.includes(file.type)) {
      setPhotoName(null);
      setPhotoPreview(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setLocalErrors((current) => ({ ...current, photo: "Please choose an image file (JPG, PNG, WEBP, or GIF)." }));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setPhotoName(null);
      setPhotoPreview(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setLocalErrors((current) => ({ ...current, photo: "Photo is too large. Please use an image under 5MB." }));
      return;
    }
    const url = URL.createObjectURL(file);
    previewUrlRef.current = url;
    setPhotoName(file.name);
    setPhotoPreview(url);
    setLocalErrors((current) => ({ ...current, photo: undefined }));
  };

  const validate = () => {
    const nextErrors: { name?: string; message?: string } = {};
    if (!name.trim()) nextErrors.name = "Please add your name so Mrs Abidemi Bamidele knows who this is from.";
    if (!message.trim()) nextErrors.message = "Write a little message for Mrs Abidemi Bamidele.";
    else if (message.trim().length < 10) nextErrors.message = "Make it just a bit longer so she can feel the love.";
    setLocalErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const errors = {
    name: localErrors.name ?? state.fieldErrors?.name,
    message: localErrors.message ?? state.fieldErrors?.message,
    photo: localErrors.photo ?? state.fieldErrors?.photo,
  };

  if (state.status === "success") {
    return (
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[2rem] border border-line bg-[#FFFBF8] p-8 shadow-[0_24px_70px_-35px_rgba(59,42,44,0.4)] sm:p-10"
      >
        <div className="pointer-events-none absolute right-6 top-6 flex h-16 w-16 rotate-[12deg] items-center justify-center rounded-full border border-gold/40 bg-gold-soft/40 text-berry">
          <span className="font-display text-xl font-semibold">50</span>
        </div>
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blush text-berry">
          <CheckCircle2 className="h-7 w-7" strokeWidth={1.6} aria-hidden="true" />
        </div>
        <p className="mt-6 text-[0.65rem] font-medium uppercase tracking-[0.32em] text-berry">
          Your note was sent
        </p>
        <h2 className="mt-4 font-display text-4xl font-semibold leading-[1] tracking-tight text-foreground sm:text-5xl">
          Mrs Abidemi Bamidele is going to
          <span className="block italic text-berry">love this.</span>
        </h2>
        <p className="mt-5 max-w-md text-base leading-8 text-muted">
          Thank you for celebrating her 50th. Your wish has been saved for Mrs Abidemi Bamidele.
        </p>

        <div className="mt-8 rounded-2xl border border-line bg-background/70 p-6">
          <p className="font-display text-2xl italic text-berry">Dear Mrs Abidemi Bamidele,</p>
          <p className="mt-4 text-sm leading-8 text-foreground">&ldquo;{message.trim()}&rdquo;</p>
          <p className="mt-6 font-display text-xl italic text-foreground">With love, {name.trim()}</p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button
            onClick={() => {
              setName("");
              setMessage("");
              handlePhotoChange(null);
              window.location.reload();
            }}
          >
            Send another wish
          </Button>
          <Link
            href="/memories"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-surface/80 px-7 py-3 text-sm font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-berry/30 hover:text-berry focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            See memories
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-[2rem] border border-line bg-[#FFFBF8] p-6 shadow-[0_24px_70px_-35px_rgba(59,42,44,0.4)] sm:p-8"
    >
      <div className="pointer-events-none absolute -right-3 top-8 flex h-20 w-20 rotate-[14deg] items-center justify-center rounded-full border-2 border-gold/40 bg-gold-soft/30">
        <div className="text-center">
          <span className="block font-display text-2xl font-semibold leading-none text-berry">50</span>
          <span className="block text-[0.45rem] uppercase tracking-[0.18em] text-muted">years</span>
        </div>
      </div>

      <div className="mb-8 border-b border-line pb-6 pr-16">
        <p className="font-display text-3xl italic text-berry">Dear Mrs Abidemi Bamidele,</p>
        <p className="mt-3 text-sm leading-7 text-muted">
          Write your birthday note below. Your name will be included with your wish.
        </p>
      </div>

      <form
        className="space-y-6"
        action={formAction}
        noValidate
        onSubmit={(event) => {
          if (!validate()) event.preventDefault();
        }}
      >
        <Field label="Your wish" htmlFor="wish-message" hint="Required" error={errors.message}>
          <Textarea
            id="wish-message"
            name="message"
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              setLocalErrors((current) => ({ ...current, message: undefined }));
            }}
            placeholder="Happy 50th, Mrs Abidemi Bamidele! I hope this new chapter brings you..."
            rows={7}
            className="paper-lines bg-transparent"
          />
        </Field>

        <Field label="Your name" htmlFor="wish-name" hint="Required" error={errors.name}>
          <Input
            id="wish-name"
            name="name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setLocalErrors((current) => ({ ...current, name: undefined }));
            }}
            placeholder="Your name/nickname"
            autoComplete="name"
          />
        </Field>

        <div className="space-y-3">
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-muted">Add a photo</span>
            <span className="text-xs text-muted/80">Optional</span>
          </div>

          <input
            ref={fileInputRef}
            id="wish-photo"
            type="file"
            name="photo"
            accept="image/*"
            className="sr-only"
            onChange={(event) => handlePhotoChange(event.target.files?.[0] ?? null)}
          />

          {photoPreview ? (
            <div className="overflow-hidden rounded-2xl border border-line bg-background/70">
              <div className="relative aspect-[4/3]">
                <Image src={photoPreview} alt="Selected wish photo preview" fill unoptimized className="object-cover" />
              </div>
              <div className="flex items-center justify-between gap-4 px-4 py-3">
                <p className="truncate text-sm text-muted">{photoName}</p>
                <div className="flex items-center gap-4">
                  <label
                    htmlFor="wish-photo"
                    className="cursor-pointer text-sm text-muted transition-colors hover:text-berry"
                  >
                    Change
                  </label>
                  <button
                    type="button"
                    onClick={() => handlePhotoChange(null)}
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
              htmlFor="wish-photo"
              className="flex cursor-pointer items-center gap-4 rounded-2xl border border-dashed border-line bg-background/40 px-4 py-4 transition-colors hover:border-berry/30 hover:bg-background/80"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blush text-berry">
                <ImagePlus className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-foreground">Add a photo memory</span>
                <span className="mt-1 block text-xs leading-5 text-muted">A lovely extra, not required.</span>
              </span>
            </label>
          )}
          {errors.photo ? <p className="text-sm text-berry" role="status">{errors.photo}</p> : null}
        </div>

        {state.status === "error" && state.message ? (
          <p className="rounded-2xl border border-berry/20 bg-blush/40 px-4 py-3 text-sm text-berry" role="status">
            {state.message}
          </p>
        ) : null}

        <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-xs text-muted">
            <Camera className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            Your note goes to Mrs Abidemi Bamidele&apos;s birthday inbox.
          </p>
          <Button type="submit" disabled={pending}>
            {pending ? (
              <>
                <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending...
              </>
            ) : (
              <>
                Send wish
                <Send className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </>
            )}
          </Button>
        </div>
      </form>
    </motion.div>
  );
}
