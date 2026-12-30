import { type PropsWithChildren, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../../LanguageContext';
import { Footer } from './Footer';
import { Header } from './Header';
import { Intro } from './Intro';

export function SiteLayout({ children }: PropsWithChildren) {
  const { pathname } = useLocation();
  const { t } = useLanguage();
  const mainRef = useRef<HTMLElement>(null);
  const previousPath = useRef(pathname);
  useEffect(() => {
    const page = pathname === '/menu' ? t.nav[0] : pathname === '/our-story' ? t.nav[1] : pathname === '/contact' ? t.nav[2] : 'Home';
    document.title = `${page} — Route86 · Kumanovo`;
    if (previousPath.current !== pathname) {
      mainRef.current?.scrollTo(0, 0);
      mainRef.current?.focus();
    }
    previousPath.current = pathname;
  }, [pathname, t]);
  return <div className="flex h-dvh flex-col overflow-hidden bg-ink"><a href="#main-content" className="sr-only z-50 bg-cream p-3 text-ink focus:not-sr-only focus:absolute focus:top-2 focus:left-2">Skip to content</a><Intro/><Header/><main ref={mainRef} id="main-content" tabIndex={-1} className={`relative min-h-0 flex-1 ${pathname === '/' ? 'overflow-hidden' : pathname === '/menu' ? 'menu-viewport menu-scroll overflow-y-auto' : 'menu-scroll overflow-y-auto'}`}>{children}</main><Footer/></div>;
}
