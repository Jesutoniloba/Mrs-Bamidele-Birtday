import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="relative z-20 flex w-full items-center justify-between px-6 py-6 sm:px-10 lg:px-16">
      <Link
        href="/"
        className="font-display text-2xl font-semibold tracking-tight text-foreground transition-colors hover:text-berry sm:text-3xl"
      >
        Mrs Abidemi Bamidele<span className="text-berry">.</span>
      </Link>

      <div className="flex items-center gap-5 sm:gap-7">
        <nav aria-label="Primary" className="flex items-center gap-5 sm:gap-7">
          <Link
            href="/memories"
            className="text-[0.7rem] font-medium uppercase tracking-[0.24em] text-muted transition-colors hover:text-berry sm:text-xs"
          >
            Memories
          </Link>
          <Link
            href="/wishes"
            className="text-[0.7rem] font-medium uppercase tracking-[0.24em] text-muted transition-colors hover:text-berry sm:text-xs"
          >
            Send a wish
          </Link>
        </nav>
        <span className="hidden h-3 w-px bg-line sm:block" aria-hidden="true" />
        <p className="hidden text-xs font-medium uppercase tracking-[0.24em] text-muted sm:block">
          50th &middot; DEC 18, 2026
        </p>
      </div>
    </header>
  );
}
