/*
=============================================================================
파일명: Products.tsx
경로: apps/src/pages/home/Products.tsx
목적: 주요 제품과 전체 목록에서 같은 상세 정보 및 문의 경로를 제공함
작성자: AI전략팀
작성일: 2026-12-22
수정일: 2026-12-28
=============================================================================
*/
import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import { contactEmail, type Product } from './catalog';
import { businessAreas, useSite } from './site';
import { Icon, ProductMark } from './ui';
import { Workflow } from './Workflow';

import type { Messages } from '@/i18n';

export type ProductProps = {
  t: Messages;
  products: readonly Product[];
  openProduct: (product: Product) => void;
};

export function Products({ products, openProduct, t }: ProductProps) {
  return (
    <section className="wrap products" id="products" aria-labelledby="product-title">
      <div className="section-row">
        <h2 id="product-title">{t.products.featured}</h2>
        <Link to="/solutions" className="more">
          {t.pages.catalog}
          <Icon name="right" size={18} />
        </Link>
      </div>
      <div className="featured">
        {products.slice(0, 3).map(product => (
          <button
            key={product.id}
            className={`feature feature-${product.id}`}
            type="button"
            onClick={() => openProduct(product)}
            aria-haspopup="dialog"
          >
            <span className="feature-name">{product.name}</span>
            <span className="category">{product.category}</span>
            <span className="feature-arrow">
              <Icon name="diagonal" size={19} />
            </span>
            <img
              className="feature-art"
              src={`./images/official/${product.id}.webp`}
              alt=""
              loading="lazy"
              width="910"
              height="731"
            />
          </button>
        ))}
      </div>
    </section>
  );
}

export function SolutionsPage() {
  const { t, products, openProduct } = useSite();
  const [category, setCategory] = useState('');
  const areas = businessAreas(t);
  const selected = areas.find(area => area.id === category);
  const visible = selected
    ? products.filter(product => selected.products.some(id => id === product.id))
    : products;
  return (
    <>
      <section className="wrap catalog" id="catalog" aria-labelledby="catalog-title">
        <h2 id="catalog-title">{t.pages.catalog}</h2>
        <div className="filters" role="group" aria-label={t.products.filter}>
          {[{ id: '', title: t.products.all }, ...areas].map(({ id, title }) => (
            <button type="button" key={id} onClick={() => setCategory(id)} aria-pressed={category === id}>
              {title}
            </button>
          ))}
        </div>
        <div className="solution-list">
          {visible.map(product => (
            <button
              key={product.id}
              type="button"
              onClick={() => openProduct(product)}
              aria-haspopup="dialog"
            >
              <ProductMark product={product} />
              <span>
                <strong>{product.name}</strong>
                <span>{product.category}</span>
              </span>
              <Icon name="diagonal" size={20} />
              <span className="solution-description">{product.description}</span>
            </button>
          ))}
        </div>
      </section>
      <Workflow t={t} products={products} />
    </>
  );
}

export function ProductDialog({ product, t, close }: { product: Product; t: Messages; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  const subject = t.products.inquiry(product.name);
  return (
    <dialog
      ref={dialog}
      className="product-dialog"
      aria-labelledby="detail-title"
      onCancel={close}
      onClick={event => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <article>
        <button type="button" className="round close" onClick={close} aria-label={t.products.close}>
          <Icon name="close" />
        </button>
        <div className="dialog-brand">
          <ProductMark product={product} />
          <h2 id="detail-title">{product.name}</h2>
        </div>
        <h3>{product.category}</h3>
        <p>{product.description}</p>
        <dl>
          <div>
            <dt>{t.products.input}</dt>
            <dd>{product.input}</dd>
          </div>
          <div>
            <dt>{t.products.output}</dt>
            <dd>{product.output}</dd>
          </div>
          <div>
            <dt>{t.products.example}</dt>
            <dd>{product.example}</dd>
          </div>
        </dl>
        <div className="dialog-actions">
          <a href={`mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`} className="pill primary">
            {t.products.contact} <Icon name="diagonal" size={17} />
          </a>
          {'repository' in product && (
            <a className="text-action" href={product.repository} target="_blank" rel="noreferrer">
              GitHub <Icon name="diagonal" size={16} />
            </a>
          )}
        </div>
      </article>
    </dialog>
  );
}
