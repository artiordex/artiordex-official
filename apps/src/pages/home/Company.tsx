/*
=============================================================================
파일명: Company.tsx
경로: apps/src/pages/home/Company.tsx
목적: 회사의 개발 원칙과 사업분야별 활용 예시 및 핵심기술을 설명함
작성자: AI전략팀
작성일: 2026-12-25
수정일: 2026-12-28
=============================================================================
*/
import { useState } from 'react';
import { Link } from 'react-router-dom';

import { businessAreas, useSite } from './site';
import { Icon, ProductMark } from './ui';

type AreaScene = ReturnType<typeof businessAreas>[number]['image'];

function AreaImage({ scene }: { scene: AreaScene }) {
  return (
    <img
      className={`area-art art-${scene}`}
      src={`./images/official/kinetic/${scene}.webp`}
      alt=""
      loading="lazy"
    />
  );
}

export function BusinessPreview() {
  const { t } = useSite();
  const areas = businessAreas(t);
  const [active, setActive] = useState(0);
  const area = areas[active];
  return (
    <section className="business-preview" id="business" aria-labelledby="business-title">
      <div className="wrap">
        <div className="section-row">
          <h2 id="business-title">{t.company.areas}</h2>
          <Link to="/business" className="more">
            {t.company.more}
            <Icon name="right" size={18} />
          </Link>
        </div>
        <div className="business-panel">
          <AreaImage key={area.id} scene={area.image} />
          <div>
            {areas.map((item, i) => (
              <article key={item.id}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={i === active}
                    aria-disabled={i === active}
                    aria-controls={'description-' + item.id}
                    onClick={() => setActive(i)}
                  >
                    <span>0{i + 1}</span>
                    {item.title}
                    <Icon name={i === active ? 'minus' : 'plus'} size={22} />
                  </button>
                </h3>
                <div id={'description-' + item.id} hidden={i !== active}>
                  <p>{item.description}</p>
                  <Link className="text-action" to={'/business#' + item.id}>
                    {t.company.related}
                    <Icon name="right" size={17} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CompanyPage() {
  const { t } = useSite();
  const principles = [
    [t.company.source, t.company.sourceText],
    [t.company.compare, t.company.compareText],
    [t.company.control, t.company.controlText],
  ];
  return (
    <>
      <section className="wrap about-block" id="overview">
        <div>
          <span className="eyebrow">{t.pages.overview}</span>
          <h2>{t.company.title}</h2>
          <p>{t.company.mission}</p>
          <p>{t.company.purpose}</p>
          <Link to="/business" className="text-action">
            {t.company.business} <Icon name="right" size={18} />
          </Link>
        </div>
        <AreaImage scene="connect-front" />
      </section>
      <section id="principles" className="principles">
        <div className="wrap">
          <h2>{t.pages.principles}</h2>
          <div>
            {principles.map(([name, description], i) => (
              <article key={i}>
                <span>0{i + 1}</span>
                <h3>{name}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap about-block identity" id="identity">
        <div>
          <h2>{t.pages.identity}</h2>
          <p>{t.company.owl}</p>
          <Link to="/news/identity" className="text-action">
            {t.company.brand}
            <Icon name="right" size={18} />
          </Link>
        </div>
        <div className="brand-display">
          <img src="./images/artiordex-owl.svg" alt="" /> Artiordex
        </div>
      </section>
    </>
  );
}

export function BusinessPage() {
  const { t, products, openProduct } = useSite();
  return (
    <div className="wrap detail-rows">
      {businessAreas(t).map((area, i) => (
        <section key={area.id} className="about-block" id={area.id}>
          <AreaImage scene={area.image} />
          <div>
            <span className="eyebrow">0{i + 1}</span>
            <h2>{area.title}</h2>
            <p>{area.description}</p>
            <p>
              <b>{t.products.example}</b> {area.example}
            </p>
            <div className="related">
              {area.products.map(id => {
                const product = products.find(item => item.id === id)!;
                return (
                  <button key={id} type="button" onClick={() => openProduct(product)} aria-haspopup="dialog">
                    <ProductMark product={product} />
                    {product.name}
                    <Icon name="diagonal" size={14} />
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

// 투명 WebM을 지원하지 않는 환경에서는 배경이 검게 보이지 않도록 정지 이미지를 유지함
function RingMotion() {
  const [ready, setReady] = useState(false);
  return (
    <video
      className={ready ? 'is-ready' : ''}
      muted
      loop
      playsInline
      autoPlay
      src="./images/official/ring.webm"
      onLoadedData={event => {
        const video = event.currentTarget;
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 1;
        const context = canvas.getContext('2d');
        context?.drawImage(video, 0, 0);
        if (context?.getImageData(0, 0, 1, 1).data[3] === 0) setReady(true);
        else video.pause();
      }}
      onError={() => setReady(false)}
    />
  );
}

export function TechnologyPage() {
  const [playing, setPlaying] = useState(false);
  const { t } = useSite();
  const technologies = [
    {
      id: 'analysis',
      image: 'deck',
      title: t.pages.analysis,
      body: t.technology.analysis,
      example: t.technology.analysisExample,
    },
    {
      id: 'verification',
      image: 'wave',
      title: t.pages.verification,
      body: t.technology.verification,
      example: t.technology.verificationExample,
    },
    {
      id: 'agents',
      image: 'ring',
      title: t.pages.agents,
      body: t.technology.agents,
      example: t.technology.agentsExample,
    },
  ] as const;
  return (
    <div className="wrap detail-rows technical">
      {technologies.map((item, i) => (
        <section id={item.id} key={item.id} className="about-block">
          <div className="technology-art">
            {item.image === 'ring' && playing && <RingMotion />}
            <img src={`./images/official/${item.image}.webp`} alt="" />
            {item.id === 'agents' && (
              <button
                type="button"
                aria-pressed={playing}
                aria-label={playing ? t.technology.stop : t.technology.play}
                className="round"
                onClick={() => setPlaying(!playing)}
              >
                <Icon name={playing ? 'pause' : 'play'} size={16} />
              </button>
            )}
          </div>
          <div>
            <span className="eyebrow">0{i + 1}</span>
            <h2>{item.title}</h2>
            <p>{item.body}</p>
            <p>{item.example}</p>
            <Link className="text-action" to="/solutions#use-case">
              {t.technology.example}
              <Icon name="right" size={18} />
            </Link>
          </div>
        </section>
      ))}
    </div>
  );
}
