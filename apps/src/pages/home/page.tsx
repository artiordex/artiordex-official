/*
=============================================================================
파일명: page.tsx
경로: apps/src/pages/home/page.tsx
목적: Artiordex 공식 사이트의 브랜드·업무 흐름·제품을 안내함
작성자: AI전략팀
작성일: 2025-11-16
수정일: 2026-12-20
=============================================================================
*/
import { useState } from "react";

type Stage = "collect" | "check" | "compose";

const stages: { id: Stage; number: string; name: string; product: string; title: string; body: string }[] = [
  {
    id: "collect",
    number: "01",
    name: "자료 모으기",
    product: "Kpick",
    title: "공고 원문과 첨부를 모읍니다",
    body: "공식 URL, 본문, 첨부 서식을 출처와 함께 묶습니다",
  },
  {
    id: "check",
    number: "02",
    name: "근거 확인",
    product: "KDQ",
    title: "신청 자격과 기간을 대조합니다",
    body: "공고 본문과 첨부 표를 비교해 확인할 항목을 남깁니다",
  },
  {
    id: "compose",
    number: "03",
    name: "초안 만들기",
    product: "Kdoc",
    title: "확인한 사실로 초안을 구성합니다",
    body: "확인한 두 항목은 인용하고 예산은 검토 대상으로 남깁니다",
  },
];

const products = [
  { id: "kpick", lane: "01", name: "Kpick", detail: "웹 자료 수집", mark: "kpick.svg", purpose: "공개 웹 자료와 첨부파일을 원문 주소에 묶어 보관합니다", blurb: "공고 페이지, 본문, 내려받은 서식을 한 건의 출처 기록으로 모읍니다", input: "공개 URL · 검색 조건", output: "원문 목록 · 첨부 · 출처", example: ["공고문 원문", "지원사업 안내", "첨부 파일 목록"] },
  { id: "kdata", lane: "01", name: "Kdata", detail: "데이터 준비", mark: "kdata.png", purpose: "분석 전에 표의 형식과 열 이름을 정리합니다", blurb: "CSV·Excel·JSON의 열과 값 상태를 확인해 분석 가능한 표로 정리합니다", input: "CSV · Excel · JSON", output: "정리된 데이터 · 진단 자료", example: ["파일 형식 확인", "열 이름 정리", "분석용 데이터셋"] },
  { id: "kgraph", lane: "01", name: "Kgraph", detail: "공공데이터 관계 탐색", mark: "kgraph.svg", purpose: "기관·사업·공공데이터의 연결 관계를 보여줍니다", blurb: "기관이나 주제에서 출발해 관련 지원사업과 공개 자료를 따라갑니다", input: "공공데이터 목록 · 관계", output: "연결된 기관·주제·자료", example: ["기관", "지원사업", "관련 데이터"] },
  { id: "kdq", lane: "02", name: "KDQ", detail: "데이터 품질 진단", mark: "kdq.svg", purpose: "문서의 표 구조와 추출 내용을 원문과 대조합니다", blurb: "표·문단·항목별 확인 결과와 원문에서 다시 볼 위치를 남깁니다", input: "비정형·반정형 자료", output: "검사 항목 · 근거 위치", example: ["표 구조 보존", "추출 텍스트 대조", "확인 필요 항목"] },
  { id: "kmcp", lane: "02", name: "KMCP", detail: "API·도구 연결", mark: "kmcp.svg", purpose: "공공 API와 로컬 도구를 업무 범위에 맞게 연결합니다", blurb: "허용한 API와 프로젝트 도구만 선택해 호출하고 응답을 확인합니다", input: "공공 API · MCP 도구", output: "검증된 도구 호출 · 응답", example: ["공공 API", "로컬 검색", "허용된 업무 도구"], repoHref: "https://github.com/artiordex/mcp-stack" },
  { id: "kdoc", lane: "03", name: "Kdoc", detail: "문서 작성·검토", mark: "kdoc.svg", purpose: "확인한 근거를 지정 서식의 문서 초안에 연결합니다", blurb: "사업계획서의 항목마다 근거 자료와 추가 확인 사항을 붙입니다", input: "서식 · 근거 · 검토 항목", output: "편집 가능한 문서 초안", example: ["문제 인식", "실현 가능성", "근거와 확인 사항"] },
  { id: "kflow", lane: "03", name: "Kflow", detail: "업무·에이전트 실행", mark: "kflow.svg", purpose: "업무를 단계로 나누고 실행·검수·승인을 기록합니다", blurb: "조사, 초안 작성, 독립 검수, 사람 승인으로 이어지는 순서를 관리합니다", input: "업무 단계 · 담당 · 기준", output: "실행 이력 · 검수 결과", example: ["자료 조사", "독립 검수", "사람의 최종 승인"] },
  { id: "kmotion", lane: "03", name: "Kmotion", detail: "영상 제작·편집", mark: "kmotion.svg", purpose: "대본과 시각 자료를 편집 가능한 영상 흐름으로 구성합니다", blurb: "장면별 메시지, 시각 자산, 길이를 타임라인으로 정리합니다", input: "대본 · 자산 · 장면", output: "편집 가능한 영상 프로젝트", example: ["장면 구성", "시각 자료", "편집 타임라인"] },
] as const;

const productLanes = [
  {
    number: "01",
    title: "자료를 모으고 구조화",
    products: ["kpick", "kdata", "kgraph"],
  },
  {
    number: "02",
    title: "근거를 검토하고 연결",
    products: ["kdq", "kmcp"],
  },
  {
    number: "03",
    title: "업무 결과로 다시 사용",
    products: ["kdoc", "kflow", "kmotion"],
  },
];

function OwlMark() {
  return (
    <span className="site-owl" aria-hidden="true">
      <img src="./images/artiordex-owl.svg" alt="" />
    </span>
  );
}

function ProductMark({ file, name }: { file: string; name: string }) {
  return <img className="site-product-mark" src={`./images/products/${file}`} alt={`${name} 로고`} loading="lazy" />;
}

type ProductInfo = (typeof products)[number];

function ProductPreview({ product }: { product: ProductInfo }) {
  if (product.id === "kpick") {
    return <div className="preview-source-list">{product.example.map((item, index) => <div key={item}><span>0{index + 1}</span><b>{item}</b><i>출처 연결</i></div>)}</div>;
  }
  if (product.id === "kdata") {
    return <div className="preview-data-table"><div><b>항목</b><b>정리 상태</b></div>{product.example.map((item) => <div key={item}><span>{item}</span><i>확인</i></div>)}</div>;
  }
  if (product.id === "kgraph") {
    return <div className="preview-graph"><span>기관</span><i /><b>사업</b><i /><span>데이터</span><small>주제와 관계를 따라 연결된 자료를 찾습니다</small></div>;
  }
  if (product.id === "kdq") {
    return <div className="preview-checks">{product.example.map((item, index) => <div key={item}><span>{index === 2 ? "!" : "✓"}</span><b>{item}</b><small>{index === 2 ? "검토" : "확인"}</small></div>)}</div>;
  }
  if (product.id === "kmcp") {
    return <div className="preview-tools">{product.example.map((item, index) => <div key={item}><span>0{index + 1}</span><b>{item}</b><i>연결 범위 확인</i></div>)}</div>;
  }
  if (product.id === "kdoc") {
    return <div className="preview-document"><strong>사업계획서 초안</strong>{product.example.map((item, index) => <div key={item}><span>0{index + 1}</span><b>{item}</b><i /></div>)}<small>[1] 출처 · 원문 위치 연결</small></div>;
  }
  if (product.id === "kflow") {
    return <div className="preview-flow">{product.example.map((item, index) => <div key={item}><span>{index + 1}</span><b>{item}</b>{index < product.example.length - 1 && <i />}</div>)}</div>;
  }
  return <div className="preview-timeline">{product.example.map((item, index) => <div key={item}><span>00:{String(index * 8).padStart(2, "0")}</span><i /><b>{item}</b></div>)}</div>;
}

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      <path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CollectionScene() {
  return (
    <div className="scene-paper scene-collection">
      <div className="scene-file-icon">PDF</div>
      <div className="scene-file-copy">
        <strong>사업 지원 공고.pdf</strong>
        <span>공식 누리집 · 원문 연결</span>
      </div>
      <span className="scene-status"><i />출처 저장</span>
      <div className="scene-file-lines"><i /><i /><i /></div>
      <div className="scene-source-row"><span>본문</span><span>첨부 표 02</span><span>공고 URL</span></div>
    </div>
  );
}

function QualityScene() {
  return (
    <div className="scene-paper scene-quality">
      <div className="scene-table-head"><span>확인 항목</span><span>원문 대조</span><span>상태</span></div>
      <div className="scene-table-row"><span>신청 자격</span><span>공고문 3쪽</span><b className="ok">확인</b></div>
      <div className="scene-table-row"><span>지원 기간</span><span>첨부 표 2행</span><b className="ok">확인</b></div>
      <div className="scene-table-row"><span>예산 기준</span><span>세부 지침</span><b className="review">검토</b></div>
      <div className="scene-quality-note"><span className="note-dot" /> 확인이 필요한 항목은 근거 위치와 함께 표시됩니다</div>
    </div>
  );
}

function DocumentScene() {
  return (
    <div className="scene-paper scene-document">
      <div className="scene-doc-toolbar"><span>문서 초안</span><span>근거 2건</span></div>
      <div className="scene-doc-title">사업계획서 초안</div>
      <div className="scene-doc-section"><b>01</b><span><strong>신청 자격 [1]</strong><i /></span></div>
      <div className="scene-doc-section"><b>02</b><span><strong>지원 기간 [2]</strong><i /></span></div>
      <div className="scene-doc-section"><b>03</b><span><strong>예산 기준 · 검토 필요</strong><i /></span></div>
      <div className="scene-doc-cites"><span>[1] 공고문 3쪽</span><span>[2] 첨부 표 2행</span><em>근거 연결</em></div>
    </div>
  );
}

function WorkflowDemo() {
  const [activeStage, setActiveStage] = useState<Stage>("collect");
  const selected = stages.find((stage) => stage.id === activeStage) ?? stages[0];

  return (
    <div className="workflow-demo" aria-label="자료 처리 흐름 예시">
      <div className="demo-topline">
        <span className="demo-live-dot" />
        <span>사업계획서 작성</span>
        <span className="demo-example">가상 공고 예시</span>
      </div>

      <div className="demo-tabs" role="group" aria-label="업무 단계">
        {stages.map((stage) => (
          <button
            key={stage.id}
            type="button"
            aria-pressed={activeStage === stage.id}
            className={activeStage === stage.id ? "is-active" : ""}
            onClick={() => setActiveStage(stage.id)}
          >
            <span>{stage.number}</span>{stage.name}
          </button>
        ))}
      </div>

      <div className={`demo-canvas is-${activeStage}`}>
        <div className="demo-orbit demo-orbit-one" />
        <div className="demo-orbit demo-orbit-two" />
        <svg className="demo-connectors" viewBox="0 0 650 300" preserveAspectRatio="none" aria-hidden="true">
          <path d="M115 143 C185 143 190 143 252 143 S355 143 425 143 S500 143 550 143" />
          <circle cx="115" cy="143" r="3" /><circle cx="252" cy="143" r="3" />
          <circle cx="425" cy="143" r="3" /><circle cx="550" cy="143" r="3" />
        </svg>
        <div className="demo-node demo-node-source">
          <span className="node-index">A</span>
          <span>공식 자료</span>
          <small>원문 · 첨부 · URL</small>
        </div>
        <div className="demo-node demo-node-knowledge">
          <span className="node-core"><OwlMark /></span>
          <span>검토 기록</span>
          <small>출처와 검토 이력</small>
        </div>
        <div className="demo-node demo-node-output">
          <span className="node-index">B</span>
          <span>업무 결과</span>
          <small>문서 · 데이터 · 영상</small>
        </div>
        <div className="demo-artifact" key={activeStage}>
          {activeStage === "collect" && <CollectionScene />}
          {activeStage === "check" && <QualityScene />}
          {activeStage === "compose" && <DocumentScene />}
        </div>
        <div className="demo-product-pill">
          <ProductMark file={`${selected.product.toLowerCase()}.svg`} name={selected.product} />
          <span><b>{selected.product}</b><small>{selected.name}</small></span>
        </div>
      </div>

      <div className="demo-caption" aria-live="polite">
        <div><span>{selected.number} / 03</span><strong>{selected.title}</strong></div>
        <p>{selected.body}</p>
      </div>
    </div>
  );
}

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ block: "start" });
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductInfo["id"]>("kpick");
  const activeProduct = products.find((product) => product.id === selectedProduct) ?? products[0];

  const navigateTo = (id: string) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <div className="arti-site">
      <header className="site-header">
        <div className="site-header-inner">
          <button type="button" className="site-brand" onClick={() => window.scrollTo({ top: 0 })} aria-label="Artiordex 맨 위로">
            <OwlMark />
            <span>ARTIORDEX</span>
          </button>
          <nav className={`site-nav ${menuOpen ? "is-open" : ""}`} aria-label="주요 메뉴">
            <button type="button" onClick={() => navigateTo("flow")}>업무 흐름</button>
            <button type="button" onClick={() => navigateTo("products")}>제품</button>
            <button type="button" onClick={() => navigateTo("principles")}>방식</button>
            <a className="site-nav-contact" href="mailto:artiordex@gmail.com?subject=Artiordex%20%EC%97%85%EB%AC%B4%20%EC%A0%81%EC%9A%A9%20%EB%AC%B8%EC%9D%98">문의하기 <ArrowUpRight /></a>
          </nav>
          <button
            type="button"
            className="site-menu-toggle"
            aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span />
          </button>
        </div>
      </header>

      <main>
        <section className="site-hero" aria-labelledby="hero-title">
          <div className="hero-grid-lines" aria-hidden="true" />
          <div className="site-container hero-layout">
            <div className="hero-copy">
              <div className="hero-eyebrow"><span /> Kpick → KDQ → Kdoc</div>
              <h1 id="hero-title">지원사업 공고에서<br /><span>근거가 있는</span><br />초안까지</h1>
              <p className="hero-lead">AI로 정리한 신청 조건을 원문과 대조하고, 확인한 근거를 사업계획서에 남깁니다.</p>
              <div className="hero-actions">
                <button type="button" className="button button-primary" onClick={() => navigateTo("flow")}>작업 흐름 보기 <span>↓</span></button>
                <a className="button button-quiet" href="mailto:artiordex@gmail.com?subject=Artiordex%20%EC%97%85%EB%AC%B4%20%EC%A0%81%EC%9A%A9%20%EB%AC%B8%EC%9D%98">업무 적용 문의 <ArrowUpRight /></a>
              </div>
              <div className="hero-note"><OwlMark /><span>세 단계를 눌러 근거가 초안에 담기는 과정을 확인하세요</span></div>
            </div>
            <WorkflowDemo />
          </div>
          <div className="hero-bottom site-container">
            <span>공고 원문</span><i /><span>자격·기간 대조</span><i /><span>근거 있는 초안</span>
          </div>
        </section>

        <section className="flow-section section-pad" id="flow" aria-labelledby="flow-title">
          <div className="site-container">
            <div className="section-heading">
              <span className="section-kicker">공고 처리 예시</span>
              <h2 id="flow-title">한 장의 공고를<br /><em>확인 가능한 초안</em>으로</h2>
              <p>첨부 서식까지 모은 뒤 신청 조건과 기간을 대조하고, 확인한 내용에 원문 위치를 붙입니다.</p>
            </div>
            <div className="flow-rail">
              <div className="flow-rail-line" aria-hidden="true"><span /></div>
              <article className="flow-step">
                <div className="flow-step-index">01</div>
                <div className="flow-step-content">
                  <span className="flow-step-label">COLLECT</span>
                  <h3>원문과 출처를 모읍니다</h3>
                  <p>공식 웹 자료, 첨부파일, 기존 업무 문서를 찾아 출처와 함께 관리합니다.</p>
                </div>
                <ProductMark file="kpick.svg" name="Kpick" />
              </article>
              <article className="flow-step">
                <div className="flow-step-index">02</div>
                <div className="flow-step-content">
                  <span className="flow-step-label">CHECK</span>
                  <h3>근거와 품질을 확인합니다</h3>
                  <p>표·문단·항목을 살피고, 확인된 내용과 추가 검토가 필요한 부분을 구분합니다.</p>
                </div>
                <ProductMark file="kdq.svg" name="KDQ" />
              </article>
              <article className="flow-step">
                <div className="flow-step-index">03</div>
                <div className="flow-step-content">
                  <span className="flow-step-label">REUSE</span>
                  <h3>검토한 지식을 결과에 씁니다</h3>
                  <p>확인한 근거를 문서 초안과 반복 업무에 연결하고, 다음 작업의 출발점으로 남깁니다.</p>
                </div>
                <ProductMark file="kdoc.svg" name="Kdoc" />
              </article>
            </div>
            <div className="flow-footnote"><span>원문</span> → <span>근거</span> → <span>검토 결과</span> → <span>재사용</span></div>
          </div>
        </section>

        <section className="products-section section-pad" id="products" aria-labelledby="products-title">
          <div className="site-container">
            <div className="products-heading">
              <div>
                <span className="section-kicker">TOOLS BY WORK</span>
                <h2 id="products-title">각 도구는 업무의<br />한 단계를 맡습니다</h2>
              </div>
              <p>각 제품은 독립적으로 쓰이면서, 필요할 때는 자료와 결과를 이어 줍니다.</p>
            </div>
            <div className="product-map">
              <div className="product-map-axis" aria-hidden="true"><span>정보</span><i /><span>판단</span><i /><span>결과</span></div>
              {productLanes.map((lane) => (
                <div className="product-lane" key={lane.number}>
                  <div className="product-lane-label">
                    <span>{lane.number}</span>
                    <strong>{lane.title}</strong>
                  </div>
                  <div className="product-lane-items">
                    {lane.products.map((productId) => {
                      const product = products.find((item) => item.id === productId);
                      if (!product) return null;
                      return (
                        <button
                          className={`product-link ${selectedProduct === product.id ? "is-selected" : ""}`}
                          type="button"
                          key={product.id}
                          aria-pressed={selectedProduct === product.id}
                          onClick={() => setSelectedProduct(product.id)}
                        >
                          <ProductMark file={product.mark} name={product.name} />
                          <span><b>{product.name}</b><small>{product.detail}</small></span>
                          <span className="product-select-indicator" aria-hidden="true">{selectedProduct === product.id ? "선택됨" : "자세히"}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            <div className="product-detail-pane" aria-live="polite" key={activeProduct.id}>
              <div className="product-detail-copy">
                <div className="product-detail-name"><ProductMark file={activeProduct.mark} name={activeProduct.name} /><span><small>{activeProduct.detail}</small><strong>{activeProduct.name}</strong></span></div>
                <h3>{activeProduct.purpose}</h3>
                <p>{activeProduct.blurb}</p>
                <div className="product-io"><div><small>INPUT</small><b>{activeProduct.input}</b></div><span>→</span><div><small>OUTPUT</small><b>{activeProduct.output}</b></div></div>
                {"repoHref" in activeProduct && activeProduct.repoHref && <a className="public-repo-link" href={activeProduct.repoHref} target="_blank" rel="noreferrer">공개 저장소 보기 <ArrowUpRight /></a>}
              </div>
              <div className="product-preview-panel">
                <div className="preview-heading"><span>{activeProduct.name}</span><small>화면 예시</small></div>
                <ProductPreview product={activeProduct} />
              </div>
            </div>
          </div>
        </section>

        <section className="principles-section section-pad" id="principles" aria-labelledby="principles-title">
          <div className="site-container principles-layout">
            <div className="principles-intro">
              <span className="section-kicker">HOW KNOWLEDGE COMPOUNDS</span>
              <h2 id="principles-title">AI를 매번 처음부터<br />쓰지 않도록</h2>
              <p>중요한 판단은 근거와 함께 남기고, 반복되는 일은 다시 실행할 수 있는 절차로 정리합니다.</p>
              <div className="principles-mark"><OwlMark /><span>사용할수록 다음 일이 선명해지는 도구를 만듭니다</span></div>
            </div>
            <div className="principle-list">
              <article><span>01</span><div><h3>근거를 보존</h3><p>원문, 출처, 문서 판본을 결과와 연결합니다.</p></div><b>Source</b></article>
              <article><span>02</span><div><h3>판단을 기록</h3><p>무엇을 확인했고 무엇이 남았는지 구분합니다.</p></div><b>Review</b></article>
              <article><span>03</span><div><h3>절차를 재사용</h3><p>반복 규칙은 코드와 서식으로 정리해 다시 씁니다.</p></div><b>Reuse</b></article>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-orbit" aria-hidden="true" />
          <div className="site-container contact-layout">
            <div className="contact-mark"><OwlMark /></div>
            <div className="contact-copy">
              <span className="section-kicker">LET’S MAKE WORK REUSABLE</span>
              <h2 id="contact-title">자료와 AI를<br />실제 업무에 연결하고 싶다면</h2>
              <p>다루는 자료와 반복 업무를 알려주시면, 적용할 수 있는 흐름부터 함께 살펴봅니다.</p>
            </div>
            <a className="contact-button" href="mailto:artiordex@gmail.com?subject=Artiordex%20%EC%97%85%EB%AC%B4%20%EC%A0%81%EC%9A%A9%20%EB%AC%B8%EC%9D%98">
              artiordex@gmail.com <ArrowUpRight />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-container footer-layout">
          <div className="footer-brand"><OwlMark /><span>ARTIORDEX</span></div>
          <p>AI를 활용해 지식을 남기고, 업무 도구로 이어갑니다</p>
          <div className="footer-links"><a href="https://github.com/artiordex" target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a><span>© {new Date().getFullYear()} Artiordex</span></div>
        </div>
      </footer>
    </div>
  );
}
