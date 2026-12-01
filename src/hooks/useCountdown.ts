import { useEffect, useState } from "react";

export type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
};

function timeLeft(target: number): TimeLeft {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
    done: diff === 0,
  };
}

/** Ticks on the second boundary so every unit flips in sync. */
export function useCountdown(target: Date): TimeLeft {
  const ms = target.getTime();
  const [left, setLeft] = useState(() => timeLeft(ms));

  useEffect(() => {
    let id = 0;
    const tick = () => {
      const next = timeLeft(ms);
      setLeft(next);
      if (!next.done) id = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 8);
    };
    tick();
    return () => window.clearTimeout(id);
  }, [ms]);

  return left;
}
