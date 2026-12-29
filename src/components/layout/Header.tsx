import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import logo from '../../assets/media/viber_image_2026-12-26_14-25-49-070.jpg';
import { useLanguage } from '../../LanguageContext';

export function Header() {
  const [open, setOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const languageRef = useRef<HTMLDivElement>(null);
  const languageButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  const { language, setLanguage, t } = useLanguage();
  const langs = { mk: 'Македонски', en: 'English', sr: 'Српски' } as const;

  useEffect(() => { setOpen(false); setLanguageOpen(false); }, [pathname]);
  useEffect(() => {
    const dismiss = (event: MouseEvent) => { if (!languageRef.current?.contains(event.target as Node)) setLanguageOpen(false); };
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); setLanguageOpen(false); if (open) menuButtonRef.current?.focus(); else languageButtonRef.current?.focus(); } };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', dismiss); document.removeEventListener('keydown', escape); };
  }, [open]);

  return <header className="relative z-30 mx-auto mt-2 grid h-16 w-[calc(100%-32px)] shrink-0 grid-cols-[1fr_auto] items-center border-b border-cream/20 md:mt-4 md:h-20 md:w-[calc(100%-80px)] lg:mt-6 lg:w-[calc(100%-160px)] lg:max-w-[1440px] lg:grid-cols-[1fr_auto_1fr]">
    <NavLink to="/" aria-label="Route86 Home" onClick={() => setOpen(false)} className="flex w-fit items-center gap-3 transition-opacity duration-200 hover:opacity-75"><img className="h-12 w-12 object-cover mix-blend-screen invert contrast-125 md:h-14 md:w-14" src={logo} alt=""/><span className="text-lg font-extrabold tracking-[.14em] text-cream md:text-xl">ROUTE<span className="text-route-red">86</span><small className="mt-1 block text-[7px] font-bold tracking-[.2em] text-route-gold md:text-[9px]">KUMANOVO • MACEDONIA</small></span></NavLink>
    <nav id="primary-navigation" aria-label="Main navigation" className={`${open ? 'flex nav-enter' : 'hidden'} absolute top-full right-0 left-0 z-30 flex-col gap-5 border border-cream/20 bg-ink p-5 lg:static lg:flex lg:flex-row lg:items-center lg:gap-10 lg:border-0 lg:bg-transparent lg:p-0`}>
      {['/menu', '/our-story', '/contact'].map((path, i) => <NavLink key={path} to={path} className={({ isActive }) => `nav-link relative w-fit pb-1 text-xs font-bold uppercase tracking-[.15em] transition-colors duration-200 hover:text-route-gold ${isActive ? 'active text-route-gold' : 'text-cream'}`}>{t.nav[i]}</NavLink>)}
      <div className="flex flex-wrap gap-2 border-t border-cream/20 pt-4 lg:hidden" aria-label="Language">{(['mk', 'en', 'sr'] as const).map(l => <button type="button" key={l} aria-pressed={language === l} className={`px-3 py-2 text-[10px] font-bold transition-colors ${language === l ? 'bg-route-red text-cream' : 'text-muted hover:text-cream'}`} onClick={() => { setLanguage(l); setOpen(false); }}>{langs[l]}</button>)}</div>
    </nav>
    <div className="justify-self-end"><div ref={languageRef} className="relative hidden lg:block"><button ref={languageButtonRef} type="button" aria-label="Choose language" aria-haspopup="true" aria-controls="language-menu" aria-expanded={languageOpen} onClick={() => setLanguageOpen(!languageOpen)} className="flex items-center gap-2 border border-cream/30 px-4 py-3 text-[11px] font-bold tracking-[.15em] text-cream transition-all duration-200 hover:border-route-gold hover:bg-panel"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-3 3-3 15 0 18M12 3c3 3 3 15 0 18"/></svg>{language.toUpperCase()} <span aria-hidden="true" className={`transition-transform duration-200 ${languageOpen ? 'rotate-180' : ''}`}>⌄</span></button>{languageOpen && <div id="language-menu" className="nav-enter absolute top-full right-0 z-40 mt-2 min-w-40 border border-route-gold bg-panel p-1 shadow-2xl">{(['mk', 'en', 'sr'] as const).map(l => <button type="button" key={l} aria-pressed={language === l} onClick={() => { setLanguage(l); setLanguageOpen(false); }} className={`block w-full px-3 py-2 text-left text-xs transition-colors hover:bg-route-red ${language === l ? 'bg-route-red' : 'text-cream'}`}>{langs[l]}</button>)}</div>}</div><button ref={menuButtonRef} type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-controls="primary-navigation" aria-expanded={open} onClick={() => setOpen(!open)} className="flex h-9 w-10 flex-col items-center justify-center gap-1.5 border border-cream/30 transition-colors hover:border-route-gold lg:hidden"><span className={`h-px w-5 bg-cream transition-transform duration-200 ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}/><span className={`h-px w-5 bg-cream transition-transform duration-200 ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`}/></button></div>
  </header>;
}
