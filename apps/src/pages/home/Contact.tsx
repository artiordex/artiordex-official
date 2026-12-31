/*
=============================================================================
파일명: Contact.tsx
경로: apps/src/pages/home/Contact.tsx
목적: 이메일 문의와 주소 복사, 도입 안내 및 공통 하단 탐색을 제공함
작성자: AI전략팀
작성일: 2026-12-25
수정일: 2026-12-26
=============================================================================
*/
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { contactEmail } from './catalog';
import { sitePages, useSite } from './site';
import { Brand, Icon } from './ui';

import type { Messages } from '@/i18n';

export function ContactBand({ t }: { t: Messages }) {
  return (
    <section className="contact-band" id="contact">
      <div className="wrap">
        <div>
          <h2>{t.contact.title}</h2>
          <p>{t.contact.description}</p>
        </div>
        <Link className="pill primary white" to="/contact">
          {t.contact.action}
          <Icon name="right" size={18} />
        </Link>
      </div>
    </section>
  );
}

export function ContactPage() {
  const { t } = useSite();
  const [status, setStatus] = useState<'copied' | 'manual' | null>(null);
  useEffect(() => {
    if (!status) return;
    const timeout = window.setTimeout(() => setStatus(null), 3000);
    return () => clearTimeout(timeout);
  }, [status]);
  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setStatus('copied');
    } catch {
      setStatus('manual');
    }
  };
  const faqs = [
    [t.contact.choose, t.contact.chooseAnswer],
    [t.contact.files, t.contact.filesAnswer],
    [t.contact.together, t.contact.togetherAnswer],
  ];
  return (
    <div className="wrap reading">
      <section id="email" className="email">
        <h2>{t.pages.email}</h2>
        <p>{t.contact.instructions}</p>
        <div className="address">
          <a href={`mailto:${contactEmail}`}>
            {contactEmail}
            <Icon name="diagonal" size={23} />
          </a>
          <button type="button" className="round" aria-label={t.contact.copy} onClick={copyAddress}>
            <Icon name={status === 'copied' ? 'check' : 'copy'} size={19} />
          </button>
          <span role="status">
            {status === 'copied' && t.contact.copied}
            {status === 'manual' && t.contact.copyManually}
          </span>
        </div>
      </section>
      <section id="faq">
        <h2>{t.contact.faq}</h2>
        {faqs.map(([question, answer], i) => (
          <details key={i}>
            <summary>
              {question}
              <Icon name="chevron" size={18} />
            </summary>
            <p>{answer}</p>
            {i === 2 && (
              <Link className="text-action" to="/solutions#use-case">
                {t.contact.example}
                <Icon name="right" size={18} />
              </Link>
            )}
          </details>
        ))}
      </section>
    </div>
  );
}

export function Footer({ t }: { t: Messages }) {
  const [showQuick, setShowQuick] = useState(false);
  useEffect(() => {
    const update = () => setShowQuick(window.scrollY > window.innerHeight * 0.7);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <Brand />
          <nav aria-label={t.footer.links}>
            {sitePages(t).map(({ path, label }) => (
              <Link key={path} to={path}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <div>
            <strong>{t.nav.brand}</strong>
            <a href={'mailto:' + contactEmail}>{contactEmail}</a>
            <a href="https://github.com/artiordex" target="_blank" rel="noreferrer">
              GitHub <Icon name="diagonal" size={14} />
            </a>
          </div>
          <span>
            © {new Date().getFullYear()} Artiordex. {t.footer.rights}
          </span>
        </div>
      </div>
      <nav className="quick-menu" aria-label={t.footer.quick} data-scrolled={showQuick}>
        <Link to="/contact" className="round quick-contact" aria-label={t.nav.contact}>
          <Icon name="chat" size={22} />
        </Link>
        <Link to="/solutions" className="round" aria-label={t.pages.solutions}>
          <Icon name="layers" size={22} />
        </Link>
        <Link to="#home" className="round back-top" aria-label={t.footer.top}>
          <Icon name="up" size={21} />
        </Link>
      </nav>
    </footer>
  );
}
