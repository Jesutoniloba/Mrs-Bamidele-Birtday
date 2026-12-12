export default function CelebrationMarquee() {
  const items = [
    "Too cool to be 30",
    "Happy 30th Swanta",
    "Chapter 30",
    "December 15, 2026",
    "Thirty and golden",
    "Celebrate Swanta",
  ];

  const content = (
    <div className="flex shrink-0 items-center gap-6 pr-6">
      {items.map((item, index) => (
        <span key={`${item}-${index}`} className="flex items-center gap-6">
          <span className="font-display text-2xl italic tracking-tight text-berry/90 sm:text-3xl">
            {item}
          </span>
          <span className="text-gold" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className="relative overflow-hidden border-y border-line bg-[#F7ECE8] py-4"
      aria-label="Celebration ribbon"
    >
      <div className="marquee-track flex w-max">
        {content}
        <div aria-hidden="true" className="flex shrink-0">
          {content}
        </div>
      </div>
    </div>
  );
}
