import { useState } from 'react';
import confetti from 'canvas-confetti';
import { Gift, Sparkles, X } from 'lucide-react';

interface BoxTreat {
  id: string;
  shortName: string;
  fullTitle: string;
  tagline: string;
  note: string;
  image: string;
}

const TREATS: BoxTreat[] = [
  {
    id: 'silk',
    shortName: 'Dairy Milk Silk',
    fullTitle: 'Dairy Milk Silk',
    tagline: 'Pure velvet sweetness',
    note: 'Smooth, sweet, and zero drama — just how I want every single day of yours to feel, Gudia.',
    image: '/treats/silk.jpg',
  },
  {
    id: 'oreo',
    shortName: 'Bubbly & Oreo',
    fullTitle: 'Silk Bubbly & Oreo',
    tagline: 'Her exact favorites',
    note: 'Two of your absolute favorites. Whenever a tiny thing hurts your heart, your Sweetu owes you both — no questions asked.',
    image: '/treats/oreo.jpg',
  },
  {
    id: 'ferrero',
    shortName: 'Ferrero Rocher',
    fullTitle: 'Ferrero Rocher',
    tagline: 'Wrapped in gold',
    note: 'Wrapped in gold, rare, and worth treasuring forever — basically you, Babu.',
    image: '/treats/ferrero.jpg',
  },
  {
    id: 'chai',
    shortName: 'Warm Chai',
    fullTitle: 'Two Cups of Masala Chai',
    tagline: 'Slow talks & mountain mist',
    note: 'Quiet evening air, steaming tea, and unhurried talks until every overthinking thought melts away.',
    image: '/treats/chai.jpg',
  },
  {
    id: 'cats',
    shortName: 'Cats & Sunrise',
    fullTitle: 'Cats & Mountain Sunrises',
    tagline: 'Soft paws, peaceful mornings',
    note: 'We are stopping to say hi to every single cat we ever meet, and chasing peaceful golden mountain mornings together.',
    image: '/treats/cats.jpg',
  },
  {
    id: 'horror',
    shortName: 'Horror & Spicy',
    fullTitle: 'Horror Movies & Spicy Night',
    tagline: 'Brave heart, extra mirchi',
    note: 'You pick the scariest movie and the spiciest plate — your gol matol rasmalai is right beside you.',
    image: '/treats/horror.jpg',
  },
];

export function ChocolateBoxChapter() {
  const [unwrapped, setUnwrapped] = useState<string[]>([]);
  const [inspectingId, setInspectingId] = useState<string | null>(null);

  const handleTapTreat = (id: string) => {
    const isFirstUnwrap = !unwrapped.includes(id);
    if (isFirstUnwrap) {
      setUnwrapped((prev) => [...prev, id]);

      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduced) {
        confetti({
          particleCount: 24,
          spread: 52,
          origin: { y: 0.55 },
          colors: ['#E5C48D', '#F5D39E', '#862B3B'],
          disableForReducedMotion: true,
        });
      }
    }
    setInspectingId(id);
  };

  const inspectingTreat = TREATS.find((t) => t.id === inspectingId) ?? null;

  return (
    <div className="chapter-enter relative flex h-full w-full flex-col justify-between px-5 py-3">
      <div className="text-center">
        <p className="font-mono text-[11px] text-[#D9B075]">
          Chapter III · Tap each box to unwrap
        </p>
        <h2 className="mt-1 font-serif text-[28px] font-medium leading-tight text-[#FBF6EE]">
          Gudia’s chocolate & comfort box
        </h2>
      </div>

      {/* Luxury Velvet-Lined 2x3 Chocolate & Comfort Box */}
      <div className="velvet-card mx-auto my-2 w-full max-w-[360px] rounded-[24px] p-3.5">
        <div className="grid grid-cols-3 gap-2.5">
          {TREATS.map((treat) => {
            const isOpen = unwrapped.includes(treat.id);
            return (
              <button
                key={treat.id}
                type="button"
                onClick={() => handleTapTreat(treat.id)}
                className={`group relative flex h-[108px] flex-col items-center justify-center overflow-hidden rounded-2xl text-center transition-all duration-200 active:scale-95 ${
                  isOpen
                    ? 'border border-[#E5C48D]/55 bg-[#221418] shadow-md'
                    : 'border border-[#D9B075]/22 bg-[#1A1013] hover:border-[#D9B075]/50'
                }`}
              >
                {!isOpen ? (
                  <div className="flex flex-col items-center p-2">
                    <span className="gold-foil flex h-10 w-10 items-center justify-center rounded-full text-[#2B1D19] transition-transform duration-200 group-hover:scale-105">
                      <Gift className="h-4 w-4" strokeWidth={1.7} />
                    </span>
                    <span className="mt-2 text-[10px] font-medium text-[#D9B075]">
                      Tap to unwrap
                    </span>
                  </div>
                ) : (
                  <>
                    <img
                      src={treat.image}
                      alt={treat.fullTitle}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#160E10]/90 via-[#160E10]/25 to-transparent" />
                    <span className="relative z-10 mt-auto w-full px-1.5 pb-2 text-[10.5px] font-medium leading-tight text-[#FBF6EE]">
                      {treat.shortName}
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>

        <p className="mt-3 text-center font-mono text-[10px] text-[#C9B3A9]/85">
          {unwrapped.length === 0
            ? 'Tap any golden gift to reveal a surprise'
            : `${unwrapped.length} of ${TREATS.length} unwrapped · Tap any card to view again`}
        </p>
      </div>

      {/* Bottom gentle prompt when nothing is expanded */}
      <div className="velvet-card mx-auto w-full max-w-[360px] rounded-2xl px-4 py-3 text-center">
        <p className="text-xs leading-relaxed text-[#E3D3CB]">
          Every single thing you love —{' '}
          <span className="text-[#F5D39E]">
            Dairy Milk Silk, Bubbly, Oreo, Ferrero Rocher, chai, cats & horror nights
          </span>{' '}
          — saved inside one box for you.
        </p>
      </div>

      {/* Full-Visual Luxury Reveal Overlay when a treat is tapped */}
      {inspectingTreat && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={inspectingTreat.fullTitle}
          onClick={() => setInspectingId(null)}
          className="absolute inset-0 z-30 flex items-center justify-center bg-[#160E10]/85 px-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="parchment-sheet note-pop relative w-full max-w-[348px] overflow-hidden rounded-[26px]"
          >
            {/* Full-bleed luxury painted visual */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1A1013]">
              <img
                src={inspectingTreat.image}
                alt={inspectingTreat.fullTitle}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160E10]/70 via-transparent to-[#160E10]/20" />

              <button
                type="button"
                onClick={() => setInspectingId(null)}
                aria-label="Close treat preview"
                className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#160E10]/70 text-[#FBF6EE] backdrop-blur-sm transition-colors hover:bg-[#160E10]"
              >
                <X className="h-4 w-4" strokeWidth={1.8} />
              </button>

              <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full border border-[#E5C48D]/40 bg-[#160E10]/70 px-3 py-1 font-mono text-[10px] text-[#F5D39E] backdrop-blur-sm">
                <Sparkles className="h-3 w-3" strokeWidth={1.6} />
                {inspectingTreat.tagline}
              </span>
            </div>

            {/* Sweetu's tasting note */}
            <div className="p-5 text-center">
              <h3 className="font-serif text-2xl font-medium text-[#2B1D19]">
                {inspectingTreat.fullTitle}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#624C45]">
                {inspectingTreat.note}
              </p>

              <button
                type="button"
                onClick={() => setInspectingId(null)}
                className="mt-4 w-full rounded-xl bg-[#7A2E3B] py-2.5 text-xs font-medium text-[#FAF6F0] transition-colors hover:bg-[#63232E]"
              >
                Back to gift box
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
