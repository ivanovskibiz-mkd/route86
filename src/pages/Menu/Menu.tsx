import { useEffect, useRef, useState } from 'react';
import { ArrowLeftIcon } from '@phosphor-icons/react/ArrowLeft';
import { ArrowRightIcon } from '@phosphor-icons/react/ArrowRight';
import { CaretDownIcon } from '@phosphor-icons/react/CaretDown';
import cafe from '../../assets/menu-posters/cafe.jpg';
import promotion from '../../assets/menu-posters/promotion.jpg';
import hotDrinks from '../../assets/menu-posters/hot-drinks.jpg';
import juices from '../../assets/menu-posters/juices.jpg';
import soda from '../../assets/menu-posters/soda.jpg';
import water from '../../assets/menu-posters/water.jpg';
import wine from '../../assets/menu-posters/wine.jpg';
import beers from '../../assets/menu-posters/beers.jpg';
import spirits from '../../assets/menu-posters/spirits.jpg';
import { categories, langIndex, type MenuItem } from '../../content';
import { useLanguage } from '../../LanguageContext';

const posters = [cafe, promotion, hotDrinks, juices, soda, water, wine, beers, spirits];
const posterColors = ['#c34908', '#8f2426', '#53364b', '#ec9c4d', '#1f5960', '#23518e', '#650825', '#ad7628', '#2c304d'];
type Slide = { category: number; kind: 'poster' | 'list'; items?: MenuItem[]; part?: number; parts?: number };
const mobileSlides: Slide[] = categories.flatMap((category, index) => {
  const size = 4;
  const parts = Math.ceil(category.items.length / size);
  return [{ category: index, kind: 'poster' as const }, ...Array.from({ length: parts }, (_, part) => ({
    category: index, kind: 'list' as const, items: category.items.slice(part * size, (part + 1) * size), part: part + 1, parts
  }))];
});

function PriceList({ items, language }: { items: MenuItem[]; language: number }) {
  return <div>
    {items.map((product, index) => <div key={index} className="flex min-w-0 justify-between gap-3 border-b border-cream/15 py-2.5 text-xs leading-5 text-cream/90 md:py-3 md:text-sm">
      <span className="min-w-0">{product.names[language]}</span>
      <strong className="shrink-0 font-semibold text-route-gold">{product.price} den</strong>
    </div>)}
  </div>;
}

export function Menu() {
  const { language, t } = useLanguage();
  const l = langIndex(language);
  const [active, setActive] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const slide = mobileSlides[slideIndex];
  const category = categories[slide.category];

  useEffect(() => {
    const main = document.querySelector('main');
    if (!main) return;
    const update = () => {
      const top = main.getBoundingClientRect().top + 140;
      let current = 0;
      document.querySelectorAll<HTMLElement>('.desktop-menu article').forEach((section, index) => {
        if (section.getBoundingClientRect().top <= top) current = index;
      });
      setActive(current);
    };
    update();
    main.addEventListener('scroll', update, { passive: true });
    return () => main.removeEventListener('scroll', update);
  }, []);

  const move = (direction: number) => setSlideIndex(index => Math.max(0, Math.min(mobileSlides.length - 1, index + direction)));
  const selectCategory = (index: number) => setSlideIndex(mobileSlides.findIndex(item => item.category === index));

  return <>
    <section className="flex h-full min-h-0 flex-col gap-3 overflow-hidden px-4 py-3 md:hidden">
      <div className="flex shrink-0 items-center justify-between gap-3">
        <h1 className="font-display text-3xl leading-none text-cream">{t.menuTitle}</h1>
        <label className="relative min-w-0 max-w-[60%] flex-1">
          <span className="sr-only">{t.menuTitle}</span>
          <select value={slide.category} onChange={event => selectCategory(Number(event.target.value))} className="min-h-11 w-full appearance-none rounded-full border border-route-gold/70 bg-panel py-2 pl-4 pr-9 text-xs font-semibold text-cream">
            {categories.map((entry, index) => <option value={index} key={index}>{entry.names[l]}</option>)}
          </select>
          <CaretDownIcon aria-hidden="true" size={16} weight="bold" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-route-gold"/>
        </label>
      </div>

      <div className="min-h-0 flex-1 overflow-hidden rounded-2xl bg-panel" role="region" aria-roledescription="carousel" aria-label={category.names[l]} tabIndex={0}
        onKeyDown={event => { if (event.key === 'ArrowRight') { event.preventDefault(); move(1); } if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); } }}
        onTouchStart={event => { touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
        onTouchEnd={event => { if (!touchStart.current) return; const dx = event.changedTouches[0].clientX - touchStart.current.x; const dy = event.changedTouches[0].clientY - touchStart.current.y; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1); touchStart.current = null; }}>
        {slide.kind === 'poster' ? <div className="flex h-full flex-col" style={{ backgroundColor: posterColors[slide.category] }}>
          <div className="shrink-0 bg-ink px-5 py-3">
            <span className="text-[10px] font-bold uppercase tracking-[.18em] text-cream/90">ROUTE86 / {String(slide.category + 1).padStart(2, '0')}</span>
            <h2 className="mt-1 font-display text-[clamp(1.4rem,6vw,2.2rem)] leading-tight text-cream">{category.names[l]}</h2>
          </div>
          <img src={posters[slide.category]} alt="" className="min-h-0 w-full flex-1 object-contain"/>
        </div> : <div className="flex h-full flex-col justify-start px-5 py-4">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[.18em] text-route-gold">ROUTE86 · {t.item}</p>
          <h2 className="mb-4 font-display text-[clamp(1.4rem,7vw,2.35rem)] leading-tight text-cream">{category.names[l]}</h2>
          <div className="space-y-0"><PriceList items={slide.items ?? []} language={l}/></div>
          <span className="sr-only" aria-live="polite">{category.names[l]} {slide.part} / {slide.parts}</span>
        </div>}
      </div>

      <div className="flex shrink-0 items-center justify-between gap-3">
        <button type="button" onClick={() => move(-1)} disabled={slideIndex === 0} aria-label={t.previous} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream/30 text-cream transition-colors hover:border-route-gold hover:bg-route-red disabled:cursor-not-allowed disabled:opacity-35"><ArrowLeftIcon aria-hidden="true" size={20} weight="bold"/></button>
        <p className="min-w-0 truncate text-center text-[11px] font-semibold text-cream" aria-live="polite">{category.names[l]}</p>
        <button type="button" onClick={() => move(1)} disabled={slideIndex === mobileSlides.length - 1} aria-label={t.next} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream/30 text-cream transition-colors hover:border-route-gold hover:bg-route-red disabled:cursor-not-allowed disabled:opacity-35"><ArrowRightIcon aria-hidden="true" size={20} weight="bold"/></button>
      </div>
    </section>

    <section className="desktop-menu mx-auto hidden w-full max-w-[1440px] px-10 pb-12 md:block lg:px-16">
      <div className="flex items-end justify-between gap-8 pb-6 pt-8">
        <div><p className="mb-2 text-[10px] font-bold uppercase tracking-[.24em] text-route-gold">ROUTE86 / KUMANOVO</p><h1 className="font-display text-[clamp(3rem,5vw,5rem)] leading-none tracking-[-.04em] text-cream">{t.menuTitle}</h1></div>
        <p className="max-w-xs text-sm text-muted">{t.menuIntro}</p>
      </div>
      <nav aria-label={t.menuTitle} className="sticky top-0 z-20 flex gap-2 overflow-x-auto bg-ink/95 py-3 backdrop-blur-sm" style={{ scrollbarWidth: 'thin' }}>
        {categories.map((entry, index) => <a key={index} href={`#category-${index + 1}`} aria-current={active === index ? 'location' : undefined} className={`inline-flex min-h-11 shrink-0 items-center rounded-full border px-4 text-[11px] font-semibold text-cream transition-colors hover:border-route-gold hover:bg-route-red ${active === index ? 'border-route-gold bg-route-red' : 'border-cream/25'}`}>{entry.names[l]}</a>)}
      </nav>
      <div className="mt-3 space-y-8">
        {categories.map((entry, index) => <article id={`category-${index + 1}`} key={index} className="grid min-h-[calc(100dvh-180px)] scroll-mt-20 grid-cols-2 overflow-hidden rounded-2xl border border-cream/10 bg-panel">
          <div className={`relative min-w-0 ${index % 2 ? 'order-2' : ''}`} style={{ backgroundColor: posterColors[index] }}>
            <div className="sticky top-16 relative h-[calc(100dvh-180px)] min-h-[560px] overflow-hidden">
              <img src={posters[index]} alt="" loading={index ? 'lazy' : 'eager'} className="h-full w-full scale-[1.04] object-cover"/>
              <div className={`absolute inset-x-0 top-0 px-8 pb-16 pt-8 ${[0, 3, 7].includes(index) ? 'text-ink' : 'text-cream'}`}>
                <span className="text-[10px] font-bold tracking-[.2em]">ROUTE86 / {String(index + 1).padStart(2, '0')}</span>
                <span className="mt-2 block font-display text-[clamp(1.7rem,2.8vw,3.2rem)] leading-tight">{entry.names[l]}</span>
              </div>
            </div>
          </div>
          <div className={`flex min-w-0 flex-col justify-center px-10 py-14 lg:px-16 xl:px-20 ${index % 2 ? 'order-1' : ''}`}>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[.2em] text-route-gold">{t.item} / ROUTE86</p>
            <h2 className="mb-7 font-display text-[clamp(2.25rem,4vw,4.75rem)] leading-[1.06] text-cream">{entry.names[l]}</h2>
            <PriceList items={entry.items} language={l}/>
          </div>
        </article>)}
      </div>
    </section>
  </>;
}
