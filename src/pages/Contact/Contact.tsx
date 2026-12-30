import { ArrowUpRightIcon } from '@phosphor-icons/react/ArrowUpRight';
import { useLanguage } from '../../LanguageContext';
import wall from '../../assets/media/viber_image_2026-12-26_15-10-15-296.jpg';

export function Contact() {
  const { t } = useLanguage();
  return <section className="mx-auto w-full max-w-[1440px] px-4 pb-14 pt-8 md:px-10 md:pt-12 lg:px-16">
    <div className="grid items-end gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
      <div className="lg:pb-12">
        <p className="mb-5 text-[10px] font-bold uppercase tracking-[.24em] text-route-gold">01 / {t.contactLabel}</p>
        <h1 className="max-w-[800px] font-display text-[clamp(3rem,6vw,6.25rem)] leading-[1.04] tracking-[-.045em] text-cream">{t.contactTitle}</h1>
        <p className="mt-7 max-w-lg border-l-2 border-route-red pl-5 text-base leading-relaxed text-cream md:text-xl">{t.contactBody}</p>
      </div>
      <figure className="relative m-0 h-[260px] overflow-hidden sm:h-[380px] lg:h-[460px]">
        <img src={wall} alt="Route86 Biker Bar and Cafe" className="h-full w-full object-cover"/>
        <figcaption className="absolute right-0 bottom-0 bg-ink px-4 py-3 text-[10px] font-bold uppercase tracking-[.2em] text-route-gold">ROUTE86 / KUMANOVO</figcaption>
      </figure>
    </div>

    <div className="mt-12 grid gap-8 lg:mt-24 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
      <div className="min-h-[310px] overflow-hidden bg-panel sm:min-h-[430px] lg:min-h-[520px]">
        <iframe className="h-full min-h-[310px] w-full grayscale sepia-[.25] brightness-75 sm:min-h-[430px] lg:min-h-[520px]" title="Map of Kumanovo, Macedonia" src="https://www.openstreetmap.org/export/embed.html?bbox=21.707%2C42.116%2C21.748%2C42.141&layer=mapnik" loading="lazy" referrerPolicy="no-referrer"/>
      </div>
      <div className="flex flex-col justify-center lg:pl-4">
        <p className="mb-5 text-[10px] font-bold uppercase tracking-[.24em] text-route-gold">02 / KUMANOVO</p>
        <h2 className="font-display text-[clamp(2rem,3.4vw,3.75rem)] leading-[1.08] tracking-[-.04em] text-cream">Route86 Biker Bar and Cafe</h2>
        <dl className="mt-8 divide-y divide-cream/15 border-t border-cream/15 text-sm">
          <div className="grid grid-cols-[100px_1fr] gap-4 py-5"><dt className="text-[10px] font-bold uppercase tracking-[.16em] text-route-gold">{t.location}</dt><dd className="m-0 text-cream">Kumanovo, Macedonia</dd></div>
          <div className="grid grid-cols-[100px_1fr] gap-4 py-5"><dt className="text-[10px] font-bold uppercase tracking-[.16em] text-route-gold">{t.hours}</dt><dd className="m-0 text-cream">09:00–24:00</dd></div>
          <div className="grid grid-cols-[100px_1fr] gap-4 py-5"><dt className="text-[10px] font-bold uppercase tracking-[.16em] text-route-gold">Instagram</dt><dd className="m-0"><a className="inline-flex items-center gap-1 text-cream underline decoration-route-red underline-offset-4 transition-colors hover:text-route-gold" href="https://www.instagram.com/route86.kumanovo/" target="_blank" rel="noreferrer">@route86.kumanovo <ArrowUpRightIcon aria-hidden="true" size={15} weight="bold"/></a></dd></div>
        </dl>
        <a className="mt-5 inline-flex w-fit items-center gap-1 text-xs font-semibold text-route-gold underline underline-offset-4 transition-colors hover:text-cream" href="https://www.openstreetmap.org/#map=15/42.132/21.717" target="_blank" rel="noreferrer">{t.map} <ArrowUpRightIcon aria-hidden="true" size={15} weight="bold"/></a>
      </div>
    </div>
  </section>;
}
