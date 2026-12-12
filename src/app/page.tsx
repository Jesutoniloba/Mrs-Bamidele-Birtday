import CelebrationMarquee from "@/components/landing/CelebrationMarquee";
import Hero from "@/components/landing/Hero";
import MemoriesTeaser from "@/components/landing/MemoriesTeaser";
import WishTeaser from "@/components/landing/WishTeaser";

export default function Home() {
  return (
    <main className="relative flex flex-1 flex-col overflow-hidden">
      <Hero photoSrc="/images/swanta.jpg" />
      <CelebrationMarquee />
      <WishTeaser />
      <MemoriesTeaser />
    </main>
  );
}
