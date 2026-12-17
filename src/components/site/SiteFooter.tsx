import Link from "next/link";
import { LockKeyhole } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="relative z-10 px-6 py-10 text-center sm:px-10 lg:px-16">
      <p className="font-display text-lg italic text-foreground/80">
        Made with love for Mrs Abidemi Bamidele&apos;s 50th.
      </p>
      <p className="mt-3 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-muted">
        DECEMBER 18, 2026
      </p>
      <Link
        href="/for-Mrs Abidemi Bamidele"
        className="mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-2 text-[0.68rem] font-medium tracking-[0.14em] text-muted transition-colors hover:border-berry/30 hover:text-berry"
      >
        <LockKeyhole className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
        For Mrs Abidemi Bamidele — open your wishes
      </Link>
    </footer>
  );
}
