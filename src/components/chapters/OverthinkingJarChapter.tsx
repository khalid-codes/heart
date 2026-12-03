import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { LOVE_DATA } from '../../data/loveData';

export function OverthinkingJarChapter() {
  const notes = LOVE_DATA.reassuranceNotes;
  const [noteIdx, setNoteIdx] = useState(0);
  const [pullCount, setPullCount] = useState(0);

  const current = notes[noteIdx];

  const handlePullNote = () => {
    setNoteIdx((prev) => (prev + 1) % notes.length);
    setPullCount((c) => c + 1);
  };

  return (
    <div className="chapter-enter flex h-full w-full flex-col justify-between px-5 py-3">
      <div className="text-center">
        <p className="font-mono text-[11px] text-[#D9B075]">
          Chapter IV · Emergency reassurance
        </p>
        <h2 className="mt-1 font-serif text-[28px] font-medium leading-tight text-[#FBF6EE]">
          Whenever you overthink
        </h2>
      </div>

      {/* Interactive Glowing Keepsake Glass Jar */}
      <div className="flex flex-col items-center">
        <button
          type="button"
          onClick={handlePullNote}
          aria-label="Tap the jar to pull a reassurance note from Sweetu"
          className="group relative flex flex-col items-center transition-transform duration-200 hover:scale-[1.03] active:scale-95"
        >
          <svg
            viewBox="0 0 180 170"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-[146px] w-[156px]"
          >
            <defs>
              <radialGradient id="jarGlow" cx="50%" cy="62%" r="48%">
                <stop offset="0%" stopColor="#F5D39E" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#F5D39E" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Warm inner candlelight glow */}
            <circle cx="90" cy="105" r="70" fill="url(#jarGlow)" />

            {/* Cork lid */}
            <rect
              x="64"
              y="14"
              width="52"
              height="18"
              rx="5"
              fill="#B98752"
              stroke="#E5C48D"
              strokeWidth="1.2"
            />
            {/* Glass rim */}
            <rect
              x="56"
              y="28"
              width="68"
              height="10"
              rx="4"
              fill="#2B191E"
              stroke="#D9B075"
              strokeOpacity="0.65"
              strokeWidth="1.3"
            />
            {/* Crimson ribbon around jar neck */}
            <rect x="60" y="37" width="60" height="7" rx="3" fill="#862B3B" />

            {/* Glass body */}
            <path
              d="M58 44 H122 C136 52, 142 66, 142 84 V134 C142 148, 130 156, 114 156 H66 C50 156, 38 148, 38 134 V84 C38 66, 44 52, 58 44 Z"
              fill="rgba(255, 248, 238, 0.08)"
              stroke="#E5C48D"
              strokeOpacity="0.6"
              strokeWidth="1.6"
            />

            {/* Folded paper slips inside the jar */}
            <rect
              x="54"
              y="112"
              width="34"
              height="16"
              rx="4"
              transform="rotate(-14 54 112)"
              fill="#FAF2E6"
              stroke="#C49654"
              strokeWidth="0.9"
            />
            <rect
              x="86"
              y="118"
              width="36"
              height="16"
              rx="4"
              transform="rotate(12 86 118)"
              fill="#F5DDE0"
              stroke="#862B3B"
              strokeWidth="0.9"
            />
            <rect
              x="68"
              y="92"
              width="36"
              height="15"
              rx="4"
              transform="rotate(6 68 92)"
              fill="#FFFDF8"
              stroke="#C49654"
              strokeWidth="0.9"
            />
            <rect
              x="58"
              y="130"
              width="42"
              height="15"
              rx="4"
              transform="rotate(3 58 130)"
              fill="#F3E5D0"
              stroke="#C49654"
              strokeWidth="0.9"
            />

            {/* Soft glass highlight */}
            <path
              d="M52 72 V128"
              stroke="#FFFDF8"
              strokeOpacity="0.35"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>

          <span className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-[#D9B075]/35 bg-[#2A181D] px-3.5 py-1 text-[11px] font-medium text-[#F5D39E]">
            <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Tap jar to pull a note ({noteIdx + 1}/{notes.length})</span>
          </span>
        </button>
      </div>

      {/* Pulled glowing stationery slip */}
      <article
        key={`${current.id}-${pullCount}`}
        className="parchment-sheet note-pop mx-auto w-full max-w-[360px] rounded-2xl p-5"
        aria-live="polite"
      >
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-medium text-[#7A2E3B]">{current.tag}</span>
          <span className="font-mono text-[#8C756C]">
            {String(noteIdx + 1).padStart(2, '0')} / {String(notes.length).padStart(2, '0')}
          </span>
        </div>

        <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-[#2B1D19]">
          {current.heading}
        </h3>

        <p className="mt-2 text-[13px] leading-relaxed text-[#624C45]">
          {current.body}
        </p>

        <p className="mt-3 text-right font-serif text-base text-[#7A2E3B]">
          — {current.signoff}
        </p>
      </article>
    </div>
  );
}
