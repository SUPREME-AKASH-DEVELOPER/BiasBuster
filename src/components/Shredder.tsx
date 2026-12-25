import { useEffect, useRef } from "react";

/** Your post goes in as you scroll, and nothing readable comes out. */
export function Shredder() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return el.style.setProperty("--in", "0.7");
    let frame = 0;
    let now = 0;
    const tick = () => {
      const { top, height } = el.getBoundingClientRect();
      const to = Math.max(0, Math.min(1, (innerHeight * 0.85 - top) / (height * 1.15)));
      now += (to - now) * 0.12;
      el.style.setProperty("--in", now.toFixed(3));
      frame = requestAnimationFrame(tick);
    };
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting) frame = requestAnimationFrame(tick);
    });
    seen.observe(el);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div ref={box} aria-hidden="true" className="shredder" style={{ "--in": 0 } as React.CSSProperties}>
      <div className="shred-page paper p-beige">{[90, 100, 74, 96, 60, 88].map((w, i) => <i key={i} style={{ width: `${w}%` }} />)}</div>
      <div className="shred-slot paper p-black" />
      <div className="shred-strips">{Array.from({ length: 15 }, (_, i) => <span key={i} className="paper p-beige" style={{ "--k": Math.sin(i * 2.4) * 3 + (i - 7) * 0.35 } as React.CSSProperties} />)}</div>
    </div>
  );
}
