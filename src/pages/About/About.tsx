import { useLanguage } from '../../LanguageContext';
import biker from '../../assets/media/viber_image_2026-12-26_15-09-41-940.jpg';
import beer from '../../assets/media/viber_image_2026-12-26_15-09-42-054.jpg';
import whiskey from '../../assets/media/viber_image_2026-12-26_15-09-42-037.jpg';

export function About() {
  const { t } = useLanguage();
  return <section className="mx-auto w-full max-w-[1440px] px-4 pb-14 pt-8 md:px-10 md:pt-12 lg:px-16">
    <div className="grid items-center gap-6 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
      <div className="lg:pb-12">
        <p className="mb-5 text-[10px] font-bold uppercase tracking-[.24em] text-route-gold">01 / ROUTE86 · KUMANOVO</p>
        <h1 className="max-w-[720px] font-display text-[clamp(3rem,6vw,6.25rem)] leading-[1.04] tracking-[-.045em] text-cream">{t.storyTitle}</h1>
        <p className="mt-7 max-w-xl border-l-2 border-route-red pl-5 text-base leading-relaxed text-cream md:text-xl">{t.storyIntro}</p>
      </div>
      <figure className="relative m-0 h-[300px] overflow-hidden sm:h-[430px] lg:h-[min(60vh,600px)]">
        <img src={biker} alt={`${t.gallery} 1`} className="h-full w-full object-cover"/>
        <figcaption className="absolute bottom-0 left-0 bg-ink px-4 py-3 text-[10px] font-bold uppercase tracking-[.2em] text-route-gold">{t.storyLabel}</figcaption>
      </figure>
    </div>

    <div className="mt-12 grid items-center gap-6 lg:mt-24 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
      <figure className="relative m-0 h-[280px] overflow-hidden sm:h-[400px] lg:h-[500px]">
        <img src={beer} alt={`${t.gallery} 2`} className="h-full w-full object-cover" loading="lazy"/>
        <figcaption className="absolute right-0 bottom-0 bg-ink px-4 py-3 text-[10px] font-bold uppercase tracking-[.2em] text-route-gold">02 / {t.gallery}</figcaption>
      </figure>
      <div className="lg:pl-4">
        <p className="mb-5 text-[10px] font-bold uppercase tracking-[.24em] text-route-gold">{t.storyLabel2}</p>
        <h2 className="max-w-[540px] font-display text-[clamp(2.3rem,4vw,4.75rem)] leading-[1.08] tracking-[-.04em] text-cream">{t.storyHeading}</h2>
        <p className="mt-7 max-w-lg border-l-2 border-route-red pl-5 text-sm leading-7 text-cream/80 md:text-base">{t.storyBody}</p>
      </div>
    </div>

    <figure className="mt-12 h-[300px] overflow-hidden lg:mt-24 lg:h-[520px]" aria-label={t.gallery}>
      <img src={whiskey} alt={`${t.gallery} 3`} className="h-full w-full object-cover" loading="lazy"/>
    </figure>
  </section>;
}
