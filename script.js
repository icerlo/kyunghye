/**
 * 경혜여고 랜딩 UI — p5 setup()에서 DOM을 생성하고, draw()에서 은은한 배경 인터랙션
 */

const MEGA_DATA = {
  sun: {
    links: [
      { t: '설립자 소개', h: '#' },
      { t: '이사장 소개', h: '#' },
      { t: '법인연혁', h: '#' },
      { t: '보도자료', h: '#' },
    ],
  },
  school: {
    links: [
      { t: '인사말', h: '#' },
      { t: '경영방침', h: '#' },
      { t: '교훈 및 상징', h: '#' },
      { t: '학교연혁', h: '#' },
      { t: '학교현황', h: '#' },
      { t: '교가', h: '#' },
      { t: '학교운영위원회', h: '#' },
      { t: '학사일정', h: '#' },
      { t: '교직원소개', h: '#' },
      { t: '교육계획서', h: '#' },
      { t: '정보목록공개', h: '#' },
      { t: '오시는 길', h: '#' },
      { t: '학교법인정보공개', h: '#' },
    ],
  },
  news: {
    links: [
      { t: '경혜소식', h: '#' },
      { t: '공지사항', h: '#' },
      { t: '경혜사진관', h: '#' },
      { t: '홍보동영상', h: '#' },
      { t: '경혜동영상', h: '#' },
      { t: '학생생활', h: '#' },
    ],
  },
  learn: {
    links: [
      { t: '교과자료', h: '#' },
      { t: '교과서', h: '#' },
      { t: '평가정보', h: '#' },
      { t: '수업동영상', h: '#' },
      { t: '학습자료추천사이트', h: '#' },
      { t: '에듀넷', h: '#' },
    ],
  },
  career: {
    links: [
      { t: '진로진학 소식지', h: '#' },
      { t: '진로진학상담신청', h: '#' },
      { t: '사이버상담', h: '#' },
    ],
  },
  life: {
    links: [
      { t: '운영계획', h: '#' },
      { t: '보건소식', h: '#' },
      { t: '봉사활동', h: '#' },
      { t: '학생자치', h: '#' },
      { t: '학교급식', h: '#' },
      { t: '동아리활동', h: '#' },
      { t: '각종양식', h: '#' },
    ],
  },
  board: {
    links: [
      { t: '가정통신', h: '#' },
      { t: '온라인 가정통신문', h: '#' },
      { t: '정보알림방', h: '#' },
      { t: '청렴게시판', h: '#' },
      { t: '정보공개방', h: '#' },
      { t: '개인정보 보호', h: '#' },
      { t: '오늘의 식단', h: '#' },
    ],
  },
  admission: {
    links: [
      { t: '입학', h: '#' },
      { t: '대입합격현황', h: '#' },
      { t: '각종 설명회', h: '#' },
      { t: '브로셔', h: '#' },
      { t: '입학상담', h: '#' },
    ],
  },
  open: {
    links: [
      { t: '정보공개제도안내', h: '#' },
      { t: '정보공개청구', h: '#' },
      { t: '사전공표대상', h: '#' },
      { t: '비공개대상정보 세부기준', h: '#' },
      { t: '정보목록', h: '#' },
      { t: '수익자부담경비', h: '#' },
      { t: '학교발전기금', h: '#' },
    ],
  },
};

let smoothMX;
let smoothMY;
let tAnim = 0;

function setup() {
  const cnv = createCanvas(windowWidth, windowHeight);
  cnv.style('position', 'fixed');
  cnv.style('top', '0');
  cnv.style('left', '0');
  cnv.style('z-index', '0');
  cnv.style('pointer-events', 'none');

  smoothMX = width * 0.5;
  smoothMY = height * 0.5;

  const root = createElement('div');
  root.id('app-shell');
  root.elt.style.position = 'relative';
  root.elt.style.zIndex = '10';
  root.elt.style.minHeight = '100vh';

  root.elt.innerHTML = buildMarkup();

  if (!root.elt.isConnected) {
    document.body.appendChild(root.elt);
  }

  wireMegaMenu(root.elt);
  wireDashboard(root.elt);
  wireHeroCarousel(root.elt);
  wireHeroVideoTransition(root.elt);
  wireDynamicHeader(root.elt);
  wireSideTaskPane(root.elt);
  wireScrollReveal(root.elt);
  document.title = '경혜여자고등학교';

  if (typeof tailwind !== 'undefined' && typeof tailwind.refresh === 'function') {
    tailwind.refresh();
  }
}

function draw() {
  clear();
  tAnim += 0.004;

  smoothMX = lerp(smoothMX, mouseX, 0.025);
  smoothMY = lerp(smoothMY, mouseY, 0.025);

  noStroke();
  fill(30, 58, 95, 14);
  const r1 = 380 + sin(tAnim) * 24;
  ellipse(smoothMX, smoothMY, r1, r1 * 0.92);

  fill(45, 74, 111, 10);
  ellipse(width - smoothMX * 0.35, height - smoothMY * 0.4, 260 + cos(tAnim * 0.7) * 20);

  fill(247, 250, 252, 35);
  ellipse(width * 0.5 + (smoothMX - width * 0.5) * 0.08, height * 0.35, 200);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function buildMarkup() {
  const heroSlides = [
    {
      type: 'video',
      title: '경혜여고 소개 영상',
      src: 'https://www.youtube.com/embed/MUiXpSfZDuE?autoplay=1&mute=1&controls=1&loop=1&playlist=MUiXpSfZDuE&playsinline=1&rel=0',
    },
    { type: 'image', title: '학교소식 배너', src: 'images/banner/banner-2-custom.png' },
    { type: 'image', title: '학습정보 배너', src: 'images/banner/banner-3-custom.png' },
    { type: 'image', title: '진로진학 배너', src: 'images/banner/banner-4-custom.png' },
    { type: 'image', title: '학교앨범 배너', src: 'images/banner/banner-5-custom.png' },
  ];
  const slidesHtml = heroSlides
    .map((slide, i) => {
      const activeClass = i === 0 ? ' is-active' : '';
      if (slide.type === 'video') {
        return `<div class="hero-slide${activeClass}" data-hero-slide="${i}" aria-hidden="${i === 0 ? 'false' : 'true'}">
          <div class="hero-video-shell" data-hero-video-shell>
            <iframe
              class="hero-video-frame"
              src="${slide.src}"
              title="${slide.title}"
              loading="${i > 0 ? 'lazy' : 'eager'}"
              allow="autoplay; encrypted-media; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen
            ></iframe>
          </div>
        </div>`;
      }
      if (slide.type === 'image') {
        return `<div class="hero-slide${activeClass}" data-hero-slide="${i}" aria-hidden="${i === 0 ? 'false' : 'true'}">
          <img src="${slide.src}" alt="${slide.title}" class="hero-slide-img" decoding="async"${i > 0 ? ' loading="lazy"' : ''} />
        </div>`;
      }
      return `<div class="hero-slide${activeClass}" data-hero-slide="${i}" aria-hidden="${i === 0 ? 'false' : 'true'}">
        <div class="hero-placeholder hero-placeholder-${i + 1}">
          <p class="hero-placeholder-title">${slide.title}</p>
          <p class="hero-placeholder-sub">${slide.subtitle}</p>
        </div>
      </div>`;
    })
    .join('');
  const countStripHtml = heroSlides
    .map((_, i) => `<span>${String(i + 1).padStart(2, '0')}</span>`)
    .join('');
  const heroTotalLabel = String(heroSlides.length).padStart(2, '0');
  const schoolTitleText = '경혜여자고등학교';
  const schoolTitleHtml = [...schoolTitleText]
    .map(
      (ch, i) =>
        `<span class="school-title-char" style="animation-delay:${i * 0.05}s">${ch}</span>`
    )
    .join('');

  return `
<style>
  #app-shell { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", "Malgun Gothic", sans-serif; }
  .site-header {
    position: fixed;
    inset: 0 0 auto 0;
    z-index: 60;
    transition: background 0.32s ease, box-shadow 0.32s ease, backdrop-filter 0.32s ease;
    background: linear-gradient(to bottom, rgba(15, 39, 68, 0.62), rgba(15, 39, 68, 0.2) 72%, transparent);
  }
  .site-header.is-compact {
    background: rgba(255, 255, 255, 0.97);
    box-shadow: 0 6px 22px rgba(15, 23, 42, 0.12);
    backdrop-filter: blur(8px);
  }
  .site-header-inner {
    position: relative;
    min-height: 8.5rem;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: 0.4rem;
    padding-top: 0.9rem;
    padding-bottom: 0.85rem;
    transition: min-height 0.28s ease, padding 0.28s ease;
  }
  .site-header.is-compact .site-header-inner {
    min-height: 4.1rem;
    padding-top: 0.45rem;
    padding-bottom: 0.45rem;
  }
  .header-auth {
    position: absolute;
    top: 0.95rem;
    right: 1.5rem;
    display: flex;
    align-items: center;
    gap: 1rem;
    color: rgba(255, 255, 255, 0.92);
    font-size: 0.78rem;
    transition: opacity 0.28s ease, transform 0.28s ease;
  }
  .header-auth a {
    text-decoration: none;
    color: inherit;
  }
  .site-header.is-compact .header-auth {
    opacity: 0;
    pointer-events: none;
    transform: translateY(-6px);
  }
  .school-title {
    position: absolute;
    left: 50%;
    top: 1.05rem;
    transform: translateX(-50%);
    z-index: 5;
    color: #fff;
    font-weight: 800;
    font-size: clamp(1.4rem, 1.8vw + 0.8rem, 2rem);
    letter-spacing: -0.03em;
    text-decoration: none;
    text-shadow: 0 2px 12px rgba(0, 0, 0, 0.36);
    transition: left 0.32s ease, top 0.32s ease, transform 0.32s ease, color 0.32s ease, font-size 0.32s ease, text-shadow 0.32s ease;
  }
  .school-title-char {
    display: inline-block;
    will-change: transform;
  }
  .school-title:hover .school-title-char {
    animation: school-title-bounce 0.62s cubic-bezier(0.28, 0.84, 0.42, 1);
  }
  @keyframes school-title-bounce {
    0% {
      transform: translateY(0);
    }
    35% {
      transform: translateY(-0.34em);
    }
    70% {
      transform: translateY(0.08em);
    }
    100% {
      transform: translateY(0);
    }
  }
  .site-header.is-compact .school-title {
    left: 1.5rem;
    top: 0.8rem;
    transform: none;
    color: #1e3a5f;
    font-size: 1.28rem;
    text-shadow: none;
  }
  #nav-zone {
    position: relative;
    z-index: 2;
    margin-top: 3.25rem;
    transition: margin-top 0.32s ease;
  }
  #nav-zone > nav {
    display: flex;
    justify-content: center;
    transition: justify-content 0.32s ease;
  }
  .site-header.is-compact #nav-zone > nav {
    justify-content: flex-end;
    padding-right: 0.25rem;
  }
  .site-header.is-compact #nav-zone {
    margin-top: 0;
  }
  .site-shell {
    position: relative;
    z-index: 10;
    min-height: 100vh;
    scroll-snap-type: y proximity;
  }
  .page-section {
    scroll-snap-align: start;
  }
  .hero-section {
    min-height: 0;
    padding-top: 8.1rem;
    padding-bottom: 0;
    display: flex;
    align-items: stretch;
  }
  .hero-stage {
    width: 100%;
    min-height: clamp(360px, 68vh, 560px);
  }
  .content-section {
    min-height: 100vh;
    padding-top: 1.1rem;
    padding-bottom: 4.5rem;
  }
  .hero-carousel-inner {
    position: relative;
    overflow: hidden;
    border-radius: inherit;
    height: 100%;
    min-height: inherit;
    transform-origin: top center;
    transition: transform 0.22s ease-out;
    will-change: transform;
  }
  .hero-carousel {
    --hero-progress: 0;
  }
  .hero-carousel.is-hero-video-active .hero-carousel-inner {
    transform: scale(calc(1.16 - (0.16 * var(--hero-progress))));
  }
  .hero-slides {
    position: absolute;
    inset: 0;
  }
  .hero-slide {
    position: absolute;
    inset: 0;
    opacity: 0;
    transform: scale(1.05);
    transition: opacity 0.75s ease-in-out, transform 0.75s ease-in-out;
    pointer-events: none;
    z-index: 0;
  }
  .hero-slide.is-active {
    opacity: 1;
    transform: scale(1);
    z-index: 1;
    pointer-events: auto;
  }
  .hero-slide-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .hero-video-shell {
    width: 100%;
    height: 100%;
    background: #000;
  }
  .hero-video-frame {
    width: 100%;
    height: 100%;
    border: 0;
    display: block;
  }
  .hero-placeholder {
    width: 100%;
    height: 100%;
    display: grid;
    place-content: center;
    gap: 0.35rem;
    text-align: center;
    color: #fff;
    padding: 1.25rem;
  }
  .hero-placeholder-title {
    margin: 0;
    font-size: clamp(1.1rem, 2.2vw + 0.6rem, 1.7rem);
    font-weight: 800;
    letter-spacing: -0.03em;
    text-shadow: 0 2px 12px rgba(0, 0, 0, 0.3);
  }
  .hero-placeholder-sub {
    margin: 0;
    font-size: clamp(0.78rem, 0.8vw + 0.5rem, 0.95rem);
    opacity: 0.94;
    font-weight: 500;
    letter-spacing: -0.01em;
  }
  .hero-placeholder-2 {
    background: linear-gradient(140deg, #335b8a 0%, #1e3a5f 55%, #0f2744 100%);
  }
  .hero-placeholder-3 {
    background: linear-gradient(140deg, #476092 0%, #2d4b75 52%, #1b3455 100%);
  }
  .hero-placeholder-4 {
    background: linear-gradient(140deg, #5a78a4 0%, #37507b 55%, #203656 100%);
  }
  .hero-placeholder-5 {
    background: linear-gradient(140deg, #466f96 0%, #2d4f77 52%, #18324f 100%);
  }
  .hero-gradient {
    position: absolute;
    inset: 0;
    z-index: 2;
    pointer-events: none;
    background: linear-gradient(
      to top,
      rgba(15, 23, 42, 0.72) 0%,
      rgba(30, 58, 95, 0.38) 38%,
      rgba(0, 0, 0, 0.18) 68%,
      rgba(0, 0, 0, 0.06) 100%
    );
  }
  .hero-caption {
    position: relative;
    z-index: 3;
    display: flex;
    justify-content: flex-start;
    align-items: flex-end;
    min-height: 280px;
    padding: 1.75rem 1.5rem 2.25rem 4.75rem;
    pointer-events: none;
  }
  @media (min-width: 768px) {
    .hero-caption {
      min-height: 360px;
      padding: 2rem 2rem 2.5rem 5.25rem;
    }
  }
  .hero-motto {
    margin: 0;
    max-width: 22rem;
    text-align: left;
    font-size: clamp(1.05rem, 2.5vw + 0.55rem, 1.55rem);
    font-weight: 800;
    color: #fff;
    line-height: 1.65;
    letter-spacing: -0.03em;
    text-shadow:
      0 1px 2px rgba(0, 0, 0, 0.55),
      0 2px 12px rgba(0, 0, 0, 0.45),
      0 0 1px rgba(0, 0, 0, 0.9);
    pointer-events: auto;
  }
  .hero-nav {
    position: absolute;
    left: 1rem;
    top: 50%;
    transform: translateY(-50%);
    z-index: 4;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.4rem;
    color: rgba(255, 255, 255, 0.92);
    pointer-events: auto;
  }
  @media (min-width: 768px) {
    .hero-nav {
      left: 1.35rem;
    }
  }
  .hero-nav-chev {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.2rem;
    margin: 0;
    border: none;
    border-radius: 0.25rem;
    background: transparent;
    color: inherit;
    cursor: pointer;
    opacity: 0.88;
    transition: opacity 0.2s ease, transform 0.2s ease;
  }
  .hero-nav-chev:hover {
    opacity: 1;
  }
  .hero-nav-chev:focus-visible {
    outline: 2px solid rgba(255, 255, 255, 0.85);
    outline-offset: 2px;
  }
  .hero-nav-count {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.8125rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    font-variant-numeric: tabular-nums;
    text-shadow: 0 1px 6px rgba(0, 0, 0, 0.4);
  }
  .hero-nav-current-window {
    height: 1.5rem;
    min-width: 1.85rem;
    overflow: hidden;
  }
  .hero-nav-current-strip {
    display: flex;
    flex-direction: column;
    align-items: center;
    transition: transform 0.55s cubic-bezier(0.25, 0.1, 0.25, 1);
    will-change: transform;
  }
  .hero-nav-current-strip span {
    height: 1.5rem;
    line-height: 1.5rem;
    flex-shrink: 0;
    display: block;
    text-align: center;
  }
  .hero-nav-line {
    width: 1px;
    height: 1.65rem;
    background: rgba(255, 255, 255, 0.72);
    box-shadow: 0 0 6px rgba(0, 0, 0, 0.2);
  }
  .hero-nav-total {
    opacity: 0.78;
    letter-spacing: 0.08em;
  }
  @media (prefers-reduced-motion: reduce) {
    .hero-slide {
      transition: opacity 0.35s ease;
      transform: none;
    }
    .hero-slide.is-active {
      transform: none;
    }
    .hero-nav-current-strip {
      transition-duration: 0.12s;
    }
    .hero-carousel.is-hero-video-active .hero-carousel-inner {
      transform: scale(1);
    }
  }
  #mega-overlay.is-visible {
    opacity: 1;
    pointer-events: auto;
  }
  #mega-panel {
    max-height: 0;
    opacity: 0;
    overflow: hidden;
    transition: max-height 0.42s ease, opacity 0.3s ease;
    background: #ffffff;
    border-bottom: 1px solid rgba(30, 58, 95, 0.1);
    box-shadow: 0 18px 48px rgba(15, 23, 42, 0.12), 0 4px 12px rgba(30, 58, 95, 0.06);
  }
  #nav-zone.is-open #mega-panel {
    max-height: min(75vh, 44rem);
    opacity: 1;
    overflow-x: hidden;
    overflow-y: auto;
  }
  .nav-pill {
    transition: background 0.2s ease, color 0.2s ease;
    color: rgba(255, 255, 255, 0.95);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: -0.02em;
    line-height: 1.25;
    white-space: nowrap;
  }
  @media (min-width: 1100px) {
    .nav-pill {
      font-size: 0.8125rem;
    }
  }
  .nav-pill:hover,
  .nav-pill:focus-visible {
    background: rgba(255, 255, 255, 0.18);
    color: #fff;
    outline: none;
  }
  .site-header.is-compact .nav-pill {
    color: #2f4564;
  }
  .site-header.is-compact .nav-pill:hover,
  .site-header.is-compact .nav-pill:focus-visible {
    color: #1e3a5f;
    background: rgba(30, 58, 95, 0.12);
  }
  #nav-zone > nav {
    overflow-x: auto;
    overflow-y: hidden;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: thin;
  }
  .mega-top-grid {
    display: inline-grid;
    grid-template-columns: repeat(9, max-content);
    align-items: stretch;
    gap: 0.25rem;
    min-width: 0;
  }
  .mega-top-grid > li {
    min-width: 0;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    text-align: left;
    padding-left: 0.5rem;
    padding-right: 0.5rem;
  }
  .mega-top-grid > li:first-child {
    padding-left: 0;
  }
  .mega-top-grid > li > button {
    width: auto;
    max-width: none;
    text-align: left;
  }
  .mega-align-grid {
    display: grid;
    grid-template-columns: repeat(9, minmax(0, 1fr));
    gap: 0;
    align-items: start;
  }
  .mega-col {
    min-width: 0;
    padding-left: 0.5rem;
    padding-right: 0.5rem;
    border-left: 1px solid rgba(30, 58, 95, 0.12);
  }
  .mega-col:first-child {
    border-left: none;
    padding-left: 0;
  }
  .mega-link-list {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .mega-link-list a {
    display: block;
    color: #5c6b7d;
    font-size: 0.75rem;
    font-weight: 400;
    line-height: 1.75;
    padding: 0.35rem 0.15rem;
    text-decoration: none;
    transition: color 0.15s ease, text-decoration-color 0.15s ease;
  }
  .mega-link-list a:hover,
  .mega-link-list a:focus-visible {
    color: #1e3a5f;
    font-weight: 500;
    text-decoration: underline;
    text-decoration-color: rgba(30, 58, 95, 0.45);
    text-underline-offset: 5px;
    text-decoration-thickness: 1px;
    outline: none;
  }
  .mega-col.is-active {
    background: rgba(30, 58, 95, 0.04);
    border-radius: 0 0 0.75rem 0.75rem;
  }
  @media (max-width: 1023px) {
    .mega-top-grid {
      grid-template-columns: repeat(3, max-content);
    }
    .mega-align-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
  @media (max-width: 767px) {
    .mega-top-grid {
      grid-template-columns: repeat(2, max-content);
    }
    .mega-align-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .mega-col {
      border-left: none;
      padding: 0.5rem 0;
      border-bottom: 1px solid rgba(30, 58, 95, 0.1);
    }
    #nav-zone.is-open #mega-panel {
      max-height: 80vh;
      overflow-y: auto;
    }
  }
  .dash-layout {
    display: flex;
    flex-direction: column;
    gap: 1.75rem;
    align-items: stretch;
  }
  @media (min-width: 1024px) {
    .dash-layout {
      flex-direction: row;
      align-items: flex-start;
      gap: 1.75rem;
    }
    .dash-col-left {
      width: 32%;
      flex-shrink: 0;
    }
    .dash-col-right {
      flex: 1;
      min-width: 0;
    }
  }
  .dash-meal-card {
    border-radius: 1rem;
    background: #fff;
    border: 1px solid rgba(30, 58, 95, 0.14);
    box-shadow: 0 4px 20px rgba(30, 58, 95, 0.06);
    padding: 1.15rem 1.25rem 1.35rem;
  }
  .dash-meal-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    margin-bottom: 0.85rem;
  }
  .dash-meal-head h2 {
    margin: 0;
    font-size: 1rem;
    font-weight: 700;
    color: #1e3a5f;
    letter-spacing: -0.02em;
  }
  .dash-meal-more {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2rem;
    height: 2rem;
    border-radius: 9999px;
    background: #1e3a5f;
    color: #fff;
    text-decoration: none;
    flex-shrink: 0;
    transition: transform 0.2s ease, background 0.2s ease;
    box-shadow: 0 2px 8px rgba(30, 58, 95, 0.35);
  }
  .dash-meal-more:hover {
    background: #152a45;
    transform: scale(1.06);
  }
  .dash-meal-body {
    min-height: 6.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #94a3b8;
    font-size: 0.8125rem;
    font-weight: 400;
  }
  .dash-quick-section {
    margin-top: 0.35rem;
  }
  .dash-quick-heading {
    margin: 0 0 0.85rem 0;
    font-size: 1rem;
    font-weight: 700;
    color: #1e3a5f;
    letter-spacing: -0.02em;
  }
  .dash-quick-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.575rem 0.45rem;
  }
  .dash-quick-link {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    gap: 0.275rem;
    padding: 0.425rem 0.175rem 0.475rem;
    border-radius: 0.85rem;
    text-decoration: none;
    color: inherit;
    transition: background 0.2s ease, border-color 0.2s ease;
    border: 1px solid transparent;
    text-align: center;
  }
  .dash-quick-link:hover,
  .dash-quick-link:focus-visible {
    background: rgba(30, 58, 95, 0.06);
    border-color: rgba(30, 58, 95, 0.12);
    outline: none;
  }
  .dash-ql-icon {
    width: 3rem;
    height: 3rem;
    border-radius: 9999px;
    background: rgba(30, 58, 95, 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .dash-ql-icon svg {
    width: 1.375rem;
    height: 1.375rem;
    color: #1e3a5f;
  }
  .dash-ql-label {
    font-size: 0.8125rem;
    font-weight: 700;
    color: #1e3a5f;
    line-height: 1.35;
    letter-spacing: -0.02em;
    max-width: 100%;
    word-break: keep-all;
  }
  .dash-board {
    border-radius: 1rem;
    background: #fff;
    border: 1px solid rgba(30, 58, 95, 0.14);
    box-shadow: 0 6px 28px rgba(30, 58, 95, 0.08);
    overflow: hidden;
  }
  .dash-board-top {
    display: flex;
    align-items: stretch;
    justify-content: space-between;
    border-bottom: 1px solid rgba(30, 58, 95, 0.12);
    background: #fff;
  }
  .dash-tabs {
    display: flex;
    align-items: stretch;
  }
  .dash-tab {
    margin: 0;
    padding: 0.75rem 1.2rem;
    font-size: 0.8125rem;
    font-weight: 700;
    border: none;
    cursor: pointer;
    background: rgba(30, 58, 95, 0.08);
    color: #4a5f78;
    transition: background 0.2s ease, color 0.2s ease;
    font-family: inherit;
  }
  .dash-tab.is-active {
    background: #1e3a5f;
    color: #fff;
  }
  .dash-tab.is-active:first-of-type {
    border-top-left-radius: 0.85rem;
  }
  .dash-board-more {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2rem;
    height: 2rem;
    margin: 0.55rem 0.75rem;
    align-self: center;
    border-radius: 9999px;
    background: #1e3a5f;
    color: #fff;
    text-decoration: none;
    flex-shrink: 0;
    transition: transform 0.2s ease, background 0.2s ease;
    box-shadow: 0 2px 8px rgba(30, 58, 95, 0.28);
  }
  .dash-board-more:hover {
    background: #152a45;
    transform: scale(1.06);
  }
  .dash-panel {
    display: none;
  }
  .dash-panel.is-active {
    display: block;
  }
  .dash-news-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
  .dash-news-cell {
    position: relative;
    padding: 1.15rem 1.2rem 2rem;
    min-height: 7.5rem;
    border-right: 1px dashed rgba(30, 58, 95, 0.2);
    border-bottom: 1px dashed rgba(30, 58, 95, 0.2);
  }
  .dash-news-cell:nth-child(2n) {
    border-right: none;
  }
  .dash-news-cell:nth-child(n + 3) {
    border-bottom: none;
  }
  .dash-news-title {
    margin: 0 0 0.4rem 0;
    font-size: 0.8125rem;
    font-weight: 700;
    color: #1e3a5f;
    line-height: 1.45;
    letter-spacing: -0.02em;
  }
  .dash-news-snippet {
    margin: 0;
    font-size: 0.6875rem;
    font-weight: 400;
    color: #4a5f78;
    line-height: 1.55;
  }
  .dash-news-date {
    position: absolute;
    right: 1rem;
    bottom: 0.75rem;
    font-size: 0.625rem;
    color: #6b7c90;
    font-weight: 400;
  }
  .album-section {
    margin-top: 1.75rem;
    border-radius: 1rem;
    background: #fff;
    border: 1px solid rgba(30, 58, 95, 0.14);
    box-shadow: 0 6px 28px rgba(30, 58, 95, 0.08);
    overflow: hidden;
  }
  .album-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.85rem 1.15rem;
    border-bottom: 1px solid rgba(30, 58, 95, 0.12);
    background: #fff;
  }
  .album-title {
    margin: 0;
    font-size: 1rem;
    font-weight: 700;
    color: #1e3a5f;
    letter-spacing: -0.02em;
  }
  .album-more {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.8125rem;
    font-weight: 700;
    color: #1e3a5f;
    text-decoration: none;
    flex-shrink: 0;
    transition: color 0.2s ease, opacity 0.2s ease;
  }
  .album-more:hover,
  .album-more:focus-visible {
    color: #152a45;
    opacity: 0.92;
    outline: none;
  }
  .album-more svg {
    width: 0.875rem;
    height: 0.875rem;
    flex-shrink: 0;
    color: #1e3a5f;
  }
  .album-body {
    padding: 1rem 1.15rem 1.2rem;
    background: #fff;
  }
  .album-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.85rem;
  }
  .album-ph {
    aspect-ratio: 4 / 3;
    width: 100%;
    border-radius: 0.65rem;
    border: 1px solid #e2e8f0;
    background: #f1f5f9;
    min-height: 5rem;
  }
  .reveal-group {
    opacity: 0;
    transform: translateY(50px);
    transition: opacity 0.8s cubic-bezier(0.25, 1, 0.5, 1), transform 0.8s cubic-bezier(0.25, 1, 0.5, 1);
    will-change: opacity, transform;
  }
  .reveal-group.is-visible {
    opacity: 1;
    transform: translateY(0);
  }
  @media (prefers-reduced-motion: reduce) {
    .reveal-group {
      transition: none;
      transform: none;
    }
    .reveal-group.is-visible {
      opacity: 1;
      transform: none;
    }
  }
  .task-pane {
    position: fixed;
    top: 50%;
    left: 0;
    transform: translateY(-50%);
    width: 44px;
    max-height: min(86vh, 720px);
    z-index: 95;
    color: #eef4ff;
    border-radius: 0 14px 14px 0;
    border: 1px solid rgba(214, 226, 255, 0.22);
    background: rgba(0, 31, 63, 0.8);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    box-shadow: 0 14px 36px rgba(3, 9, 25, 0.35);
    overflow: hidden;
    transition: width 0.4s ease-in-out;
  }
  .task-pane.is-open {
    width: 300px;
  }
  .task-pane-toggle {
    position: absolute;
    top: 10px;
    right: 8px;
    width: 24px;
    height: 24px;
    border: 0;
    border-radius: 9999px;
    background: rgba(255, 255, 255, 0.16);
    color: #f8fbff;
    cursor: pointer;
    display: grid;
    place-content: center;
    transition: background 0.2s ease, transform 0.25s ease;
  }
  .task-pane-toggle:hover {
    background: rgba(255, 255, 255, 0.28);
  }
  .task-pane.is-open .task-pane-toggle {
    transform: rotate(180deg);
  }
  .task-pane-rail {
    position: absolute;
    left: 0;
    top: 46px;
    width: 44px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.35rem;
  }
  .task-pane-profile {
    width: 24px;
    height: 24px;
    border-radius: 9999px;
    border: 1px solid rgba(219, 226, 237, 0.72);
    position: relative;
    background: rgba(156, 163, 175, 0.25);
  }
  .task-pane-profile::before {
    content: '';
    position: absolute;
    top: 4px;
    left: 50%;
    transform: translateX(-50%);
    width: 8px;
    height: 8px;
    border-radius: 9999px;
    background: rgba(229, 231, 235, 0.95);
  }
  .task-pane-profile::after {
    content: '';
    position: absolute;
    bottom: 3px;
    left: 50%;
    transform: translateX(-50%);
    width: 14px;
    height: 8px;
    border-radius: 8px 8px 6px 6px;
    background: rgba(229, 231, 235, 0.92);
  }
  .task-pane-label {
    writing-mode: vertical-rl;
    text-orientation: mixed;
    font-size: 0.64rem;
    color: rgba(229, 231, 235, 0.88);
    letter-spacing: 0.02em;
    user-select: none;
  }
  .task-pane-content {
    opacity: 0;
    pointer-events: none;
    margin-left: 44px;
    height: 100%;
    padding: 0.9rem 0.95rem 1rem 0.85rem;
    overflow-y: auto;
    transition: opacity 0.22s ease;
  }
  .task-pane.is-open .task-pane-content {
    opacity: 1;
    pointer-events: auto;
  }
  .task-pane-section {
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.12);
    padding: 0.72rem;
  }
  .task-pane-section + .task-pane-section {
    margin-top: 0.72rem;
  }
  .task-pane-title {
    margin: 0 0 0.55rem 0;
    font-size: 0.85rem;
    font-weight: 700;
    color: #f4f8ff;
    letter-spacing: -0.01em;
  }
  .task-pane-user-info {
    margin: 0 0 0.55rem 0;
    font-size: 0.73rem;
    line-height: 1.45;
    color: #e8f0ff;
  }
  .task-pane-table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 0.6rem;
    font-size: 0.67rem;
    color: #e7eeff;
  }
  .task-pane-table th,
  .task-pane-table td {
    border: 1px solid rgba(255, 255, 255, 0.2);
    padding: 0.22rem 0.18rem;
    text-align: center;
  }
  .task-pane-table th {
    background: rgba(255, 255, 255, 0.12);
    font-weight: 700;
  }
  .homework-list {
    margin: 0;
    padding: 0;
    list-style: none;
    display: grid;
    gap: 0.32rem;
    font-size: 0.72rem;
    color: #f1f6ff;
  }
  .homework-list label {
    display: flex;
    align-items: center;
    gap: 0.36rem;
  }
  .homework-add-row {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    margin-bottom: 0.55rem;
  }
  .homework-input {
    flex: 1;
    min-width: 0;
    border: 1px solid rgba(255, 255, 255, 0.24);
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.09);
    color: #eef5ff;
    font-size: 0.74rem;
    padding: 0.38rem 0.5rem;
    outline: none;
  }
  .homework-input::placeholder {
    color: rgba(231, 238, 255, 0.66);
  }
  .homework-add-btn {
    width: 28px;
    height: 28px;
    border-radius: 9999px;
    border: 1px solid rgba(255, 255, 255, 0.32);
    background: rgba(255, 255, 255, 0.14);
    color: #f4f8ff;
    font-size: 1rem;
    line-height: 1;
    cursor: pointer;
  }
  .homework-remove-btn {
    margin-left: auto;
    border: 0;
    background: transparent;
    color: rgba(224, 231, 255, 0.8);
    font-size: 0.8rem;
    cursor: pointer;
  }
  .task-tool-btn {
    width: 100%;
    border: 1px solid rgba(255, 255, 255, 0.24);
    border-radius: 9px;
    background: rgba(255, 255, 255, 0.09);
    color: #f3f8ff;
    font-size: 0.8rem;
    font-weight: 700;
    padding: 0.52rem 0.56rem;
    text-align: left;
    cursor: pointer;
    transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
  }
  .task-tool-btn + .task-tool-btn {
    margin-top: 0.45rem;
  }
  .task-tool-btn:hover {
    background: rgba(255, 255, 255, 0.18);
    border-color: rgba(255, 255, 255, 0.34);
    transform: translateX(-2px);
  }
  :root {
    --accent: #8935FF;
    --text-strong: #18181b;
    --text-body: #3f3f46;
    --text-muted: #71717a;
    --bg-page: #f5f5f5;
    --bg-surface: #ffffff;
    --border-soft: #e4e4e7;
    --border-mid: #d4d4d8;
    --shadow-soft: 0 8px 24px rgba(0, 0, 0, 0.08);
  }
  #app-shell {
    color: var(--text-body);
  }
  .min-h-screen {
    background: var(--bg-page) !important;
    color: var(--text-strong) !important;
  }
  #site-header {
    background: linear-gradient(to bottom, rgba(24, 24, 27, 0.68), rgba(24, 24, 27, 0.18) 72%, transparent);
  }
  .site-header.is-compact {
    background: rgba(255, 255, 255, 0.96);
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.09);
  }
  .site-header.is-compact .school-title {
    color: var(--text-strong);
  }
  #mega-overlay {
    background: rgba(24, 24, 27, 0.35) !important;
  }
  #hero-carousel {
    box-shadow: 0 14px 32px rgba(0, 0, 0, 0.12) !important;
    border-color: rgba(0, 0, 0, 0.12) !important;
  }
  .hero-gradient {
    background: linear-gradient(to top, rgba(17, 17, 17, 0.68) 0%, rgba(39, 39, 42, 0.34) 38%, rgba(0, 0, 0, 0.12) 68%, rgba(0, 0, 0, 0.04) 100%);
  }
  .nav-pill {
    color: rgba(255, 255, 255, 0.94);
  }
  .site-header.is-compact .nav-pill {
    color: var(--text-body);
  }
  .nav-pill:hover,
  .nav-pill:focus-visible,
  .site-header.is-compact .nav-pill:hover,
  .site-header.is-compact .nav-pill:focus-visible {
    background: rgba(137, 53, 255, 0.12);
    color: var(--accent);
  }
  #mega-panel,
  .dash-meal-card,
  .dash-board,
  .album-section {
    background: var(--bg-surface);
    border-color: var(--border-soft);
    box-shadow: var(--shadow-soft);
  }
  .mega-link-list a,
  .dash-news-snippet,
  .dash-news-date,
  .dash-meal-body,
  .task-pane-label {
    color: var(--text-muted);
  }
  .mega-link-list a:hover,
  .mega-link-list a:focus-visible,
  .dash-news-title,
  .dash-meal-head h2,
  .dash-quick-heading,
  .dash-ql-label,
  .album-title,
  .album-more,
  .album-more svg {
    color: var(--text-strong);
  }
  .dash-meal-more,
  .dash-board-more,
  .dash-tab.is-active {
    background: var(--accent);
    color: #fff;
  }
  .dash-meal-more:hover,
  .dash-board-more:hover {
    background: #7022e5;
  }
  .dash-tab {
    background: #f4f4f5;
    color: var(--text-body);
  }
  .dash-ql-icon {
    background: #f4f4f5;
  }
  .dash-ql-icon svg {
    color: var(--accent);
  }
  .dash-quick-link:hover,
  .dash-quick-link:focus-visible {
    background: #f4f4f5;
    border-color: var(--border-mid);
  }
  .dash-news-cell {
    border-right-color: var(--border-mid);
    border-bottom-color: var(--border-mid);
  }
  .album-ph {
    border-color: var(--border-mid);
    background: #f4f4f5;
  }
  .task-pane {
    color: #f4f4f5;
    border-color: rgba(255, 255, 255, 0.22);
    background: rgba(39, 39, 42, 0.92);
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.35);
  }
  .task-pane-section {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.14);
  }
  .task-pane-title,
  .task-pane-user-info,
  .task-pane-table,
  .homework-list,
  .homework-input,
  .task-tool-btn {
    color: #fafafa;
  }
  .homework-add-btn {
    background: rgba(137, 53, 255, 0.85);
    border-color: rgba(137, 53, 255, 0.95);
    color: #fff;
  }
  .task-tool-btn:hover {
    background: rgba(137, 53, 255, 0.36);
    border-color: rgba(137, 53, 255, 0.55);
    color: #fff;
  }
  footer {
    border-color: var(--border-soft) !important;
    background: #fafafa !important;
    color: var(--text-muted) !important;
  }
</style>

<div class="min-h-screen bg-[#eef2f8] text-[#1a2d47]">
  <header id="site-header" class="site-header" aria-label="상단 헤더">
    <div class="site-header-inner mx-auto max-w-6xl px-6">
      <div class="header-auth" aria-label="사용자 메뉴">
        <a href="#">로그인</a>
        <a href="#">회원가입</a>
      </div>
      <a href="#" class="school-title">${schoolTitleHtml}</a>

      <div id="nav-zone" class="border-b border-white/20">
        <nav class="mx-auto max-w-6xl px-4" aria-label="주요 메뉴">
          <ul class="mega-top-grid py-2.5 leading-tight">
            <li><button type="button" class="nav-pill rounded-2xl px-1.5 py-2 md:px-2" data-mega="sun">태양 학원</button></li>
            <li><button type="button" class="nav-pill rounded-2xl px-1.5 py-2 md:px-2" data-mega="school">학교안내</button></li>
            <li><button type="button" class="nav-pill rounded-2xl px-1.5 py-2 md:px-2" data-mega="news">학교소식</button></li>
            <li><button type="button" class="nav-pill rounded-2xl px-1.5 py-2 md:px-2" data-mega="learn">학습정보</button></li>
            <li><button type="button" class="nav-pill rounded-2xl px-1.5 py-2 md:px-2" data-mega="career">진로진학 &amp; 상담</button></li>
            <li><button type="button" class="nav-pill rounded-2xl px-1.5 py-2 md:px-2" data-mega="life">학생생활</button></li>
            <li><button type="button" class="nav-pill rounded-2xl px-1.5 py-2 md:px-2" data-mega="board">게시판</button></li>
            <li><button type="button" class="nav-pill rounded-2xl px-1.5 py-2 md:px-2" data-mega="admission">입학 &amp; 입시</button></li>
            <li><button type="button" class="nav-pill rounded-2xl px-1.5 py-2 md:px-2" data-mega="open">정보공개</button></li>
          </ul>
        </nav>
        <div id="mega-panel" class="w-full" role="region" aria-label="하위 메뉴">
          <div class="mx-auto max-w-6xl px-4 py-7 md:px-4 md:py-8">
            <div id="mega-inner" class="mega-align-grid"></div>
          </div>
        </div>
      </div>
    </div>
  </header>

  <!-- 본문 어둡게: 메가메뉴 열릴 때 -->
  <div id="mega-overlay" class="fixed inset-0 z-[30] bg-[#0f2744]/40 opacity-0 pointer-events-none transition-opacity duration-300" aria-hidden="true"></div>

  <main class="site-shell">
    <section id="hero-section" class="page-section hero-section" aria-label="메인 히어로 배너">
      <div class="mx-auto flex w-full max-w-6xl px-6">
        <section id="hero-carousel" class="hero-carousel hero-stage overflow-hidden rounded-2xl bg-white shadow-lg shadow-[#1e3a5f]/12 ring-1 ring-[#1e3a5f]/12" aria-roledescription="carousel" aria-label="메인 배너">
          <div class="hero-carousel-inner">
            <div class="hero-slides" aria-live="polite">${slidesHtml}</div>
            <div class="hero-gradient" aria-hidden="true"></div>
            <nav class="hero-nav" aria-label="배너 슬라이드 탐색">
              <button type="button" class="hero-nav-chev hero-nav-prev" aria-label="이전 슬라이드">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 15l-6-6-6 6"/></svg>
              </button>
              <div class="hero-nav-count">
                <div class="hero-nav-current-window">
                  <div class="hero-nav-current-strip" data-hero-count-strip>${countStripHtml}</div>
                </div>
                <div class="hero-nav-line" aria-hidden="true"></div>
                <span class="hero-nav-total">${heroTotalLabel}</span>
              </div>
              <button type="button" class="hero-nav-chev hero-nav-next" aria-label="다음 슬라이드">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
              </button>
            </nav>
          </div>
        </section>
      </div>
    </section>

    <section id="content-section" class="page-section content-section">
      <div class="mx-auto max-w-6xl px-6">
    <!-- 메인 대시보드: 왼쪽 식단·바로가기 / 오른쪽 학교소식·가정통신문 -->
    <section id="dash-board" class="dash-layout" aria-label="식단 및 학교 소식">
      <div class="dash-col-left flex flex-col gap-5">
        <div class="dash-meal-card reveal-group" data-reveal-stage="1">
          <div class="dash-meal-head">
            <h2>오늘의 식단</h2>
            <a href="#" class="dash-meal-more" aria-label="식단 더보기">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
            </a>
          </div>
          <div class="dash-meal-body">데이터가 없습니다.</div>
        </div>
        <div class="dash-quick-section reveal-group" data-reveal-stage="2">
          <h3 class="dash-quick-heading">바로가기</h3>
          <div class="dash-quick-grid">
          <a href="#" class="dash-quick-link">
            <span class="dash-ql-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V10l8-4 8 4v11"/><path d="M4 10l8 4 8-4"/><path d="M9 21v-6h6v6"/><path d="M9 10h6"/></svg></span>
            <span class="dash-ql-label">독서로</span>
          </a>
          <a href="#" class="dash-quick-link">
            <span class="dash-ql-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.5h8v11H4z"/><path d="M12 6.5h8v11h-8"/><path d="M8 9.5h1M8 12.5h1M8 15.5h1"/><path d="M15 9.5h2M15 12.5h2"/></svg></span>
            <span class="dash-ql-label">나이스 대국민서비스</span>
          </a>
          <a href="#" class="dash-quick-link">
            <span class="dash-ql-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 9.5h15L18 17H6L4.5 9.5z"/><path d="M9 9.5V7a3 3 0 016 0v2.5"/><circle cx="12" cy="4" r="1.2" fill="currentColor" stroke="none"/></svg></span>
            <span class="dash-ql-label">에듀넷</span>
          </a>
          <a href="#" class="dash-quick-link">
            <span class="dash-ql-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="7" width="12" height="14" rx="2.5"/><path d="M9 7V5.5a1.5 1.5 0 011.5-1.5h3A1.5 1.5 0 0115 5.5V7"/><path d="M9 12h6M9 15h4"/></svg></span>
            <span class="dash-ql-label">교수학습샘터</span>
          </a>
          <a href="#" class="dash-quick-link">
            <span class="dash-ql-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="16" rx="2"/><path d="M8 8h8M8 12h6"/><circle cx="12" cy="17" r="0.9" fill="currentColor" stroke="none"/></svg></span>
            <span class="dash-ql-label">e학습터</span>
          </a>
          <a href="#" class="dash-quick-link">
            <span class="dash-ql-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4.5a4 4 0 00-4 4v1.2a5.2 5.2 0 003.2 4.8L12 20l.8-5.5A5.2 5.2 0 0016 9.7V8.5a4 4 0 00-4-4z"/><path d="M6.5 17.5h11"/><path d="M10.5 17.5a1.5 1.5 0 003 0"/></svg></span>
            <span class="dash-ql-label">학교알리미</span>
          </a>
          </div>
        </div>
      </div>
      <div class="dash-col-right">
        <div class="dash-board reveal-group" data-reveal-stage="1">
          <div class="dash-board-top">
            <div class="dash-tabs" role="tablist" aria-label="게시판 탭">
              <button type="button" class="dash-tab is-active" role="tab" aria-selected="true" data-dash-tab="news" id="dash-tab-news">학교소식</button>
              <button type="button" class="dash-tab" role="tab" aria-selected="false" data-dash-tab="letter" id="dash-tab-letter">가정통신문</button>
            </div>
            <a href="#" class="dash-board-more" aria-label="목록 더보기">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
            </a>
          </div>
          <div id="dash-panel-news" class="dash-panel is-active" role="tabpanel" aria-labelledby="dash-tab-news" data-dash-panel="news">
            <div class="dash-news-grid">
              <article class="dash-news-cell">
                <h3 class="dash-news-title">2027 대학입시 학교장 추천 서류 제출 안내</h3>
                <p class="dash-news-snippet">제출 기한 및 구비서류를 확인하시고 기한 내 제출해 주시기 바랍니다.</p>
                <time class="dash-news-date" datetime="2026-04-09">2026.04.09</time>
              </article>
              <article class="dash-news-cell">
                <h3 class="dash-news-title">봄맞이 교내 대청소 실시 안내</h3>
                <p class="dash-news-snippet">학년별 구역 배정 및 준비물 안내입니다. 봄맞이 쾌적한 캠퍼스를 함께 만들어요.</p>
                <time class="dash-news-date" datetime="2026-04-07">2026.04.07</time>
              </article>
              <article class="dash-news-cell">
                <h3 class="dash-news-title">독서교육주간 운영 및 독서 인증 독려</h3>
                <p class="dash-news-snippet">기간 중 독서 기록 작성 방법과 인증 절차를 안내드립니다.</p>
                <time class="dash-news-date" datetime="2026-04-05">2026.04.05</time>
              </article>
              <article class="dash-news-cell">
                <h3 class="dash-news-title">방과후학교 2학기 수강 신청 안내</h3>
                <p class="dash-news-snippet">신청 일정·방법·환불 규정을 반드시 확인 후 신청해 주세요.</p>
                <time class="dash-news-date" datetime="2026-04-02">2026.04.02</time>
              </article>
            </div>
          </div>
          <div id="dash-panel-letter" class="dash-panel" role="tabpanel" aria-labelledby="dash-tab-letter" data-dash-panel="letter" hidden>
            <div class="dash-news-grid">
              <article class="dash-news-cell">
                <h3 class="dash-news-title">2026학년도 4월 가정통신문 (독서·디지털)</h3>
                <p class="dash-news-snippet">가정에서의 독서 지도와 스마트폰·미디어 사용 가이드를 안내합니다.</p>
                <time class="dash-news-date" datetime="2026-04-10">2026.04.10</time>
              </article>
              <article class="dash-news-cell">
                <h3 class="dash-news-title">학부모 건강검진 결과 통보 및 상담 안내</h3>
                <p class="dash-news-snippet">결과 확인 방법과 추가 상담 예약 절차를 안내드립니다.</p>
                <time class="dash-news-date" datetime="2026-04-08">2026.04.08</time>
              </article>
              <article class="dash-news-cell">
                <h3 class="dash-news-title">인성교육 주간 가정 연계 활동 안내</h3>
                <p class="dash-news-snippet">가족 대화 주제와 실천 과제를 함께 제시합니다.</p>
                <time class="dash-news-date" datetime="2026-04-04">2026.04.04</time>
              </article>
              <article class="dash-news-cell">
                <h3 class="dash-news-title">여름 방학 급식·돌봄 신청 안내</h3>
                <p class="dash-news-snippet">신청 대상, 기간, 제출 서류를 확인해 주시기 바랍니다.</p>
                <time class="dash-news-date" datetime="2026-03-28">2026.03.28</time>
              </article>
            </div>
          </div>
        </div>
        <section class="album-section reveal-group" data-reveal-stage="2" aria-labelledby="album-heading">
          <div class="album-head">
            <h2 id="album-heading" class="album-title">학교 앨범</h2>
            <a href="#" class="album-more" aria-label="학교 앨범 바로가기">
              바로가기
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
            </a>
          </div>
          <div class="album-body">
            <div class="album-grid">
              <div class="album-ph" aria-hidden="true"></div>
              <div class="album-ph" aria-hidden="true"></div>
            </div>
          </div>
        </section>
      </div>
    </section>
      </div>
    </section>
  </main>

  <footer class="relative z-10 border-t border-[#1e3a5f]/12 bg-[#f6f8fc] py-10 text-center text-xs font-normal text-[#6b7c90]">
    <p>© 경혜여자고등학교 · Healing campus vibe</p>
  </footer>

  <aside id="task-pane" class="task-pane" aria-label="학급 도구 패널">
    <button type="button" id="task-pane-toggle" class="task-pane-toggle" aria-label="패널 열기/닫기">❯</button>
    <div class="task-pane-rail" aria-hidden="true">
      <span class="task-pane-profile"></span>
      <span class="task-pane-label">내정보</span>
    </div>
    <div class="task-pane-content">
      <section class="task-pane-section">
        <h3 class="task-pane-title">나의 학급</h3>
        <p id="task-pane-user-info" class="task-pane-user-info"></p>
        <table class="task-pane-table" aria-label="주간 시간표">
          <thead>
            <tr><th>교시</th><th>월</th><th>화</th><th>수</th><th>목</th><th>금</th></tr>
          </thead>
          <tbody>
            <tr><th>1</th><td>국어</td><td>수학</td><td>영어</td><td>사회</td><td>과학</td></tr>
            <tr><th>2</th><td>과학</td><td>국어</td><td>체육</td><td>수학</td><td>미술</td></tr>
            <tr><th>3</th><td>영어</td><td>음악</td><td>국어</td><td>창체</td><td>수학</td></tr>
            <tr><th>4</th><td>역사</td><td>영어</td><td>수학</td><td>국어</td><td>자율</td></tr>
            <tr><th>5</th><td>체육</td><td>과학</td><td>미술</td><td>영어</td><td>사회</td></tr>
            <tr><th>6</th><td>음악</td><td>진로</td><td>사회</td><td>과학</td><td>창체</td></tr>
            <tr><th>7</th><td>자습</td><td>자습</td><td>동아리</td><td>자습</td><td>자습</td></tr>
          </tbody>
        </table>
        <h4 class="task-pane-title">오늘의 숙제</h4>
        <div class="homework-add-row">
          <input id="homework-input" class="homework-input" type="text" placeholder="숙제 항목 추가" />
          <button id="homework-add-btn" class="homework-add-btn" type="button" aria-label="숙제 추가">+</button>
        </div>
        <ul id="homework-list" class="homework-list">
          <li><label><input type="checkbox" /> 수학 문제집 12쪽 <button type="button" class="homework-remove-btn" aria-label="삭제">✕</button></label></li>
          <li><label><input type="checkbox" /> 영어 단어 암기 <button type="button" class="homework-remove-btn" aria-label="삭제">✕</button></label></li>
          <li><label><input type="checkbox" /> 과학 실험보고서 <button type="button" class="homework-remove-btn" aria-label="삭제">✕</button></label></li>
        </ul>
      </section>
      <section class="task-pane-section">
        <h3 class="task-pane-title">빠른 도구</h3>
        <button type="button" class="task-tool-btn">도서 검색</button>
        <button type="button" class="task-tool-btn">성적 확인</button>
      </section>
    </div>
  </aside>
</div>
`;
}

const MEGA_ORDER = ['sun', 'school', 'news', 'learn', 'career', 'life', 'board', 'admission', 'open'];

function renderMegaGrid(activeKey) {
  return MEGA_ORDER.map((key) => {
    const data = MEGA_DATA[key];
    if (!data) return '';
    const active = key === activeKey;
    const lis = data.links
      .map(
        (l) =>
          `<li><a href="${l.h}">${l.t}</a></li>`
      )
      .join('');
    const activeClass = active ? ' is-active' : '';
    return `<div class="mega-col${activeClass}" data-col="${key}"><ul class="mega-link-list">${lis}</ul></div>`;
  }).join('');
}

function wireHeroCarousel(shell) {
  const root = shell.querySelector('#hero-carousel');
  if (!root) return;
  const slides = root.querySelectorAll('[data-hero-slide]');
  const strip = root.querySelector('[data-hero-count-strip]');
  const btnPrev = root.querySelector('.hero-nav-prev');
  const btnNext = root.querySelector('.hero-nav-next');
  const n = slides.length;
  if (n === 0) return;

  let index = 0;
  let timer = null;

  function syncVideoOverlayState() {
    root.classList.toggle('is-hero-video-active', index === 0);
  }

  function syncCountStrip() {
    if (!strip) return;
    strip.style.transform = `translateY(calc(-${index} * 1.5rem))`;
  }

  function goToSlide(next) {
    const i = ((next % n) + n) % n;
    slides.forEach((el, j) => {
      const on = j === i;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-hidden', on ? 'false' : 'true');
    });
    index = i;
    syncCountStrip();
    syncVideoOverlayState();
  }

  function armTimer() {
    if (timer) clearInterval(timer);
    timer = setInterval(() => goToSlide(index + 1), 5000);
  }

  if (btnPrev) {
    btnPrev.addEventListener('click', () => {
      goToSlide(index - 1);
      armTimer();
    });
  }
  if (btnNext) {
    btnNext.addEventListener('click', () => {
      goToSlide(index + 1);
      armTimer();
    });
  }

  syncCountStrip();
  syncVideoOverlayState();
  armTimer();
}

function wireHeroVideoTransition(shell) {
  const root = shell.querySelector('#hero-carousel');
  if (!root) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    root.style.setProperty('--hero-progress', '1');
    return;
  }

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  let ticking = false;

  function applyScrollMorph() {
    const rect = root.getBoundingClientRect();
    const triggerSpan = Math.max(window.innerHeight * 0.5, 260);
    const progress = clamp((0 - rect.top) / triggerSpan, 0, 1);
    root.style.setProperty('--hero-progress', progress.toFixed(4));
    ticking = false;
  }

  function onScrollOrResize() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(applyScrollMorph);
  }

  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize);
  applyScrollMorph();
}

function wireDynamicHeader(shell) {
  const header = shell.querySelector('#site-header');
  const content = shell.querySelector('#content-section');
  if (!header || !content) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function syncHeaderState() {
    const triggerPoint = Math.max(90, content.offsetTop - window.innerHeight * 0.72);
    const compact = window.scrollY >= triggerPoint;
    header.classList.toggle('is-compact', compact);
    if (reduceMotion) {
      header.style.transitionDuration = '0.01s';
    }
  }

  window.addEventListener('scroll', syncHeaderState, { passive: true });
  window.addEventListener('resize', syncHeaderState);
  syncHeaderState();
}

function wireSideTaskPane(shell) {
  const pane = shell.querySelector('#task-pane');
  const toggle = shell.querySelector('#task-pane-toggle');
  const userInfo = shell.querySelector('#task-pane-user-info');
  const homeworkList = shell.querySelector('#homework-list');
  const homeworkInput = shell.querySelector('#homework-input');
  const homeworkAddBtn = shell.querySelector('#homework-add-btn');
  if (!pane || !toggle) return;

  let lockedOpen = false;

  function sync() {
    pane.classList.toggle('is-open', lockedOpen);
    toggle.setAttribute('aria-expanded', lockedOpen ? 'true' : 'false');
  }

  toggle.addEventListener('click', () => {
    lockedOpen = !lockedOpen;
    sync();
  });

  pane.addEventListener('mouseenter', () => {
    pane.classList.add('is-open');
  });

  pane.addEventListener('mouseleave', () => {
    if (!lockedOpen) pane.classList.remove('is-open');
  });

  if (userInfo) {
    userInfo.textContent = '2학년 4반 10번 임채은';
  }

  function addHomeworkItem(text) {
    if (!homeworkList || !text) return;
    const li = document.createElement('li');
    li.innerHTML = `<label><input type="checkbox" /> ${text} <button type="button" class="homework-remove-btn" aria-label="삭제">✕</button></label>`;
    homeworkList.appendChild(li);
  }

  if (homeworkAddBtn && homeworkInput) {
    homeworkAddBtn.addEventListener('click', () => {
      const value = homeworkInput.value.trim();
      if (!value) return;
      addHomeworkItem(value);
      homeworkInput.value = '';
      homeworkInput.focus();
    });

    homeworkInput.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      homeworkAddBtn.click();
    });
  }

  if (homeworkList) {
    homeworkList.addEventListener('click', (e) => {
      const target = e.target;
      if (!(target instanceof HTMLElement)) return;
      if (!target.classList.contains('homework-remove-btn')) return;
      const li = target.closest('li');
      if (li) li.remove();
    });
  }

  sync();
}

function wireScrollReveal(shell) {
  const revealGroups = shell.querySelectorAll('.reveal-group');
  if (!revealGroups.length) return;

  const stageOneGroups = shell.querySelectorAll('.reveal-group[data-reveal-stage="1"]');
  const stageTwoGroups = shell.querySelectorAll('.reveal-group[data-reveal-stage="2"]');
  let stageOneShown = false;
  let stageTwoShown = false;
  let stageTwoTimer = null;

  function revealGroupsNow(elements) {
    elements.forEach((el) => el.classList.add('is-visible'));
  }

  function revealStageOne() {
    if (stageOneShown) return;
    stageOneShown = true;
    revealGroupsNow(stageOneGroups);
  }

  function revealStageTwo() {
    if (stageTwoShown) return;
    stageTwoShown = true;
    revealGroupsNow(stageTwoGroups);
  }

  function queueStageTwoReveal() {
    if (stageTwoShown || stageTwoTimer) return;
    stageTwoTimer = window.setTimeout(() => {
      revealStageTwo();
      stageTwoTimer = null;
    }, 250);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const hasVisibleTarget = entries.some((entry) => entry.isIntersecting);
      if (!hasVisibleTarget) return;

      revealStageOne();
      queueStageTwoReveal();

      if (stageOneShown && stageTwoShown) {
        observer.disconnect();
      }
    },
    {
      threshold: 0.2,
      rootMargin: '0px 0px -10% 0px',
    }
  );

  revealGroups.forEach((group) => observer.observe(group));
}

function wireMegaMenu(shell) {
  const zone = shell.querySelector('#nav-zone');
  const panel = shell.querySelector('#mega-panel');
  const inner = shell.querySelector('#mega-inner');
  const overlay = shell.querySelector('#mega-overlay');
  const triggers = shell.querySelectorAll('[data-mega]');

  let closeTimer = null;

  function setOpen(open) {
    if (open) {
      zone.classList.add('is-open');
      overlay.classList.add('is-visible');
    } else {
      zone.classList.remove('is-open');
      overlay.classList.remove('is-visible');
    }
  }

  function openMega(key) {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
    inner.innerHTML = renderMegaGrid(key);
    setOpen(true);
  }

  function scheduleClose() {
    closeTimer = setTimeout(() => {
      setOpen(false);
      closeTimer = null;
    }, 180);
  }

  triggers.forEach((btn) => {
    btn.addEventListener('mouseenter', () => openMega(btn.getAttribute('data-mega')));
    btn.addEventListener('focus', () => openMega(btn.getAttribute('data-mega')));
  });

  zone.addEventListener('mouseenter', () => {
    if (closeTimer) clearTimeout(closeTimer);
  });
  zone.addEventListener('mouseleave', scheduleClose);

  panel.addEventListener('mouseenter', () => {
    if (closeTimer) clearTimeout(closeTimer);
  });

  overlay.addEventListener('click', () => setOpen(false));
}

function wireDashboard(shell) {
  const board = shell.querySelector('#dash-board');
  if (!board) return;
  const tabs = board.querySelectorAll('[data-dash-tab]');
  const panels = board.querySelectorAll('[data-dash-panel]');

  function activate(key) {
    tabs.forEach((btn) => {
      const on = btn.getAttribute('data-dash-tab') === key;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    panels.forEach((panel) => {
      const on = panel.getAttribute('data-dash-panel') === key;
      panel.classList.toggle('is-active', on);
      if (on) panel.removeAttribute('hidden');
      else panel.setAttribute('hidden', '');
    });
  }

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => activate(btn.getAttribute('data-dash-tab')));
  });
}
