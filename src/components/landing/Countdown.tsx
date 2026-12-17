"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  getBirthdayState,
  getCountdown,
  pad,
  type CountdownParts,
} from "@/lib/countdown";
import { cn } from "@/lib/utils";

const UNITS = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
] as const;

type UnitKey = (typeof UNITS)[number]["key"];

type CountdownProps = {
  className?: string;
};

export default function Countdown({ className }: CountdownProps) {
  const [time, setTime] = useState<CountdownParts | null>(null);

  useEffect(() => {
    const tick = () => setTime(getCountdown());
    tick();

    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const values: Record<UnitKey, string> = {
    days: time ? pad(time.days) : "--",
    hours: time ? pad(time.hours) : "--",
    minutes: time ? pad(time.minutes) : "--",
    seconds: time ? pad(time.seconds) : "--",
  };

  const label = time
    ? `${time.days} days, ${time.hours} hours, ${time.minutes} minutes and ${time.seconds} seconds until Mrs Abidemi Bamidele's 50th birthday`
    : "Countdown to Mrs Abidemi Bamidele's 50th birthday";

  const caption = (() => {
    if (time === null) return "Counting down";

    const birthdayState = getBirthdayState();
    if (birthdayState === "today") return "The day is here";
    if (birthdayState === "after") return "Celebrated with love";
    if (time.days > 0) {
      return `${time.days} ${time.days === 1 ? "sleep" : "sleeps"} to go`;
    }
    return "Almost midnight";
  })();

  return (
    <div className={cn("w-full", className)}>
      <div
        role="timer"
        aria-live="off"
        aria-label={label}
        className="grid grid-cols-4 gap-2 sm:gap-3"
      >
        {UNITS.map((unit) => (
          <div key={unit.key} className="flex flex-col items-center gap-2">
            <div className="relative flex h-20 w-full items-center justify-center overflow-hidden rounded-2xl border border-line bg-surface/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-sm sm:h-24">
              <span
                className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-line/70"
                aria-hidden="true"
              />
              <AnimatePresence initial={false} mode="popLayout">
                <motion.span
                  key={values[unit.key]}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="relative font-display text-3xl font-semibold leading-none tabular-nums text-foreground sm:text-4xl"
                >
                  {values[unit.key]}
                </motion.span>
              </AnimatePresence>
            </div>
            <span className="text-[0.6rem] font-medium uppercase tracking-[0.24em] text-muted sm:text-[0.65rem]">
              {unit.label}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-5 text-xs font-medium uppercase tracking-[0.3em] text-muted">
        {caption}
      </p>
    </div>
  );
}

