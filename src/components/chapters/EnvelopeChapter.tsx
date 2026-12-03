import { useState } from 'react';
import { Heart } from 'lucide-react';
import { LOVE_DATA } from '../../data/loveData';

interface EnvelopeChapterProps {
  onOpen: () => void;
  onStartMusic: () => void;
}

export function EnvelopeChapter({ onOpen, onStartMusic }: EnvelopeChapterProps) {
  const [breaking, setBreaking] = useState(false);

  const triggerOpen = (withMusic: boolean) => {
    if (breaking) return;
    if (withMusic) {
      // Trigger playback synchronously inside the user tap so iOS/Android allow audio immediately
      onStartMusic();
    }
    setBreaking(true);
    window.setTimeout(() => {
      onOpen();
    }, 480);
  };

  return (
    <div className="chapter-enter flex h-full w-full flex-col items-center justify-center px-5 py-6">
      <p className="mb-5 font-mono text-[11px] tracking-wide text-[#D9B075]/90">
        {LOVE_DATA.envelope.fromLabel}
      </p>

      {/* Tactile Luxury Stationery Envelope */}
      <div
        className={`parchment-sheet relative w-full max-w-[360px] overflow-hidden rounded-[26px] transition-[transform,opacity] duration-500 ease-out ${
          breaking ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        {/* Top envelope flap */}
        <div
          className={`relative h-28 w-full border-b border-[#2B1D19]/10 bg-[#EFE4D6] transition-transform duration-500 ${
            breaking ? '-translate-y-4' : ''
          }`}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 360 112"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <path
              d="M0 0 L180 102 L360 0"
              fill="#FAF3E8"
              stroke="rgba(43,29,25,0.12)"
              strokeWidth="1.5"
            />
            <path
              d="M14 0 L180 92 L346 0"
              fill="none"
              stroke="rgba(168,127,67,0.45)"
              strokeWidth="1"
            />
          </svg>
        </div>

        {/* Interactive Embossed Crimson Wax Seal */}
        <div className="relative -mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => triggerOpen(true)}
            aria-label="Break the wax seal to open Hafsa's letter"
            className="wax-seal flex h-20 w-20 items-center justify-center rounded-full text-[#FAF6F0] transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#FAF6F0]/30 font-serif text-3xl font-medium">
              {LOVE_DATA.envelope.sealLetter}
            </span>
          </button>
        </div>

        {/* Envelope front text */}
        <div className="px-6 pt-5 pb-7 text-center">
          <h1 className="font-serif text-[30px] font-medium leading-tight tracking-tight text-[#2B1D19]">
            For Hafsa
          </h1>
          <p className="mt-1 font-serif text-lg text-[#7A2E3B]">
            my Gudia · my Babu
          </p>

          <p className="mx-auto mt-4 max-w-[280px] text-[13px] leading-relaxed text-[#624C45]">
            A tiny pocket keepsake made only for you. Whenever your mind starts
            overthinking, open this.
          </p>

          <div className="mt-6 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => triggerOpen(true)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#7A2E3B] px-5 py-3 text-sm font-medium text-[#FAF6F0] transition-colors hover:bg-[#63232E] active:scale-[0.99]"
            >
              <Heart className="h-4 w-4 fill-[#FAF6F0]" strokeWidth={1.5} />
              <span>Open with a kiss</span>
            </button>

            <button
              type="button"
              onClick={() => triggerOpen(false)}
              className="w-full rounded-xl py-2 text-xs text-[#624C45] transition-colors hover:text-[#2B1D19]"
            >
              Open quietly
            </button>
          </div>
        </div>
      </div>

      <p className="mt-5 font-mono text-[11px] text-[#C9B3A9]/70">
        August 24, 2026 · Kept for you
      </p>
    </div>
  );
}
