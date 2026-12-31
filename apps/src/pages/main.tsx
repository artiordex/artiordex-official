/*
=============================================================================
파일명: main.tsx
경로: apps/src/pages/main.tsx
목적: 공식 사이트의 공통 탐색, 제목, 언어 및 솔루션 상세 창을 관리함
작성자: AI전략팀
작성일: 2025-11-17
수정일: 2026-12-28
=============================================================================
*/
import { useEffect, useLayoutEffect, useState } from 'react';
import { Link, Navigate, Outlet, useLocation } from 'react-router-dom';

import { getProducts, type Product } from './home/catalog';
import { ContactBand, Footer } from './home/Contact';
import { CursorRing } from './home/CursorRing';
import { Navigation } from './home/Navigation';
import { ProductDialog } from './home/Products';
import { sitePages, type SitePage } from './home/site';
import { Icon } from './home/ui';

import { languages, type Language, type Messages } from '@/i18n';

const languageKey = 'artiordex-language';

function readLanguage(): Language {
  try {
    const saved = localStorage.getItem(languageKey);
    return languages.find(item => item.code === saved) ?? languages[0];
  } catch {
    return languages[0];
  }
}

function Banner({ page, t }: { page: SitePage; t: Messages }) {
  return (
    <div className="sub-banner">
      <svg
        className="ribbons"
        key={page.path}
        viewBox="0 0 1600 360"
        preserveAspectRatio="none"
        aria-hidden="true"
        fill="none"
      >
        <defs>
          <linearGradient id="ribbon-colors">
            <stop stopColor="#73fff6" />
            <stop offset=".28" stopColor="#477cff" stopOpacity=".25" />
            <stop offset=".52" stopColor="#5579ff" stopOpacity="0" />
            <stop offset=".78" stopColor="#8586ff" stopOpacity=".65" />
            <stop offset="1" stopColor="#b596ff" />
          </linearGradient>
        </defs>
        {Array.from({ length: 32 }, (_, i) => (
          <path
            key={i}
            d={`M-10 ${70 + i * 9} C330 ${650 - i * 16} 345 ${-210 + i * 4} 790 195 S1240 ${545 - i * 20} 1610 ${16 + i * 10}`}
            stroke="url(#ribbon-colors)"
            pathLength="1"
            strokeOpacity={0.18 + (i % 6 === 0 ? 0.32 : 0)}
            style={{ animationDelay: i * 25 + 'ms' }}
          />
        ))}
      </svg>
      <div className="wrap">
        <h1>{page.label}</h1>
        <p>{page.description}</p>
        <nav aria-label={t.nav.breadcrumb}>
          <Link to="/" aria-label={t.nav.home}>
            <Icon name="home" size={17} />
          </Link>
          <Icon name="next" size={13} />
          <Link to={page.path}>{page.label}</Link>
        </nav>
      </div>
    </div>
  );
}

export default function MainPage() {
  const [language, setLanguage] = useState(readLanguage);
  const [selected, openProduct] = useState<Product | null>(null);
  const t = language.messages;
  const products = getProducts(t);
  const location = useLocation();
  const page = sitePages(t).find(item => location.pathname.split('/')[1] === item.path.slice(1));
  const title = page ? page.label + ' | ' + t.nav.brand : t.nav.title;

  const description = page?.description ?? t.meta.description;
  useLayoutEffect(() => {
    document.documentElement.lang = language.tag;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    document.title = title;
  }, [language, title, description]);

  useEffect(() => {
    try {
      localStorage.setItem(languageKey, language.code);
    } catch {
      // 저장소 사용이 제한된 브라우저에서는 현재 탭에서만 언어를 적용함
    }
  }, [language]);

  useLayoutEffect(() => {
    openProduct(null);
    const section = document.getElementById(location.hash.slice(1));
    const destination = section ?? document.getElementById('home');
    if (!destination) return;
    if (location.key !== 'default' || section) {
      if (destination.tabIndex < 0) destination.tabIndex = -1;
      destination.focus({ preventScroll: true });
    }
    if (section) section.scrollIntoView({ block: 'start' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location]);

  if (location.pathname === '/' && (location.hash === '#company' || location.hash === '#technology')) {
    return <Navigate replace to={'/' + location.hash.slice(1)} />;
  }

  return (
    <>
      <Link className="skip" to="#home">
        {t.nav.skip}
      </Link>
      <Navigation {...{ t, language }} selectLanguage={setLanguage} />
      <main id="home" className={page ? 'sub-page' : undefined}>
        {page && <Banner page={page} t={t} />}
        <Outlet context={{ t, products, openProduct, suspended: !!selected }} />
        {page?.path !== '/contact' && <ContactBand t={t} />}
      </main>
      <Footer t={t} />
      <CursorRing />
      {selected && <ProductDialog product={selected} t={t} close={() => openProduct(null)} />}
    </>
  );
}
