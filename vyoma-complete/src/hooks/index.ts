// ── HOOKS ─────────────────────────────────────────────────────────
import { useState, useEffect, useRef } from "react";

export function useTyping(
  words: string[],
  ts: number = 105,
  ds: number = 52,
  pause: number = 2100
): string {
  const [d, setD]     = useState<string>("");
  const [wi, setWi]   = useState<number>(0);
  const [ci, setCi]   = useState<number>(0);
  const [del, setDel] = useState<boolean>(false);

  useEffect(() => {
    const w = words[wi];
    let t: ReturnType<typeof setTimeout>;
    if (!del && ci < w.length)       t = setTimeout(() => setCi(c => c + 1), ts);
    else if (!del && ci === w.length) t = setTimeout(() => setDel(true), pause);
    else if (del && ci > 0)          t = setTimeout(() => setCi(c => c - 1), ds);
    else { setDel(false); setWi(i => (i + 1) % words.length); }
    setD(w.slice(0, ci));
    return () => clearTimeout(t);
  }, [ci, del, wi]);

  return d;
}

export function useCounter(
  target: number,
  dur: number = 1800,
  trigger: boolean = false
): number {
  const [v, setV] = useState<number>(0);
  useEffect(() => {
    if (!trigger) return;
    let s: number | null = null;
    const step = (t: number) => {
      if (!s) s = t;
      const p = Math.min((t - s) / dur, 1);
      setV(Math.floor(p * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, trigger]);
  return v;
}

export function useInView(thr: number = 0.1): [React.RefObject<HTMLDivElement>, boolean] {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState<boolean>(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setV(true);
    }, { threshold: thr });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return [ref, v];
}
