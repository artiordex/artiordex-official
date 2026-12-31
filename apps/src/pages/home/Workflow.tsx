/*
=============================================================================
파일명: Workflow.tsx
경로: apps/src/pages/home/Workflow.tsx
목적: 가상 공고 한 건의 수집과 원문 대조 및 초안 작성 과정을 예시로 표시함
작성자: AI전략팀
작성일: 2026-12-22
수정일: 2026-12-28
=============================================================================
*/
import { useState } from 'react';

import type { Product } from './catalog';
import { Icon, ProductMark } from './ui';

import type { Messages } from '@/i18n';

function ExampleDocument({ stage, t }: { stage: number; t: Messages }) {
  const items = [
    [t.workflow.eligible, t.workflow.age, t.workflow.page],
    [t.workflow.period, t.workflow.dates, t.workflow.row],
    [t.workflow.budget, t.workflow.pending, t.workflow.review],
  ];
  if (stage === 0) {
    return (
      <>
        <h3>{t.workflow.notice}</h3>
        <p>{t.workflow.attached}</p>
        {[
          ['PDF', t.workflow.pdf],
          ['XLSX', t.workflow.sheet],
          ['HWP', t.workflow.form],
        ].map(([type, name]) => (
          <div key={type} className="file-row">
            <Icon name="file" />
            <strong>{name}</strong>
            <span>{type}</span>
          </div>
        ))}
      </>
    );
  }
  if (stage === 1) {
    return (
      <>
        <h3>{t.workflow.results}</h3>
        <p>{t.workflow.verified}</p>
        {items.map(([title, value, source], index) => (
          <div key={title} className="check-row">
            <strong>{title}</strong>
            <span>{value}</span>
            <span className={index === 2 ? 'pending' : ''}>{source}</span>
          </div>
        ))}
      </>
    );
  }
  return (
    <>
      <h3>{t.workflow.draft}</h3>
      <p>{t.workflow.overview}</p>
      <div className="draft-text">
        {t.workflow.applicants} <sup>[1]</sup>
        {t.workflow.timing} <sup>[2]</sup>
      </div>
      <div className="pending">{t.workflow.checkBudget}</div>
      <div className="citations">
        <span>[1] {items[0][2]}</span>
        <span>[2] {items[1][2]}</span>
      </div>
    </>
  );
}

export function Workflow({ t, products }: { t: Messages; products: readonly Product[] }) {
  const [stage, setStage] = useState(0);
  const steps = [
    [t.workflow.collect, t.workflow.collectDetails],
    [t.workflow.verify, t.workflow.verifyDetails],
    [t.workflow.write, t.workflow.writeDetails],
  ];

  return (
    <section id="use-case" className="case-section" aria-labelledby="case-title">
      <div className="wrap case-layout">
        <div>
          <span className="eyebrow">{t.pages.useCase}</span>
          <h2 id="case-title">
            {t.workflow.titleStart} <br />
            {t.workflow.titleEnd}
          </h2>
          <div className="steps" role="group" aria-label={t.workflow.steps}>
            {steps.map(([name, description], index) => (
              <button
                key={name}
                type="button"
                aria-pressed={index === stage}
                onClick={() => setStage(index)}
                aria-controls="example-document"
              >
                <span className="step-number">0{index + 1}</span>
                <strong>{name}</strong>
                <Icon name={index === stage ? 'right' : 'chevron'} size={19} />
                {index === stage && <span className="step-description">{description}</span>}
              </button>
            ))}
          </div>
          <p className="mobile-step" aria-live="polite">
            {steps[stage][1]}
          </p>
        </div>
        <div className="case-display" id="example-document" aria-live="polite">
          <div className="paper" key={stage}>
            <div className="paper-top">
              <ProductMark product={products[stage]} />
              <strong>{products[stage].name}</strong>
              <span>{t.workflow.sample}</span>
            </div>
            <div className="paper-body">
              <ExampleDocument stage={stage} t={t} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
