/*
=============================================================================
파일명: News.tsx
경로: apps/src/pages/home/News.tsx
목적: 업무별 인사이트와 회사 소식의 목록 및 상세 페이지를 제공함
작성자: AI전략팀
작성일: 2026-12-25
수정일: 2026-12-28
=============================================================================
*/
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';

import { useSite } from './site';
import { Icon } from './ui';

import type { Messages } from '@/i18n';

function updates(t: Messages) {
  return [
    {
      slug: 'site',
      title: t.news.siteTitle,
      paragraphs: [t.news.siteIntro, t.news.siteDetails],
      target: '/solutions',
      action: t.news.solutions,
    },
    {
      slug: 'identity',
      title: t.news.owlTitle,
      paragraphs: [t.news.owlIntro, t.news.owlDetails],
      target: '/company#identity',
      action: t.news.identity,
    },
  ];
}

function insights(t: Messages) {
  return [
    {
      slug: 'grant' as const,
      group: 'guides',
      label: t.news.guide,
      image: 'kpick',
      title: t.grant.title,
      paragraphs: [t.grant.first, t.grant.second, t.grant.third],
      target: '/solutions#use-case',
      action: t.grant.action,
    },
    {
      slug: 'units' as const,
      group: 'checks',
      label: t.insights.checks,
      image: 'kdq',
      title: t.units.title,
      paragraphs: [t.units.first, t.units.second, t.units.third],
      target: '/technology#verification',
      action: t.pages.verification,
    },
    {
      slug: 'handoff' as const,
      group: 'workflows',
      label: t.insights.workflows,
      image: 'kdoc',
      title: t.handoff.title,
      paragraphs: [t.handoff.first, t.handoff.second, t.handoff.third],
      target: '/technology#agents',
      action: t.pages.agents,
    },
  ];
}

function InsightGrid({ compact = false }: { compact?: boolean }) {
  const { t } = useSite();
  const Heading = compact ? 'h3' : 'h2';
  return (
    <div className="insight-grid">
      {insights(t).map(item => (
        <Link key={item.slug} id={compact ? undefined : item.group} to={'/insights/' + item.slug}>
          {!compact && (
            <div className={'insight-image feature-' + item.image}>
              <img src={`./images/official/${item.image}.webp`} width="910" height="731" alt="" />
            </div>
          )}
          <span>
            {item.label}
            <Icon name="right" size={18} />
          </span>
          <Heading>{item.title}</Heading>
          {!compact && <p>{item.paragraphs[0]}</p>}
        </Link>
      ))}
    </div>
  );
}

export function InsightsPage() {
  return (
    <div className="wrap insights-index">
      <InsightGrid />
    </div>
  );
}

export function HomeInsights() {
  const { t } = useSite();
  return (
    <section className="wrap home-insights" aria-labelledby="insights-title">
      <div className="section-row">
        <h2 id="insights-title">{t.insights.title}</h2>
        <Link to="/insights" className="more">
          {t.insights.all}
          <Icon name="right" size={18} />
        </Link>
      </div>
      <InsightGrid compact />
    </section>
  );
}

export function NewsList() {
  const { t } = useSite();
  return (
    <div className="news-list">
      {updates(t).map(item => (
        <Link key={item.slug} to={'/news/' + item.slug}>
          <span>{item.slug === 'identity' ? t.news.identity : t.news.update}</span>
          <strong>{item.title}</strong>
          <Icon name="right" />
        </Link>
      ))}
    </div>
  );
}

export function NewsPage() {
  const { t } = useSite();
  const { hash } = useLocation();
  if (hash === '#guides') return <Navigate replace to="/insights#guides" />;
  return (
    <div className="wrap reading news-index">
      <section id="updates">
        <h2>{t.pages.updates}</h2>
        <NewsList />
      </section>
    </div>
  );
}

export function ArticlePage({ section }: { section: 'news' | 'insights' }) {
  const { t } = useSite();
  const { slug } = useParams();
  const articles = section === 'news' ? updates(t) : insights(t);
  const item = articles.find(article => article.slug === slug);
  if (!item) return <Navigate to={'/' + section} replace />;
  return (
    <article className="wrap reading article">
      <h2>{item.title}</h2>
      {item.slug === 'identity' && <img src="./images/artiordex-owl.svg" width="120" height="120" alt="" />}
      {item.paragraphs.map(text => (
        <p key={text}>{text}</p>
      ))}
      <Link className="text-action" to={item.target}>
        {item.action}
        <Icon name="right" size={18} />
      </Link>
      <div>
        <Link to={'/' + section} className="more">
          {t.news.back}
        </Link>
      </div>
    </article>
  );
}
