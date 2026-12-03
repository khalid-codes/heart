import { useState } from 'react';
import { Heart, MessageCircle } from 'lucide-react';
import { LOVE_DATA } from '../../data/loveData';

export function ChatDeckChapter() {
  const moments = LOVE_DATA.timeline;
  const [activeIdx, setActiveIdx] = useState(1); // Start on her iconic "sweetu / gol matol rasmalai" message!

  const current = moments[activeIdx];

  const nextCard = () => {
    setActiveIdx((prev) => (prev + 1) % moments.length);
  };

  return (
    <div className="chapter-enter flex h-full w-full flex-col justify-between px-5 py-3">
      <div className="text-center">
        <p className="font-mono text-[11px] text-[#D9B075]">
          Chapter II · Saved between messages
        </p>
        <h2 className="mt-1 font-serif text-[28px] font-medium leading-tight text-[#FBF6EE]">
          Chats I kept in my heart
        </h2>
      </div>

      {/* Stacked tactile DM keepsake card */}
      <div className="mx-auto my-2 w-full max-w-[360px]">
        <div className="relative pt-2.5 pb-2">
          {/* Layered paper backs */}
          <div
            className="pointer-events-none absolute inset-x-4 top-0 bottom-5 rounded-[22px] bg-[#E8DACC]/20 border border-[#D9B075]/20"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-2 top-1 bottom-3.5 rounded-[22px] bg-[#F3E9DC]/35 border border-[#D9B075]/25"
            aria-hidden="true"
          />

          <article
            key={current.id}
            onClick={nextCard}
            className="parchment-sheet note-pop relative cursor-pointer rounded-[22px] p-5"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#2B1D19]/10 pb-2.5">
              <div className="flex items-center gap-2 text-xs text-[#2B1D19]">
                <MessageCircle
                  className="h-3.5 w-3.5 text-[#7A2E3B]"
                  strokeWidth={1.6}
                />
                <span className="font-medium">{current.dmHandle}</span>
              </div>
              <span className="font-mono text-[10px] text-[#8C756C]">
                {activeIdx + 1} / {moments.length}
              </span>
            </div>

            <h3 className="mt-3 font-serif text-xl font-medium leading-snug text-[#2B1D19]">
              {current.title}
            </h3>

            {/* DM bubbles */}
            <div className="mt-3 space-y-2">
              {current.dmLines.map((line, i) => (
                <div
                  key={i}
                  className={`rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-relaxed ${
                    current.dmSender === 'hafsa'
                      ? 'rounded-tl-sm bg-[#F5E9EB] text-[#2B1D19] border border-[#7A2E3B]/15'
                      : 'ml-auto max-w-[92%] rounded-tr-sm bg-[#EFE6D8] text-[#2B1D19]'
                  }`}
                >
                  {line}
                </div>
              ))}

              {current.dmReply && (
                <div className="ml-auto max-w-[92%] rounded-2xl rounded-tr-sm bg-[#2B1D19] px-3.5 py-2.5 text-[12.5px] leading-relaxed text-[#FAF6F0]">
                  <span className="mb-0.5 block font-mono text-[10px] text-[#E5C48D]">
                    {current.dmReply.senderLabel}
                  </span>
                  {current.dmReply.text}
                </div>
              )}
            </div>

            <div className="mt-3.5 flex items-center justify-between border-t border-[#2B1D19]/8 pt-2.5 text-[11px]">
              <span className="text-[#8C756C]">Tap card for next memory</span>
              {current.reaction && (
                <span className="inline-flex items-center gap-1 font-medium text-[#7A2E3B]">
                  <Heart className="h-3 w-3 fill-[#7A2E3B]" strokeWidth={1.5} />
                  {current.reaction}
                </span>
              )}
            </div>
          </article>
        </div>
      </div>

      {/* Quick chapter pills */}
      <div className="mx-auto flex items-center justify-center gap-2">
        {moments.map((m, i) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setActiveIdx(i)}
            aria-label={`View chat memory ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-200 ${
              i === activeIdx
                ? 'w-7 bg-[#D9B075]'
                : 'w-2 bg-[#D9B075]/30 hover:bg-[#D9B075]/55'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
