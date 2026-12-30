import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { GlobeIcon } from '@phosphor-icons/react/Globe';
import { CaretDownIcon } from '@phosphor-icons/react/CaretDown';
import { ListIcon } from '@phosphor-icons/react/List';
import { XIcon } from '@phosphor-icons/react/X';
import logo from '../../assets/media/route86-logo-transparent.png';
import { useLanguage } from '../../LanguageContext';

export function Header() {
  const [open, setOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const languageRef = useRef<HTMLDivElement>(null);
  const languageButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  const { language, setLanguage, t } = useLanguage();
  const langs = { mk: 'Македонски', en: 'English', sr: 'Српски' } as const;

  useEffect(() => { setOpen(false); setLanguageOpen(false); }, [pathname]);
  useEffect(() => { if (open) navRef.current?.querySelector<HTMLAnchorElement>('a')?.focus(); }, [open]);
  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (!languageRef.current?.contains(event.target as Node)) setLanguageOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (open) menuButtonRef.current?.focus();
        else if (languageOpen) languageButtonRef.current?.focus();
        setOpen(false);
        setLanguageOpen(false);
      }
      if (event.key !== 'Tab' || !open || !headerRef.current) return;
      const items = [...headerRef.current.querySelectorAll<HTMLElement>('a, button')]
        .filter(item => item.getClientRects().length > 0);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', onKeyDown);
    return () => { document.removeEventListener('pointerdown', dismiss); document.removeEventListener('keydown', onKeyDown); };
  }, [open, languageOpen]);

  return <header ref={headerRef} className="relative z-30 mt-2 grid h-16 w-full shrink-0 grid-cols-[1fr_auto] items-center px-4 md:mt-4 md:h-20 md:px-10 lg:mt-6 lg:grid-cols-[1fr_auto_1fr] lg:px-16">
    <NavLink to="/" aria-label="Route86 Home" onClick={() => setOpen(false)} className="relative z-50 block w-fit transition-opacity duration-200 hover:opacity-75"><img className="h-14 w-14 object-contain invert md:h-[72px] md:w-[72px]" src={logo} alt=""/></NavLink>
    <nav ref={navRef} id="primary-navigation" aria-label="Main navigation" className={`${open ? 'flex nav-enter' : 'hidden'} fixed inset-0 z-40 flex-col items-center justify-center gap-8 bg-ink px-4 text-center lg:static lg:flex lg:flex-row lg:gap-10 lg:bg-transparent lg:p-0`}>
      {['/menu', '/our-story', '/contact'].map((path, i) => <NavLink key={path} to={path} className={({ isActive }) => `nav-link relative block max-w-[250px] pb-2 text-center font-display text-[clamp(2.25rem,10vw,4.5rem)] uppercase leading-tight text-cream transition-colors duration-200 hover:text-route-gold lg:max-w-none lg:pb-1 lg:font-sans lg:text-xs lg:font-bold lg:tracking-[.15em] ${isActive ? 'active text-route-gold' : ''}`}>{t.nav[i]}</NavLink>)}
    </nav>
    <div className="relative z-50 flex items-center gap-2 justify-self-end">
      <div ref={languageRef} className="relative">
        <button ref={languageButtonRef} type="button" aria-label="Choose language" aria-haspopup="true" aria-controls="language-menu" aria-expanded={languageOpen} onClick={() => setLanguageOpen(!languageOpen)} className="inline-flex h-11 min-w-[84px] items-center justify-center gap-2 rounded-full border border-cream/30 bg-ink/50 px-3 text-xs font-bold text-cream transition-colors hover:border-route-gold hover:bg-panel lg:min-w-[104px] lg:px-4">
          <GlobeIcon aria-hidden="true" size={18} weight="regular" className="shrink-0"/>
          <span className="leading-none">{language.toUpperCase()}</span>
          <CaretDownIcon aria-hidden="true" size={12} weight="bold" className={`shrink-0 transition-transform duration-200 ${languageOpen ? 'rotate-180' : ''}`}/>
        </button>
        {languageOpen && <div id="language-menu" className="nav-enter absolute top-full right-0 z-40 mt-2 min-w-40 rounded-2xl border border-route-gold bg-panel p-1 shadow-2xl">{(['mk', 'en', 'sr'] as const).map(l => <button type="button" key={l} aria-pressed={language === l} onClick={() => { setLanguage(l); setLanguageOpen(false); }} className={`block min-h-11 w-full rounded-xl px-3 py-2 text-left text-xs transition-colors hover:bg-route-red ${language === l ? 'bg-route-red' : 'text-cream'}`}>{langs[l]}</button>)}</div>}
      </div>
      <button ref={menuButtonRef} type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-controls="primary-navigation" aria-expanded={open} onClick={() => { setLanguageOpen(false); setOpen(!open); }} className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 bg-ink/50 text-cream transition-colors hover:border-route-gold lg:hidden">{open ? <XIcon aria-hidden="true" size={20} weight="bold"/> : <ListIcon aria-hidden="true" size={20} weight="bold"/>}</button>
    </div>
  </header>;
}
