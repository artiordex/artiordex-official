/*
=============================================================================
파일명: page.tsx
경로: apps/src/pages/home/page.tsx
목적: 회사의 사업분야, 대표 솔루션, 활용 사례 및 소식을 안내함
작성자: AI전략팀
작성일: 2025-11-16
수정일: 2026-12-27
=============================================================================
*/
import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';

import { BusinessPreview } from './Company';
import { HomeInsights, NewsList } from './News';
import { Products } from './Products';
import { Showcase } from './Showcase';
import { useSite } from './site';
import { Icon, ProductMark } from './ui';
import { Workflow } from './Workflow';

const Film = lazy(() => import('./film/BrandFilm'));
const previewParams = new URLSearchParams(window.location.search);
const previewStyle = previewParams.get('style');
const showcase = previewStyle === 'classic' || previewStyle === 'studio';
const kinetic = !['classic', 'studio', 'film', 'owl', 'dust', 'decision', 'cinema'].includes(
  previewStyle ?? '',
);
const previewStart = Number(previewParams.get('start'));

export default function HomePage() {
  const site = useSite();
  const { t, products, suspended } = site;
  return (
    <>
      {!showcase ? (
        <Suspense fallback={<div style={{ minHeight: '90svh' }} />}>
          <Film
            kinetic={kinetic}
            t={t}
            suspended={suspended}
            owl={previewStyle === 'owl'}
            dust={previewStyle === 'dust'}
            decision={previewStyle === 'decision'}
            cinema={previewStyle === 'cinema'}
            photoCut={previewParams.get('cut') === 'photo'}
            start={previewStart}
          />
        </Suspense>
      ) : (
        <Showcase t={t} suspended={suspended} />
      )}
      <section className="wrap product-ribbon" aria-label={t.home.explore}>
        {products.map((product) => (
          <button
            type="button"
            key={product.id}
            aria-haspopup="dialog"
            onClick={() => site.openProduct(product)}
          >
            <ProductMark product={product} />
            {product.name}
          </button>
        ))}
      </section>
      <Workflow t={t} products={products} />
      <Products {...site} />
      <BusinessPreview />
      <HomeInsights />
      <section className="wrap home-news" aria-labelledby="news-title">
        <div>
          <h2 id="news-title">{t.home.news}</h2>
          <Link className="text-action" to="/news">
            {t.home.allNews}
            <Icon name="right" size={18} />
          </Link>
        </div>
        <NewsList />
      </section>
    </>
  );
}
