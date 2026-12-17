"use client";

import { useActionState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LoaderCircle, LockKeyhole, Sparkles } from "lucide-react";
import { unlockCelebrantInbox, type GateActionState } from "@/app/actions/celebrant";
import Button from "@/components/ui/button";
import Field from "@/components/ui/field";
import Input from "@/components/ui/input";

const initialState: GateActionState = { status: "idle" };

export default function PasswordGate() {
  const reduceMotion = useReducedMotion();
  const [state, formAction, pending] = useActionState(unlockCelebrantInbox, initialState);

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-lg rounded-[2rem] border border-line bg-surface/85 p-8 shadow-[0_24px_70px_-35px_rgba(59,42,44,0.4)] backdrop-blur-sm sm:p-10"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blush text-berry">
        <LockKeyhole className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
      </div>
      <p className="mt-6 inline-flex items-center gap-3 text-[0.65rem] font-medium uppercase tracking-[0.32em] text-berry">
        <span className="h-px w-8 bg-gold" aria-hidden="true" />
        Just for Mrs Abidemi Bamidele
      </p>
      <h1 className="mt-4 font-display text-4xl font-semibold leading-[1] tracking-tight text-foreground sm:text-5xl">
        Your birthday wishes
        <span className="block italic text-berry">are waiting.</span>
      </h1>
      <p className="mt-5 text-base leading-8 text-muted">
        This little inbox is for you. Enter the birthday password to open your
        messages.
      </p>

      <form className="mt-8 space-y-5" action={formAction}>
        <Field label="Password" htmlFor="celebrant-password" error={state.status === "error" ? state.message : undefined}>
          <Input
            id="celebrant-password"
            name="password"
            type="password"
            placeholder="Enter password"
            autoComplete="current-password"
            required
          />
        </Field>
        <Button type="submit" className="w-full sm:w-auto" disabled={pending}>
          {pending ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
              Opening...
            </>
          ) : (
            "Open my wishes"
          )}
        </Button>
      </form>

      <p className="mt-6 flex items-center gap-2 text-xs text-muted">
        <Sparkles className="h-3.5 w-3.5 text-gold" strokeWidth={1.6} aria-hidden="true" />
        Private inbox for Mrs Abidemi Bamidele.
      </p>
    </motion.div>
  );
}
