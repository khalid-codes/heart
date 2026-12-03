import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { ChevronLeft, ChevronRight, Music, Pause } from 'lucide-react';
import { LOVE_DATA } from './data/loveData';
import { createMusicBox } from './utils/musicBox';
import { EnvelopeChapter } from './components/chapters/EnvelopeChapter';
import { SunriseCounterChapter } from './components/chapters/SunriseCounterChapter';
import { ChatDeckChapter } from './components/chapters/ChatDeckChapter';
import { ChocolateBoxChapter } from './components/chapters/ChocolateBoxChapter';
import { OverthinkingJarChapter } from './components/chapters/OverthinkingJarChapter';
import { FinaleChapter } from './components/chapters/FinaleChapter';
import { AmbientCanvas } from './components/AmbientCanvas';

const CHAPTERS = [
  { id: 'envelope', label: 'Envelope' },
  { id: 'sunrise', label: 'Since August' },
  { id: 'chats', label: 'Saved Chats' },
  { id: 'chocolates', label: 'Gift Box' },
  { id: 'jar', label: 'Comfort Jar' },
  { id: 'finale', label: 'Promise' },
] as const;

export default function App() {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const musicRef = useRef<ReturnType<typeof createMusicBox> | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    musicRef.current = createMusicBox({
      youtubeVideoIds: LOVE_DATA.youtubeVideoIds,
      customAudioUrl: LOVE_DATA.customAudioUrl || undefined,
    });
    return () => {
      musicRef.current?.stop();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (step === 0) return;
      if (e.key === 'ArrowRight') {
        setStep((s) => Math.min(CHAPTERS.length - 1, s + 1));
      } else if (e.key === 'ArrowLeft') {
        setStep((s) => Math.max(0, s - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [step]);

  const handleStartMusic = () => {
    if (musicRef.current && !isPlaying) {
      void musicRef.current.start();
      setIsPlaying(true);
    }
  };

  const handleOpenEnvelope = () => {
    setStep(1);
  };

  const handleToggleMusic = async () => {
    if (!musicRef.current) return;
    if (isPlaying) {
      musicRef.current.stop();
      setIsPlaying(false);
    } else {
      try {
        await musicRef.current.start();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || step === 0) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;

    if (Math.abs(delta) < 52) return;
    if (delta > 0 && step < CHAPTERS.length - 1) {
      setStep((s) => s + 1);
    } else if (delta < 0 && step > 0) {
      setStep((s) => s - 1);
    }
  };

  const goPrev = () => setStep((s) => Math.max(0, s - 1));
  const goNext = () => setStep((s) => Math.min(CHAPTERS.length - 1, s + 1));

  return (
    <div className="velvet-stage flex h-[100dvh] w-full items-center justify-center overflow-hidden sm:p-4">
      {/* Pocket Keepsake Frame: full-bleed on phones, jewel-box phone ratio on desktop */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="velvet-stage relative flex h-full w-full max-w-[430px] flex-col overflow-hidden sm:h-[min(840px,94dvh)] sm:rounded-[34px] sm:border sm:border-[#D9B075]/25 sm:shadow-[0_30px_90px_-20px_rgba(0,0,0,0.85)]"
      >
        {/* Subtle floating golden fireflies & rose petals */}
        <AmbientCanvas intensify={step === CHAPTERS.length - 1} />

        {/* Top Story Progress Bar + Quiet Header */}
        <header className="relative z-10 shrink-0 px-4 pt-4 pb-2">
          {/* Instagram-Story-style thin gold progress bars */}
          <div className="flex gap-1.5" role="tablist" aria-label="Story chapters">
            {CHAPTERS.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                role="tab"
                aria-selected={idx === step}
                aria-label={`Go to ${ch.label}`}
                onClick={() => {
                  setStep(idx);
                }}
                className="group py-1 flex-1"
              >
                <span
                  className={`block h-[2.5px] w-full rounded-full transition-colors duration-300 ${
                    idx <= step
                      ? 'bg-[#E5C48D]'
                      : 'bg-[#FBF6EE]/20 group-hover:bg-[#FBF6EE]/35'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Minimal top identity + audio toggle */}
          <div className="mt-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="wax-seal flex h-6 w-6 items-center justify-center rounded-full font-serif text-xs text-[#FAF6F0]"
                aria-hidden="true"
              >
                H
              </span>
              <span className="font-serif text-base font-medium text-[#FBF6EE]">
                For Hafsa
              </span>
              <span className="font-mono text-[10px] text-[#C9B3A9]/75">
                · {CHAPTERS[step].label}
              </span>
            </div>

            <button
              type="button"
              onClick={handleToggleMusic}
              aria-label={isPlaying ? `Pause ${LOVE_DATA.songTitle}` : `Play ${LOVE_DATA.songTitle}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D9B075]/25 bg-[#24161A]/80 px-3 py-1.5 text-[11px] text-[#F5D39E] transition-colors hover:border-[#D9B075]/50"
            >
              {isPlaying ? (
                <Pause className="h-3 w-3" strokeWidth={1.7} />
              ) : (
                <Music className="h-3 w-3" strokeWidth={1.7} />
              )}
              <span>{isPlaying ? `Pause · ${LOVE_DATA.songTitle}` : LOVE_DATA.songTitle}</span>
            </button>
          </div>
        </header>

        {/* Zero-Scroll Active Chapter Viewport */}
        <main className="relative z-10 min-h-0 flex-1 overflow-hidden">
          {step === 0 && (
            <EnvelopeChapter
              onOpen={handleOpenEnvelope}
              onStartMusic={handleStartMusic}
            />
          )}
          {step === 1 && <SunriseCounterChapter />}
          {step === 2 && <ChatDeckChapter />}
          {step === 3 && <ChocolateBoxChapter />}
          {step === 4 && <OverthinkingJarChapter />}
          {step === 5 && <FinaleChapter />}
        </main>

        {/* Thumb-friendly Bottom Chapter Navigation (shown once envelope is opened) */}
        {step > 0 && (
          <footer className="relative z-10 shrink-0 px-5 pt-2 pb-5">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex items-center gap-1 rounded-full border border-[#D9B075]/20 bg-[#24161A]/75 px-4 py-2 text-xs text-[#E3D3CB] transition-colors hover:border-[#D9B075]/45 hover:text-[#FBF6EE]"
              >
                <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.7} />
                <span>Back</span>
              </button>

              <span className="font-mono text-[10px] text-[#C9B3A9]/70">
                Swipe or tap · {step} / {CHAPTERS.length - 1}
              </span>

              {step < CHAPTERS.length - 1 ? (
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-1 rounded-full bg-[#862B3B] px-4 py-2 text-xs font-medium text-[#FAF6F0] transition-colors hover:bg-[#6E2230]"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.7} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setStep(0)}
                  className="rounded-full border border-[#D9B075]/30 bg-[#24161A]/75 px-4 py-2 text-xs text-[#F5D39E] transition-colors hover:border-[#D9B075]/60"
                >
                  Replay
                </button>
              )}
            </div>
          </footer>
        )}
      </div>
    </div>
  );
}
