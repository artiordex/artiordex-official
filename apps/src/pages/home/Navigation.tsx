/*
=============================================================================
파일명: Navigation.tsx
경로: apps/src/pages/home/Navigation.tsx
목적: 사업별 메가 메뉴와 모바일 탐색 및 언어 선택을 제공함
작성자: AI전략팀
작성일: 2026-12-22
수정일: 2026-12-25
=============================================================================
*/
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

import { sitePages } from './site';
import { Brand, Icon } from './ui';

import { languages, type Language, type Messages } from '@/i18n';

type NavigationProps = {
  t: Messages;
  language: Language;
  selectLanguage: (language: Language) => void;
};

export function Navigation({ t, language, selectLanguage }: NavigationProps) {
  const [panel, setPanel] = useState<'hover' | 'all' | 'language' | null>(null);
  const [scrolled, setScrolled] = useState(window.scrollY > 28);
  const [openGroup, setOpenGroup] = useState('');
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const languageButton = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const pages = sitePages(t).filter(page => page.path !== '/contact');
  const expanded = panel === 'hover' || panel === 'all';
  const close = () => setPanel(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    close();
    setOpenGroup('');
  }, [location]);

  useEffect(() => {
    if (!panel) return;
    const outside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (panel === 'language') languageButton.current?.focus();
      else if (panel === 'all') toggle.current?.focus();
      close();
    };
    const mobile = matchMedia('(max-width: 1024px)');
    mobile.addEventListener('change', close);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    return () => {
      mobile.removeEventListener('change', close);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [panel]);

  return (
    <>
      {expanded && <div className="menu-shade" aria-hidden="true" />}
      <header
        ref={header}
        className={location.pathname === '/' && !scrolled && !expanded ? 'header transparent' : 'header'}
        onPointerLeave={() => {
          if (panel === 'hover') close();
        }}
      >
        <div className="wide header-inner">
          <Brand onClick={close} />
          <nav className="desktop-nav" aria-label={t.nav.main}>
            {pages.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                onClick={close}
                aria-current={location.pathname.startsWith(path) ? 'page' : undefined}
                onPointerEnter={event => {
                  if (event.pointerType === 'mouse' && panel !== 'all') setPanel('hover');
                }}
                onKeyDown={event => {
                  if (event.key !== 'ArrowDown') return;
                  event.preventDefault();
                  setPanel('all');
                  requestAnimationFrame(() => document.getElementById('group' + path)?.focus());
                }}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="nav-actions">
            <div className="language">
              <button
                type="button"
                ref={languageButton}
                aria-label={t.nav.language}
                aria-controls="languages"
                aria-expanded={panel === 'language'}
                onClick={() => setPanel(panel === 'language' ? null : 'language')}
              >
                <Icon name="globe" size={18} />
                <span>{language.code.toUpperCase()}</span>
                <Icon name="chevron" size={12} />
              </button>
              <div id="languages" hidden={panel !== 'language'}>
                {languages.map(option => (
                  <button
                    key={option.code}
                    type="button"
                    lang={option.tag}
                    aria-pressed={language.code === option.code}
                    onClick={() => {
                      selectLanguage(option);
                      close();
                      languageButton.current?.focus();
                    }}
                  >
                    {option.label}
                    {option.code === language.code && <Icon name="check" size={15} />}
                  </button>
                ))}
              </div>
            </div>
            <Link className="pill inquiry" to="/contact" onClick={close}>
              {t.nav.contact}
            </Link>
            <button
              ref={toggle}
              className="menu-button"
              aria-controls="all-menu"
              aria-expanded={expanded}
              aria-label={expanded ? t.nav.close : t.nav.open}
              type="button"
              onClick={() => setPanel(expanded ? null : 'all')}
            >
              <Icon name={expanded ? 'close' : 'menu'} size={24} />
            </button>
          </div>
        </div>
        <nav className="menu-panel" id="all-menu" aria-label={t.nav.all} hidden={!expanded}>
          <div className="wide menu-columns">
            {pages.map(({ path, label, links }) => (
              <div key={path} className={openGroup === path ? 'group opened' : 'group'}>
                <div>
                  <Link id={'group' + path} to={path} onClick={close}>
                    {label}
                    <Icon name="right" size={17} />
                  </Link>
                  <button
                    type="button"
                    aria-label={t.nav.submenu(label)}
                    aria-expanded={openGroup === path}
                    aria-controls={'sub' + path}
                    onClick={() => setOpenGroup(openGroup === path ? '' : path)}
                  >
                    <Icon name={openGroup === path ? 'minus' : 'plus'} size={20} />
                  </button>
                </div>
                <ul id={'sub' + path}>
                  {links.map(([id, name]) => (
                    <li key={id}>
                      <Link to={path + '#' + id} onClick={close}>
                        {name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>
      </header>
    </>
  );
}
