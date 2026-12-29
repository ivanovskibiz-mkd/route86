import { useEffect, useState } from 'react';
import logo from '../../assets/media/viber_image_2026-12-26_14-25-49-070.jpg';

export function Intro() {
  const [visible, setVisible] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), 800);
    return () => window.clearTimeout(timer);
  }, [visible]);
  if (!visible) return null;
  return <div className="intro-screen fixed inset-0 z-50 grid place-items-center bg-ink" role="status" aria-live="polite" aria-label="Loading Route86">
    <div className="intro-mark flex flex-col items-center gap-3"><span className="intro-rule h-px w-20 bg-route-gold"/><img className="w-40 mix-blend-screen invert contrast-125 md:w-52" src={logo} alt="Route86 Biker Bar"/><span className="intro-rule h-px w-20 bg-route-gold"/><small className="text-[9px] font-bold tracking-[.3em] text-route-gold">KUMANOVO • MACEDONIA</small></div>
  </div>;
}
