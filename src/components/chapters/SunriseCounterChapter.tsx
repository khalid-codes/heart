import { useEffect, useState } from 'react';
import { LOVE_DATA } from '../../data/loveData';

function computeElapsed(startIso: string) {
  const start = new Date(startIso).getTime();
  const diff = Math.max(0, Date.now() - start);
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

export function SunriseCounterChapter() {
  const [elapsed, setElapsed] = useState(() =>
    computeElapsed(LOVE_DATA.startDateIso),
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setElapsed(computeElapsed(LOVE_DATA.startDateIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: 'Days', value: String(elapsed.days) },
    { label: 'Hours', value: pad2(elapsed.hours) },
    { label: 'Mins', value: pad2(elapsed.minutes) },
    { label: 'Secs', value: pad2(elapsed.seconds) },
  ];

  return (
    <div className="chapter-enter flex h-full w-full flex-col justify-between px-5 py-3">
      {/* Top heading */}
      <div className="text-center">
        <p className="font-mono text-[11px] text-[#D9B075]">
          Chapter I · Counting since August 24, 2026
        </p>
        <h2 className="mt-1 font-serif text-[28px] font-medium leading-tight text-[#FBF6EE]">
          Every sunrise feels warmer with you
        </h2>
      </div>

      {/* Arched Mountain Sunrise, Chai & Sleeping Cat Painted Window */}
      <div className="mx-auto my-2 w-full max-w-[300px]">
        <div className="relative overflow-hidden rounded-t-[150px] rounded-b-2xl border border-[#D9B075]/45 bg-[#24161A] p-2 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.8)]">
          <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-t-[142px] rounded-b-xl">
            <img
              src="/sunrise-window.jpg"
              alt="A cozy wooden window looking out over a misty golden-rose mountain sunrise, with a steaming cup of chai and a curled-up sleeping cat"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160E10]/50 via-transparent to-transparent"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Live Counter + Birthday keepsake */}
      <div className="velvet-card mx-auto w-full max-w-[360px] rounded-2xl p-4">
        <div className="grid grid-cols-4 gap-2">
          {units.map((u) => (
            <div
              key={u.label}
              className="rounded-xl bg-[#160E10]/70 px-2 py-2.5 text-center border border-[#D9B075]/15"
            >
              <div className="font-serif text-2xl font-medium text-[#F5D39E] tabular-nums">
                {u.value}
              </div>
              <div className="mt-0.5 text-[10px] text-[#C9B3A9]">{u.label}</div>
            </div>
          ))}
        </div>

        <p className="mt-3 text-center text-xs leading-relaxed text-[#E3D3CB]">
          From the day our paths crossed in August to every{' '}
          <span className="font-medium text-[#F5D39E]">November 5</span> ahead —
          meeting you feels like Allah’s sweetest blessing, Gudia.
        </p>
      </div>
    </div>
  );
}
