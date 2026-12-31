/* 滚动呈现：仿官网迷你落地页，各区块滚入容器视口时依次上浮淡入 */

export const style = `
.fx-reveal {
  --d: 20px;
  --dur: 600ms;
  container-type: size;
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 14px;
  overflow: hidden;
  isolation: isolate;
  background: var(--md-surface, #f9f9ff);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  box-shadow: 0 10px 26px -22px rgba(16, 28, 52, .35);
}

/* 顶部 3px 进度条：反映容器滚到了哪里 */
.fx-reveal__track {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 3;
  height: 3px;
  background: var(--md-surface-container-high, #e6e9f1);
}

.fx-reveal__fill {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 0 2px 2px 0;
  background: linear-gradient(90deg, var(--md-primary, #0b57d0), #6aa6ff);
  transform-origin: 0 50%;
  transform: scaleX(0);
  transition: transform .12s linear;
}

/* 滚动容器：上下用遮罩淡出，隐藏原生滚动条 */
.fx-reveal__scroll {
  position: absolute;
  inset: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 14px clamp(14px, 4.4cqw, 28px) 46px;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 14px, #000 calc(100% - 28px), transparent 100%);
  mask-image: linear-gradient(to bottom, transparent 0, #000 14px, #000 calc(100% - 28px), transparent 100%);
}

.fx-reveal__scroll::-webkit-scrollbar { display: none; }

.fx-reveal__site {
  display: grid;
  gap: clamp(10px, 3cqw, 18px);
}

/* 入场基底：默认沉在下方且透明，进入视口后由 JS 加 .is-in */
.fx-reveal__item {
  opacity: 0;
  transform: translateY(var(--d));
  transition:
    opacity var(--dur, 600ms) cubic-bezier(.2, .9, .25, 1.08),
    transform var(--dur, 600ms) cubic-bezier(.2, .9, .25, 1.08);
  will-change: opacity, transform;
}

.fx-reveal__item.is-in {
  opacity: 1;
  transform: translateY(0);
}

/* ---------- 迷你落地页：导航 ---------- */
.rv-nav {
  display: flex;
  align-items: center;
  gap: 10px;
  height: clamp(30px, 8cqw, 40px);
  padding: 0 clamp(10px, 3cqw, 16px);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  border-radius: 999px;
  background: var(--md-surface-container-lowest, #ffffff);
  box-shadow: 0 6px 14px -12px rgba(16, 28, 52, .3);
}

.rv-brand {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  font-family: var(--mono, monospace);
  font-size: clamp(9px, 2.4cqw, 12px);
  font-weight: 700;
  letter-spacing: .16em;
  color: var(--md-on-surface, #191c22);
}

.rv-logo {
  width: 14px;
  height: 14px;
  border-radius: 5px;
  background: linear-gradient(135deg, var(--md-primary, #0b57d0), #6aa6ff);
  box-shadow: inset 0 0 0 2px rgba(255, 255, 255, .5);
}

.rv-links {
  display: flex;
  gap: clamp(6px, 2.2cqw, 14px);
  margin-left: auto;
  font-size: clamp(8.5px, 2.2cqw, 11px);
  color: var(--md-on-surface-variant, #424752);
}

.rv-links i { font-style: normal; }

.rv-nav-cta {
  flex: none;
  display: inline-flex;
  align-items: center;
  height: clamp(20px, 5.6cqw, 26px);
  padding: 0 clamp(8px, 2.6cqw, 13px);
  border-radius: 999px;
  background: var(--md-primary, #0b57d0);
  color: #ffffff;
  font-size: clamp(8.5px, 2.2cqw, 11px);
  font-weight: 600;
}

/* ---------- 首屏文案 ---------- */
.rv-hero {
  display: grid;
  justify-items: center;
  gap: clamp(6px, 1.8cqw, 10px);
  padding: clamp(8px, 3cqw, 20px) 0 clamp(4px, 1.5cqw, 8px);
  text-align: center;
}

.rv-kicker {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px clamp(8px, 2.4cqw, 12px);
  border-radius: 999px;
  background: var(--md-primary-container, #d8e2ff);
  color: var(--md-on-primary-container, #001a41);
  font-size: clamp(8px, 2.1cqw, 11px);
  font-weight: 600;
  letter-spacing: .04em;
}

.rv-kicker::before {
  content: "";
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--md-primary, #0b57d0);
}

.rv-h1 {
  font-size: clamp(19px, 6cqw, 34px);
  line-height: 1.16;
  letter-spacing: -.02em;
  font-weight: 700;
  color: var(--md-on-surface, #191c22);
}

.rv-h1 em {
  font-style: normal;
  color: var(--md-primary, #0b57d0);
}

.rv-lead {
  max-width: 26ch;
  font-size: clamp(10px, 2.8cqw, 13.5px);
  line-height: 1.6;
  color: var(--md-on-surface-variant, #424752);
}

.rv-actions {
  display: flex;
  gap: 8px;
  margin-top: 2px;
}

.rv-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: clamp(26px, 7cqw, 36px);
  padding: 0 clamp(12px, 3.4cqw, 18px);
  border-radius: 999px;
  background: var(--md-primary, #0b57d0);
  color: #ffffff;
  font-size: clamp(9.5px, 2.5cqw, 12px);
  font-weight: 600;
  white-space: nowrap;
  box-shadow: 0 10px 18px -12px rgba(11, 87, 208, .8);
}

.rv-btn--ghost {
  background: transparent;
  color: var(--md-primary, #0b57d0);
  box-shadow: inset 0 0 0 1px var(--md-outline-variant, #c2c7d3);
}

/* ---------- 首屏主视觉 ---------- */
.rv-visual {
  position: relative;
  height: clamp(96px, 30cqw, 176px);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  border-radius: clamp(14px, 4cqw, 22px);
  overflow: hidden;
  background: radial-gradient(120% 120% at 18% 8%, #dbe7ff 0%, #eef4ff 46%, #ffffff 100%);
}

.rv-visual::before {
  content: "";
  position: absolute;
  left: -26%;
  bottom: -78%;
  width: 96%;
  aspect-ratio: 1;
  border-radius: 50%;
  border: 1px solid rgba(11, 87, 208, .16);
  box-shadow:
    0 0 0 22px rgba(11, 87, 208, .045),
    0 0 0 46px rgba(11, 87, 208, .03);
}

.rv-orb {
  position: absolute;
  right: -6%;
  top: -34%;
  width: 58%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #ffffff 0%, #9cc2ff 24%, #2f73e8 62%, #0b3fa0 100%);
  box-shadow: 0 18px 40px -18px rgba(11, 87, 208, .55);
}

.rv-win {
  position: absolute;
  left: 8%;
  bottom: 14%;
  display: grid;
  gap: 4px;
  width: 38%;
  padding: 8px 9px;
  border: 1px solid rgba(194, 199, 211, .85);
  border-radius: 10px;
  background: rgba(255, 255, 255, .92);
  box-shadow: 0 12px 24px -16px rgba(16, 28, 52, .45);
}

.rv-win i,
.rv-win b {
  display: block;
  height: 4px;
  border-radius: 99px;
  background: #d3dff4;
}

.rv-win .rv-win__dot {
  width: 8px;
  height: 8px;
  margin-bottom: 2px;
  border-radius: 50%;
  background: linear-gradient(135deg, #0b57d0, #6aa6ff);
}

.rv-win .short { width: 58%; }

.rv-pill {
  position: absolute;
  left: 8%;
  top: 12%;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: clamp(20px, 5.4cqw, 26px);
  padding: 0 clamp(8px, 2.4cqw, 12px);
  border: 1px solid rgba(194, 199, 211, .8);
  border-radius: 999px;
  background: rgba(255, 255, 255, .9);
  color: var(--md-on-surface, #191c22);
  font-size: clamp(8px, 2.1cqw, 10.5px);
  font-weight: 600;
  white-space: nowrap;
  box-shadow: 0 8px 16px -12px rgba(16, 28, 52, .4);
}

.rv-pill::before {
  content: "";
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--md-primary, #0b57d0);
  box-shadow: 0 0 0 3px rgba(11, 87, 208, .16);
}

/* ---------- 数据 ---------- */
.rv-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(6px, 2cqw, 12px);
}

.rv-stat {
  display: grid;
  gap: 1px;
  padding: clamp(8px, 2.4cqw, 13px) clamp(8px, 2cqw, 12px);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  border-radius: clamp(10px, 2.8cqw, 14px);
  background: var(--md-surface-container-lowest, #ffffff);
}

.rv-stat strong {
  font-size: clamp(15px, 4.4cqw, 24px);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -.02em;
  color: var(--md-primary, #0b57d0);
  font-variant-numeric: tabular-nums;
}

.rv-stat span {
  font-size: clamp(8px, 2.1cqw, 11px);
  color: var(--md-on-surface-variant, #424752);
}

/* ---------- 特性 ---------- */
.rv-head {
  display: grid;
  gap: 3px;
}

.rv-eyebrow {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2cqw, 10px);
  font-weight: 600;
  letter-spacing: .22em;
  color: var(--md-primary, #0b57d0);
}

.rv-h2 {
  font-size: clamp(15px, 4.2cqw, 23px);
  font-weight: 700;
  letter-spacing: -.015em;
  line-height: 1.25;
  color: var(--md-on-surface, #191c22);
}

.rv-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(6px, 1.8cqw, 12px);
}

.rv-feat {
  display: grid;
  gap: 3px;
  align-content: start;
  padding: clamp(9px, 2.6cqw, 15px);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  border-radius: clamp(11px, 3cqw, 16px);
  background: var(--md-surface-container-lowest, #ffffff);
  box-shadow: 0 10px 20px -20px rgba(16, 28, 52, .35);
}

.rv-ico {
  display: grid;
  place-items: center;
  width: clamp(20px, 5.6cqw, 30px);
  height: clamp(20px, 5.6cqw, 30px);
  margin-bottom: 4px;
  border-radius: clamp(7px, 2cqw, 10px);
}

.rv-ico svg {
  width: 58%;
  height: 58%;
}

.rv-ico--a { background: #0b57d0; color: #ffffff; }
.rv-ico--b { background: #d8e2ff; color: #0b3fa0; }
.rv-ico--c { background: #c2e8ff; color: #005f80; }
.rv-ico--d { background: #e4dcff; color: #5b3fc4; }

.rv-feat strong {
  font-size: clamp(10.5px, 2.8cqw, 14px);
  font-weight: 600;
  color: var(--md-on-surface, #191c22);
}

.rv-feat p {
  font-size: clamp(8.5px, 2.2cqw, 11.5px);
  line-height: 1.5;
  color: var(--md-on-surface-variant, #424752);
}

/* ---------- 评价 ---------- */
.rv-quote {
  display: grid;
  gap: clamp(8px, 2.2cqw, 12px);
  padding: clamp(11px, 3.2cqw, 20px);
  border-radius: clamp(12px, 3.4cqw, 18px);
  background: var(--md-primary-container, #d8e2ff);
}

.rv-quote p {
  font-size: clamp(11px, 3cqw, 16px);
  font-weight: 600;
  line-height: 1.6;
  color: var(--md-on-primary-container, #001a41);
}

.rv-who {
  display: flex;
  align-items: center;
  gap: 8px;
}

.rv-avatar {
  flex: none;
  width: clamp(20px, 5.6cqw, 28px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #ffffff, #8fb6ff 45%, #2f6fe0);
  box-shadow: 0 0 0 2px #ffffff;
}

.rv-who strong {
  display: block;
  font-size: clamp(9px, 2.4cqw, 12px);
  color: var(--md-on-primary-container, #001a41);
}

.rv-who em {
  font-style: normal;
  font-size: clamp(8px, 2.1cqw, 10.5px);
  color: rgba(0, 26, 65, .62);
}

/* ---------- 行动横幅 ---------- */
.rv-banner {
  position: relative;
  display: grid;
  justify-items: center;
  gap: clamp(4px, 1.4cqw, 8px);
  padding: clamp(14px, 4.4cqw, 26px) clamp(12px, 3cqw, 20px);
  border-radius: clamp(14px, 3.8cqw, 20px);
  overflow: hidden;
  text-align: center;
  color: #ffffff;
  background: radial-gradient(120% 160% at 12% 0%, #2f73e8 0%, #0b57d0 52%, #083a8f 100%);
  box-shadow: 0 20px 32px -22px rgba(11, 87, 208, .7);
}

.rv-banner::after {
  content: "";
  position: absolute;
  right: -28px;
  top: -36px;
  width: 110px;
  aspect-ratio: 1;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, .22);
  box-shadow: 0 0 0 18px rgba(255, 255, 255, .06);
}

.rv-banner h4,
.rv-banner p,
.rv-banner .rv-btn { position: relative; }

.rv-banner h4 {
  font-size: clamp(14px, 4.2cqw, 22px);
  font-weight: 700;
  letter-spacing: -.015em;
}

.rv-banner p {
  font-size: clamp(9px, 2.4cqw, 12px);
  color: rgba(255, 255, 255, .78);
}

.rv-btn--light {
  margin-top: clamp(4px, 1.4cqw, 8px);
  background: #ffffff;
  color: #0b57d0;
  box-shadow: 0 8px 16px -10px rgba(0, 0, 0, .4);
}

/* ---------- 页脚 ---------- */
.rv-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 2px 2px 4px;
  font-size: clamp(8px, 2.1cqw, 10.5px);
  color: var(--md-on-surface-variant, #424752);
  white-space: nowrap;
}

.rv-foot .rv-brand { letter-spacing: .14em; }
.rv-foot .rv-logo { width: 11px; height: 11px; border-radius: 4px; }

/* 画廊小卡片里高度只有一百多像素：先收起导语与按钮，让首屏只留导航 + 标题，别被提示胶囊压住 */
@container (max-height: 260px) {
  .rv-lead,
  .rv-actions { display: none; }
  .rv-hero { padding-top: 2px; }
  .fx-reveal__site { gap: 8px; }
}

/* 底部滚动提示胶囊：滚动后淡出 */
.fx-reveal__hint {
  position: absolute;
  left: 50%;
  bottom: 12px;
  z-index: 4;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 12px;
  border-radius: 999px;
  background: var(--md-on-surface, #191c22);
  color: var(--md-surface, #f9f9ff);
  font-size: 10.5px;
  letter-spacing: .06em;
  white-space: nowrap;
  pointer-events: none;
  opacity: .94;
  transform: translate(-50%, 0);
  transition: opacity .3s ease, transform .3s ease;
}

.fx-reveal__hint.is-hidden {
  opacity: 0;
  transform: translate(-50%, 8px);
}

.fx-reveal__arrow {
  display: inline-block;
  font-size: 11px;
  animation: fx-reveal-nudge 1.4s ease-in-out infinite;
}

@keyframes fx-reveal-nudge {
  0%, 100% { transform: translateY(-1px); }
  50% { transform: translateY(2px); }
}

/* 降低动态效果偏好：直接显示全部内容，不再过渡 */
.fx-reveal.is-reduced .fx-reveal__item {
  opacity: 1;
  transform: none;
  transition: none;
}

.fx-reveal.is-reduced .fx-reveal__arrow { animation: none; }
`;

const ICON_SPARK = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/></svg>';
const ICON_LAYERS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 4l8 4-8 4-8-4z" fill="currentColor" stroke="none"/><path d="M4 13l8 4 8-4" stroke-linecap="round"/></svg>';
const ICON_BOLT = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 3 5 13.2h4.7L9 21l8.8-10.4h-4.9z"/></svg>';
const ICON_HISTORY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5"/><path d="M4.5 4.6v4h4"/><path d="M12 8.5V12l2.6 1.8"/></svg>';

// 一个虚构产品的迷你落地页：每块单独作为滚动入场的观察目标
const PAGE = `
  <header class="fx-reveal__item rv-nav">
    <span class="rv-brand"><i class="rv-logo"></i>AURORA</span>
    <span class="rv-links"><i>产品</i><i>方案</i><i>定价</i></span>
    <span class="rv-nav-cta">免费开始</span>
  </header>

  <section class="fx-reveal__item rv-hero">
    <span class="rv-kicker">NEW · AURORA 2.0 已上线</span>
    <h3 class="rv-h1">把灵感，<br>变成<em>作品</em>。</h3>
    <p class="rv-lead">给创作者的一体化工作台——想、画、写，都在同一块画布。</p>
    <div class="rv-actions">
      <span class="rv-btn">开始创作</span>
      <span class="rv-btn rv-btn--ghost">看演示</span>
    </div>
  </section>

  <section class="fx-reveal__item rv-visual" aria-hidden="true">
    <span class="rv-orb"></span>
    <span class="rv-pill">12 人在线协作</span>
    <span class="rv-win">
      <i class="rv-win__dot"></i>
      <b></b>
      <b class="short"></b>
    </span>
  </section>

  <div class="rv-stats">
    <div class="fx-reveal__item rv-stat"><strong>12k+</strong><span>创作者</span></div>
    <div class="fx-reveal__item rv-stat"><strong>98%</strong><span>好评率</span></div>
    <div class="fx-reveal__item rv-stat"><strong>4.9</strong><span>平均评分</span></div>
  </div>

  <div class="fx-reveal__item rv-head">
    <span class="rv-eyebrow">WHY AURORA</span>
    <h4 class="rv-h2">你只管专心创作</h4>
  </div>

  <div class="rv-grid">
    <div class="fx-reveal__item rv-feat">
      <span class="rv-ico rv-ico--a">${ICON_SPARK}</span>
      <strong>无限画布</strong>
      <p>不设边框，灵感随便铺开。</p>
    </div>
    <div class="fx-reveal__item rv-feat">
      <span class="rv-ico rv-ico--b">${ICON_LAYERS}</span>
      <strong>实时协作</strong>
      <p>和同伴在同一页上碰想法。</p>
    </div>
    <div class="fx-reveal__item rv-feat">
      <span class="rv-ico rv-ico--c">${ICON_BOLT}</span>
      <strong>极速导出</strong>
      <p>一键输出高清成稿与切图。</p>
    </div>
    <div class="fx-reveal__item rv-feat">
      <span class="rv-ico rv-ico--d">${ICON_HISTORY}</span>
      <strong>版本时光机</strong>
      <p>每一步都回得去。</p>
    </div>
  </div>

  <section class="fx-reveal__item rv-quote">
    <p>“以前要开三个软件，现在一块画布就够了。”</p>
    <div class="rv-who">
      <i class="rv-avatar"></i>
      <span><strong>林小满</strong><em>独立设计师 · 用了 2 年</em></span>
    </div>
  </section>

  <section class="fx-reveal__item rv-banner">
    <h4>准备好了吗？</h4>
    <p>三分钟上手，把下一个想法做出来。</p>
    <span class="rv-btn rv-btn--light">免费开始创作</span>
  </section>

  <footer class="fx-reveal__item rv-foot">
    <span class="rv-brand"><i class="rv-logo"></i>AURORA</span>
    <span>© 2026 AURORA</span>
  </footer>
`;

export function mount(stage, params, options = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'fx-reveal';

  const distance = Math.min(Math.max(Number(params.distance) || 20, 0), 60);
  const duration = Math.min(Math.max(Number(params.duration) || 600, 150), 2000);
  const stagger = Math.min(Math.max(Number(params.stagger) || 70, 0), 300);

  wrap.style.setProperty('--d', distance + 'px');
  wrap.style.setProperty('--dur', duration + 'ms');

  wrap.innerHTML = [
    '<span class="fx-reveal__track"><i class="fx-reveal__fill"></i></span>',
    '<div class="fx-reveal__scroll"><div class="fx-reveal__site">' + PAGE + '</div></div>',
    '<span class="fx-reveal__hint"><span class="fx-reveal__arrow">↓</span>向下滚动看官网</span>'
  ].join('');
  stage.appendChild(wrap);

  const scroller = wrap.querySelector('.fx-reveal__scroll');
  const fill = wrap.querySelector('.fx-reveal__fill');
  const hint = wrap.querySelector('.fx-reveal__hint');

  const items = [...wrap.querySelectorAll('.fx-reveal__item')];
  const reduced = Boolean(options.reducedMotion);
  let observer = null;

  if (reduced) {
    wrap.classList.add('is-reduced');
  } else {
    // 观察根是滚动容器本身：区块从容器底部露头就算进入视口
    observer = new IntersectionObserver((entries) => {
      let step = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const item = entry.target;
        observer.unobserve(item);              // 入场过的不再重复触发

        // 同一批进入视口的区块依次排队：各自带 step × stagger 的延迟
        item.style.transitionDelay = Math.min(step++, 6) * stagger + 'ms';
        item.classList.add('is-in');
      });
    }, { root: scroller, threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    items.forEach((item) => observer.observe(item));
  }

  // 进度条 + 提示胶囊：scroll 事件用 rAF 合并，进度只改 transform
  let frame = 0;
  const onScroll = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const max = scroller.scrollHeight - scroller.clientHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, scroller.scrollTop / max)) : 0;
      fill.style.transform = 'scaleX(' + progress.toFixed(3) + ')';
      hint.classList.toggle('is-hidden', scroller.scrollTop > 8);
    });
  };
  scroller.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  return () => {
    scroller.removeEventListener('scroll', onScroll);
    if (observer) observer.disconnect();
    cancelAnimationFrame(frame);
  };
}
