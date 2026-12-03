import { useState } from 'react';
import confetti from 'canvas-confetti';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import { LOVE_DATA } from '../../data/loveData';

interface FloatingHeart {
  id: number;
  x: number; // percentage 14..84
  y: number; // percentage 14..78
  word: string;
  size: 'sm' | 'md' | 'lg';
}

const INITIAL_HEARTS: FloatingHeart[] = [
  { id: 1, x: 22, y: 24, word: 'My Gudia', size: 'lg' },
  { id: 2, x: 74, y: 20, word: 'My Babu', size: 'md' },
  { id: 3, x: 48, y: 46, word: 'My Sukoon', size: 'lg' },
  { id: 4, x: 24, y: 70, word: 'Ziddi Cutie', size: 'md' },
  { id: 5, x: 76, y: 66, word: 'Always Safe', size: 'lg' },
];

const DODGE_POSITIONS = [
  { x: 0, y: 0 },
  { x: 44, y: -14 },
  { x: -44, y: 12 },
  { x: 36, y: 16 },
  { x: -36, y: -16 },
  { x: 22, y: -20 },
];

type GameStage = 'game' | 'confession' | 'dua';

export function FinaleChapter() {
  const [stage, setStage] = useState<GameStage>('game');
  const [caughtIds, setCaughtIds] = useState<number[]>([]);
  const [lastPoppedWord, setLastPoppedWord] = useState<string>('');
  const [noTries, setNoTries] = useState(0);

  const fireBurst = (big = false) => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const colors = ['#862B3B', '#E5C48D', '#F5D39E', '#D97B8D', '#FAF6F0'];
    confetti({
      particleCount: big ? 70 : 18,
      spread: big ? 74 : 45,
      origin: { y: 0.6 },
      colors,
      disableForReducedMotion: true,
    });

    if (big) {
      window.setTimeout(() => {
        confetti({
          particleCount: 40,
          angle: 60,
          spread: 55,
          origin: { x: 0.1, y: 0.68 },
          colors,
          disableForReducedMotion: true,
        });
        confetti({
          particleCount: 40,
          angle: 120,
          spread: 55,
          origin: { x: 0.9, y: 0.68 },
          colors,
          disableForReducedMotion: true,
        });
      }, 240);
    }
  };

  const handleCatchHeart = (heart: FloatingHeart) => {
    if (caughtIds.includes(heart.id)) return;
    const nextCaught = [...caughtIds, heart.id];
    setCaughtIds(nextCaught);
    setLastPoppedWord(heart.word);

    if (nextCaught.length >= INITIAL_HEARTS.length) {
      fireBurst(true);
      window.setTimeout(() => {
        setStage('confession');
      }, 420);
    } else {
      fireBurst(false);
    }
  };

  const handleDodge = () => {
    setNoTries((n) => n + 1);
  };

  const handleYes = () => {
    setStage('dua');
    fireBurst(true);
  };

  const handleReplayGame = () => {
    setCaughtIds([]);
    setLastPoppedWord('');
    setNoTries(0);
    setStage('game');
  };

  const progress = Math.round((caughtIds.length / INITIAL_HEARTS.length) * 100);
  const offset = DODGE_POSITIONS[noTries % DODGE_POSITIONS.length];
  const noText =
    LOVE_DATA.finale.noLabels[
      Math.min(noTries, LOVE_DATA.finale.noLabels.length - 1)
    ];

  return (
    <div className="chapter-enter relative flex h-full w-full flex-col items-center justify-center px-5 py-3">
      {/* STAGE 1: Interactive "Catch Sweetu's Love" Mini-Game */}
      {stage === 'game' && (
        <div className="flex h-full w-full max-w-[360px] flex-col justify-between py-1">
          <div className="text-center">
            <p className="font-mono text-[11px] text-[#D9B075]">
              Final Chapter · Mini love game
            </p>
            <h2 className="mt-1 font-serif text-[28px] font-medium leading-tight text-[#FBF6EE]">
              Catch all 5 hearts, Gudia
            </h2>
            <p className="mt-1 text-xs text-[#C9B3A9]">
              Tap every glowing heart to unlock Sweetu’s secret message
            </p>
          </div>

          {/* Love Meter Progress Bar */}
          <div className="velvet-card rounded-2xl px-4 py-3">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-medium text-[#F5D39E]">Love meter</span>
              <span className="font-mono text-[#E3D3CB] tabular-nums">
                {progress}%
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#160E10]">
              <div
                style={{ width: `${progress}%` }}
                className="h-full rounded-full bg-gradient-to-r from-[#862B3B] via-[#C45C70] to-[#E5C48D] transition-all duration-300"
              />
            </div>
          </div>

          {/* Interactive Candlelit Heart Playfield */}
          <div className="velvet-card relative my-2 min-h-[250px] flex-1 overflow-hidden rounded-[26px]">
            {/* Subtle background rings */}
            <div
              className="pointer-events-none absolute top-1/2 left-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D9B075]/12"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D9B075]/8"
              aria-hidden="true"
            />

            {INITIAL_HEARTS.map((heart) => {
              const isCaught = caughtIds.includes(heart.id);
              const sizeClasses =
                heart.size === 'lg'
                  ? 'h-16 w-16'
                  : heart.size === 'md'
                    ? 'h-14 w-14'
                    : 'h-12 w-12';
              return (
                <button
                  key={heart.id}
                  type="button"
                  disabled={isCaught}
                  onClick={() => handleCatchHeart(heart)}
                  style={{
                    left: `${heart.x}%`,
                    top: `${heart.y}%`,
                  }}
                  aria-label={`Catch heart: ${heart.word}`}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-all duration-300 ${
                    isCaught
                      ? 'scale-125 opacity-0 pointer-events-none'
                      : 'scale-100 opacity-100 hover:scale-110 active:scale-90'
                  }`}
                >
                  <span
                    className={`wax-seal flex ${sizeClasses} items-center justify-center rounded-full border border-[#F5D39E]/45`}
                  >
                    <Heart
                      className="h-6 w-6 fill-[#FAF6F0] text-[#FAF6F0]"
                      strokeWidth={1.5}
                    />
                  </span>
                  <span className="mt-1 rounded-full bg-[#160E10]/80 px-2.5 py-0.5 font-mono text-[10px] text-[#F5D39E] border border-[#D9B075]/25">
                    {heart.word}
                  </span>
                </button>
              );
            })}

            {/* Floating feedback toast inside playfield */}
            <div className="pointer-events-none absolute inset-x-0 bottom-3 text-center">
              <span className="font-serif text-base text-[#F5D39E]">
                {lastPoppedWord
                  ? `Caught “${lastPoppedWord}” · ${INITIAL_HEARTS.length - caughtIds.length} left`
                  : 'Tap any heart to begin'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: Big "I Love You So Much, Hafsa" Reveal + Playful Question */}
      {stage === 'confession' && (
        <div className="parchment-sheet note-pop w-full max-w-[360px] rounded-[26px] p-6 text-center">
          <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-[#F5E9EB] px-3.5 py-1 text-[11px] font-medium text-[#7A2E3B]">
            <Sparkles className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>100% Love Unlocked</span>
          </div>

          <h2 className="mt-4 font-serif text-[34px] font-medium leading-tight text-[#2B1D19]">
            I love you so much, Hafsa
          </h2>
          <p className="mt-1 font-serif text-lg text-[#7A2E3B]">
            my Gudia · my Babu
          </p>

          <p className="mt-3 text-[13px] leading-relaxed text-[#624C45]">
            You never have to overthink, change yourself, or worry about being
            left behind. You are my favorite person, my sukoon, and I love you
            more than words can ever say.
          </p>

          <p className="mt-4 font-serif text-xl font-medium text-[#2B1D19]">
            Do you love your Sweetu too?
          </p>

          <div className="mt-4 flex flex-col items-center gap-2.5">
            <button
              type="button"
              onClick={handleYes}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#7A2E3B] px-6 py-3.5 text-sm font-medium text-[#FAF6F0] shadow-md transition-colors hover:bg-[#63232E] active:scale-[0.98]"
            >
              <Heart className="h-4 w-4 fill-[#FAF6F0]" strokeWidth={1.5} />
              <span>Yes, I love you too</span>
            </button>

            <button
              type="button"
              onMouseEnter={handleDodge}
              onClick={handleDodge}
              style={{
                transform: `translate(${offset.x}px, ${offset.y}px)`,
              }}
              className="rounded-xl border border-[#2B1D19]/15 bg-[#FAF6F0] px-5 py-2 text-xs text-[#624C45] transition-transform duration-200"
            >
              {noText}
            </button>
          </div>

          {noTries > 0 && (
            <p className="mt-3 text-[11px] text-[#7A2E3B]">
              Nice try, ziddi — your gol matol rasmalai knows you love him.
            </p>
          )}
        </div>
      )}

      {/* STAGE 3: Final Dua & Answering Urdu Couplet */}
      {stage === 'dua' && (
        <div className="parchment-sheet note-pop w-full max-w-[360px] rounded-[26px] p-6 text-center">
          <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-[#F5E9EB] px-3.5 py-1 text-[11px] font-medium text-[#7A2E3B]">
            <Heart className="h-3.5 w-3.5 fill-[#7A2E3B]" strokeWidth={1.5} />
            <span>I love you · Always in my duas</span>
          </div>

          <h2 className="mt-3 font-serif text-[28px] font-medium leading-tight text-[#2B1D19]">
            {LOVE_DATA.finale.promiseHeading}
          </h2>

          <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#624C45]">
            {LOVE_DATA.finale.promiseParagraphs[1]}
          </p>

          <blockquote className="mt-4 rounded-xl border border-[#A87F43]/30 bg-[#F3ECE1] px-4 py-3.5">
            <p className="font-serif text-[18px] font-medium leading-snug text-[#2B1D19]">
              {LOVE_DATA.finale.urduCouplet[0]}
            </p>
            <p className="mt-0.5 font-serif text-[18px] font-medium leading-snug text-[#7A2E3B]">
              {LOVE_DATA.finale.urduCouplet[1]}
            </p>
          </blockquote>

          <div className="mt-5 flex items-center justify-between border-t border-[#2B1D19]/10 pt-4">
            <div className="flex items-center gap-2.5">
              <span
                className="wax-seal flex h-9 w-9 items-center justify-center rounded-full font-serif text-base text-[#FAF6F0]"
                aria-hidden="true"
              >
                H
              </span>
              <div className="text-left">
                <p className="font-serif text-lg leading-none text-[#2B1D19]">
                  {LOVE_DATA.finale.signature}
                </p>
                <p className="mt-0.5 font-mono text-[9.5px] text-[#8C756C]">
                  For Hafsa · My Gudia
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReplayGame}
              className="inline-flex items-center gap-1 rounded-lg border border-[#2B1D19]/12 bg-[#FAF6F0] px-3 py-1.5 text-[11px] text-[#624C45] transition-colors hover:text-[#2B1D19]"
            >
              <RotateCcw className="h-3 w-3" strokeWidth={1.6} />
              <span>Play again</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
