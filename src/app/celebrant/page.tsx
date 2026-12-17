import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import PasswordGate from "@/components/celebrant/PasswordGate";
import WishInbox from "@/components/celebrant/WishInbox";
import type { WishWithPhotoUrl } from "@/components/celebrant/WishCard";
import { isCelebrantCookieValid, getCelebrantCookieName } from "@/lib/celebrant-gate";
import { createAdminClient } from "@/lib/supabase/admin";

export const metadata: Metadata = {
  title: "Mrs Abidemi Bamidele's Wishes | Mrs Abidemi Bamidele's 50th Birthday Celebration",
  description: "A private inbox of birthday wishes for Mrs Abidemi Bamidele.",
  robots: {
    index: false,
    follow: false,
  },
};

async function getWishes(): Promise<{ wishes: WishWithPhotoUrl[]; error?: string }> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("wishes")
      .select("id, sender_name, message, is_anonymous, photo_path, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      return { wishes: [], error: "Could not load wishes right now." };
    }

    const wishes = await Promise.all(
      (data ?? []).map(async (wish) => {
        let photoUrl: string | null = null;
        if (wish.photo_path) {
          const { data: signed } = await supabase.storage
            .from("wish-photos")
            .createSignedUrl(wish.photo_path, 60 * 60);
          photoUrl = signed?.signedUrl ?? null;
        }
        return { ...wish, photoUrl };
      }),
    );

    return { wishes };
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (message.includes("SUPABASE_SERVICE_ROLE_KEY")) {
      return {
        wishes: [],
        error: "Add SUPABASE_SERVICE_ROLE_KEY to .env.local to load wishes.",
      };
    }
    return { wishes: [], error: "Could not load wishes right now." };
  }
}

async function CelebrantContent() {
  const cookieStore = await cookies();
  const unlocked = isCelebrantCookieValid(cookieStore.get(getCelebrantCookieName())?.value);

  if (!unlocked) {
    return (
      <div className="pt-6 sm:pt-10">
        <PasswordGate />
      </div>
    );
  }

  const { wishes, error } = await getWishes();
  if (error) {
    return (
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-line bg-surface/80 p-8 text-center">
        <p className="font-display text-3xl italic text-foreground">Couldn&apos;t load wishes</p>
        <p className="mt-3 text-sm leading-7 text-muted">{error}</p>
      </div>
    );
  }

  return <WishInbox wishes={wishes} />;
}

function InboxLoading() {
  return (
    <div className="mx-auto max-w-2xl rounded-[2rem] border border-line bg-surface/70 p-10 text-center">
      <p className="font-display text-3xl italic text-foreground">Opening the inbox...</p>
      <p className="mt-3 text-sm leading-7 text-muted">Just a moment.</p>
    </div>
  );
}

export default function CelebrantPage() {
  return (
    <main className="relative flex-1 overflow-hidden px-6 pb-24 pt-10 sm:px-10 sm:pt-14 lg:px-16">
      <div
        className="ambient-float pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-[#F2D8D8] opacity-70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="ambient-drift pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#F1DFC8] opacity-80 blur-3xl"
        aria-hidden="true"
      />

      <section className="relative z-10 mx-auto w-full max-w-6xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-muted transition-colors hover:text-berry"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
          Back home
        </Link>

        <div className="mt-10">
          <Suspense fallback={<InboxLoading />}>
            <CelebrantContent />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
