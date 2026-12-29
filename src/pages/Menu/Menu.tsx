import { useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import { categories, langIndex } from '../../content';
import { useLanguage } from '../../LanguageContext';

export function Menu() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<'next' | 'previous'>('next');
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const { language, t } = useLanguage();
  const l = langIndex(language);
  const count = categories.length;
  const previous = (index - 1 + count) % count;
  const next = (index + 1) % count;
  const category = categories[index];

  function goTo(target: number) {
    const normalized = (target + count) % count;
    if (normalized === index) return;
    setDirection(normalized === previous ? 'previous' : 'next');
    setIndex(normalized);
  }
  function onTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  }
  function onTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (!touchStart.current) return;
    const dx = event.changedTouches[0].clientX - touchStart.current.x;
    const dy = event.changedTouches[0].clientY - touchStart.current.y;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)) goTo(index + (dx < 0 ? 1 : -1));
    touchStart.current = null;
  }
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowRight') { event.preventDefault(); goTo(next); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); goTo(previous); }
  }

  return <section className="mx-auto grid h-full min-h-0 w-[calc(100%-32px)] grid-rows-[auto_1fr] gap-3 py-3 md:w-[calc(100%-80px)] md:gap-6 md:py-6 lg:w-[calc(100%-160px)] lg:max-w-[1440px] lg:grid-cols-[minmax(200px,.6fr)_minmax(0,1.4fr)] lg:grid-rows-1 lg:gap-12 lg:py-10">
    <div className="flex flex-col justify-center border-l-2 border-route-red pl-5 lg:pl-7">
      <p className="mb-3 text-[9px] font-bold uppercase tracking-[.27em] text-route-gold">ROUTE86 / KUMANOVO</p>
      <h1 className="font-editorial text-5xl leading-none font-semibold tracking-[-.05em] text-cream md:text-6xl lg:text-[clamp(72px,8vw,128px)]">{t.menuTitle}</h1>
      <p className="mt-3 max-w-xs text-xs leading-5 text-muted md:text-sm">{t.menuIntro}</p>
      <div className="mt-10 hidden h-px w-16 bg-route-gold lg:block"/>
    </div>

    <div className="grid min-h-0 min-w-0 grid-rows-[auto_1fr] border border-cream/20 bg-panel" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} onKeyDown={onKeyDown} tabIndex={0} aria-label={`${t.menuTitle}: ${category.names[l]}. ${t.previous} / ${t.next}`}>
      {/* Slider one: category title and neighbouring categories. */}
      <div className="relative flex min-w-0 items-center gap-2 overflow-hidden border-b border-cream/20 bg-ink/50 px-2 py-3 md:px-5 md:py-5">
        <button type="button" onClick={() => goTo(previous)} aria-label={`${t.previous}: ${categories[previous].names[l]}`} className="group flex min-w-0 flex-1 items-center gap-2 text-left text-muted transition-colors hover:text-cream"><span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center border border-cream/20 text-base transition-colors group-hover:border-route-gold">←</span><span className="hidden truncate text-[10px] font-bold uppercase tracking-[.12em] sm:block">{categories[previous].names[l]}</span></button>
        <div className="min-w-0 flex-[2] text-center" aria-live="polite"><span className="text-[9px] font-bold uppercase tracking-[.2em] text-route-gold">{String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span><h2 key={`category-${index}`} className={`menu-slide-${direction} mt-1 truncate font-editorial text-2xl leading-none font-semibold text-cream sm:text-3xl md:text-4xl`}>{category.names[l]}</h2></div>
        <button type="button" onClick={() => goTo(next)} aria-label={`${t.next}: ${categories[next].names[l]}`} className="group flex min-w-0 flex-1 items-center justify-end gap-2 text-right text-muted transition-colors hover:text-cream"><span className="hidden truncate text-[10px] font-bold uppercase tracking-[.12em] sm:block">{categories[next].names[l]}</span><span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center border border-cream/20 text-base transition-colors group-hover:border-route-gold">→</span></button>
      </div>

      {/* Slider two: the matching drink list. Long lists scroll within this panel. */}
      <div className="flex min-h-0 min-w-0 flex-col px-4 py-3 md:px-8 md:py-6">
        <div className="mb-3 flex shrink-0 items-center justify-between gap-4 border-b border-route-red/70 pb-3 text-[9px] font-bold uppercase tracking-[.19em] text-route-gold"><span>{t.item}</span><span>{String(category.items.length).padStart(2, '0')} / ROUTE86</span></div>
        <div key={`items-${index}`} className={`menu-scroll menu-slide-${direction} min-h-0 flex-1 overflow-y-auto pr-1`} role="region" aria-label={category.names[l]}>{category.items.map((it, i) => <div key={i} className="flex justify-between gap-4 border-b border-cream/10 py-2 text-[11px] leading-4 text-cream/90 md:py-2.5 md:text-xs"><span>{it.names[l]}</span><strong className="whitespace-nowrap font-semibold text-route-gold">{it.price} den</strong></div>)}</div>
        <div className="mt-3 flex shrink-0 justify-center gap-1.5" aria-label="Menu categories">{categories.map((cat, i) => <button key={i} type="button" onClick={() => goTo(i)} aria-label={cat.names[l]} aria-current={i === index ? 'true' : undefined} className={`h-1.5 rounded-full transition-all duration-200 ${i === index ? 'w-6 bg-route-red' : 'w-1.5 bg-cream/30 hover:bg-route-gold'}`}/>)}</div>
      </div>
    </div>
  </section>;
}
