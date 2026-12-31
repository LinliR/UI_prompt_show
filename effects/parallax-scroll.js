/* 视差滚动：三层山脊各有各的速度，内容从风景上滑过去 */

export const style = `
.fx-parallax {
  --far: 0.14;
  --near: 0.55;
  container-type: size;
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 14px;
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  scrollbar-width: none;
  isolation: isolate;
  background: #050c1c;
  border: 1px solid rgba(140, 180, 255, .22);
  box-shadow: 0 14px 30px -24px rgba(2, 6, 16, .9);
}

.fx-parallax::-webkit-scrollbar { display: none; }

/* 固定在容器里的风景：flow 用负外边距叠到它上面 */
.fx-parallax__scene {
  position: sticky;
  top: 0;
  z-index: 0;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
  background: linear-gradient(180deg, #050c1c 0%, #0b1c3c 40%, #173561 72%, #2c5a94 100%);
}

.fx-parallax__stars {
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(1.4px 1.4px at 18% 16%, rgba(255, 255, 255, .9), transparent),
    radial-gradient(1.2px 1.2px at 34% 9%, rgba(210, 228, 255, .7), transparent),
    radial-gradient(1.6px 1.6px at 52% 21%, rgba(255, 255, 255, .8), transparent),
    radial-gradient(1.2px 1.2px at 68% 12%, rgba(200, 222, 255, .7), transparent),
    radial-gradient(1.5px 1.5px at 82% 26%, rgba(255, 255, 255, .85), transparent),
    radial-gradient(1.1px 1.1px at 12% 32%, rgba(210, 228, 255, .6), transparent),
    radial-gradient(1.3px 1.3px at 44% 33%, rgba(255, 255, 255, .55), transparent),
    radial-gradient(1.2px 1.2px at 90% 40%, rgba(210, 228, 255, .5), transparent);
  opacity: .9;
  animation: fx-parallax-twinkle 4.5s ease-in-out infinite alternate;
  will-change: transform;
}

.fx-parallax__moon {
  position: absolute;
  right: 15%;
  top: 11%;
  width: clamp(24px, 8cqw, 52px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle at 36% 32%, #ffffff 0%, #dbe9ff 38%, #9cc0ff 72%, #6f9dea 100%);
  box-shadow:
    0 0 26px rgba(170, 205, 255, .55),
    0 0 70px rgba(90, 150, 255, .35);
}

.fx-parallax__layer {
  position: absolute;
  left: -2%;
  right: -2%;
  will-change: transform;
}

.fx-parallax__layer svg {
  display: block;
  width: 100%;
  height: 100%;
}

/* 三段高度都超出容器底部，上移时不会露出天幕的缺口 */
.fx-parallax__layer--far { top: 10%; height: 115%; }
.fx-parallax__layer--mid { top: 20%; height: 125%; }
.fx-parallax__layer--near { top: 30%; height: 130%; }

.fx-parallax__horizon {
  position: absolute;
  left: 0;
  right: 0;
  top: 52%;
  height: 26%;
  background: radial-gradient(58% 100% at 50% 100%, rgba(110, 165, 255, .32), transparent 70%);
}

/* ---------- 滚动内容 ---------- */
.fx-parallax__flow {
  position: relative;
  z-index: 1;
  display: grid;
  align-content: start;
  gap: clamp(24px, 9cqh, 52px);
  margin-top: -100cqh;
  padding: 46cqh clamp(14px, 5.5cqw, 34px) 46cqh;
}

.fx-parallax__hero { display: grid; gap: 6px; justify-items: start; }

.fx-parallax__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 11px);
  font-weight: 600;
  letter-spacing: .26em;
  color: #8fb8ff;
  text-shadow: 0 2px 10px rgba(4, 10, 26, .7);
}

.fx-parallax__hero h3 {
  font-size: clamp(26px, 8.4cqw, 56px);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -.02em;
  color: #f4f8ff;
  text-shadow: 0 8px 28px rgba(3, 8, 22, .65);
}

.fx-parallax__hero p {
  max-width: 26ch;
  font-size: clamp(11px, 3cqw, 15px);
  line-height: 1.65;
  color: rgba(214, 228, 252, .82);
  text-shadow: 0 2px 12px rgba(3, 8, 22, .7);
}

.fx-parallax__card {
  display: grid;
  gap: 4px;
  justify-items: start;
  padding: clamp(12px, 3.6cqw, 20px);
  border-radius: clamp(12px, 3.4cqw, 18px);
  background: rgba(7, 15, 32, .62);
  border: 1px solid rgba(150, 190, 255, .2);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  box-shadow: 0 16px 30px -22px rgba(0, 0, 0, .8);
}

.fx-parallax__card span {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.1cqw, 10px);
  letter-spacing: .22em;
  color: #8fb8ff;
}

.fx-parallax__card h4 {
  font-size: clamp(15px, 4.4cqw, 22px);
  font-weight: 700;
  color: #f0f6ff;
}

.fx-parallax__card p {
  font-size: clamp(10px, 2.8cqw, 13px);
  line-height: 1.6;
  color: rgba(206, 222, 248, .74);
}

.fx-parallax__hint {
  position: absolute;
  left: 50%;
  bottom: 10px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 11px;
  border-radius: 999px;
  background: rgba(236, 243, 255, .92);
  color: #10254a;
  font-size: 10px;
  letter-spacing: .08em;
  white-space: nowrap;
  transform: translateX(-50%);
  transition: opacity .3s ease, transform .3s ease;
}

.fx-parallax__hint.is-hidden {
  opacity: 0;
  transform: translate(-50%, 6px);
}

/* 小卡片里不放提示胶囊，避免压住首屏文案 */
@container (max-height: 240px) {
  .fx-parallax__hint { display: none; }
}

@keyframes fx-parallax-twinkle {
  from { opacity: .65; }
  to { opacity: .95; }
}

/* 降低动效偏好：山脊不动、星星不闪，内容照常滚动 */
.fx-parallax.is-reduced .fx-parallax__stars { animation: none; }
`;

const HILL_FAR = '<svg viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 200V128L34 112L62 124L96 96L128 118L164 92L196 112L232 98L268 120L304 102L336 122L372 104L400 118V200Z" fill="#2b4d80"/></svg>';
const HILL_MID = '<svg viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 200V148L30 128L58 144L92 112L124 138L160 120L188 136L222 106L252 132L286 116L318 140L350 120L382 136L400 128V200Z" fill="#15294a"/></svg>';
const HILL_NEAR = '<svg viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 200V158L26 146L54 156L84 138L112 152L146 140L178 156L210 144L242 158L276 146L308 160L340 148L370 158L400 150V200Z" fill="#081327"/></svg>';

const FLOW = `
  <section class="fx-parallax__hero">
    <span class="fx-parallax__kicker">PARALLAX / SCROLL</span>
    <h3>穿过山谷</h3>
    <p>向下滚动：远处山脊几乎不动，近处山丘先一步退场。</p>
  </section>
  <section class="fx-parallax__card">
    <span>01 / 星轨</span>
    <h4>天空在很远的地方</h4>
    <p>星点层只跟着挪一点点，像隔着很远的距离。</p>
  </section>
  <section class="fx-parallax__card">
    <span>02 / 山脊</span>
    <h4>中景按自己的节奏</h4>
    <p>远景和近景之间再插一层，中段就不会断层。</p>
  </section>
  <section class="fx-parallax__card">
    <span>03 / 抵达</span>
    <h4>三层速度，深度就出来了</h4>
    <p>内容以 1 倍速上升，山脊分别以更慢的速度跟随。</p>
  </section>
`;

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const farSpeed = clamp(num(params.far, 0.14), 0, 0.5);
  const nearSpeed = clamp(num(params.near, 0.55), 0.05, 1);
  const midSpeed = (farSpeed + nearSpeed) / 2;
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-parallax';
  if (reduced) wrap.classList.add('is-reduced');
  wrap.style.setProperty('--far', String(farSpeed));
  wrap.style.setProperty('--near', String(nearSpeed));
  wrap.innerHTML = [
    '<div class="fx-parallax__scene" aria-hidden="true">',
    '  <span class="fx-parallax__stars"></span>',
    '  <span class="fx-parallax__moon"></span>',
    '  <span class="fx-parallax__horizon"></span>',
    '  <span class="fx-parallax__layer fx-parallax__layer--far">' + HILL_FAR + '</span>',
    '  <span class="fx-parallax__layer fx-parallax__layer--mid">' + HILL_MID + '</span>',
    '  <span class="fx-parallax__layer fx-parallax__layer--near">' + HILL_NEAR + '</span>',
    '  <span class="fx-parallax__hint">↓ 向下滚动穿越山谷</span>',
    '</div>',
    '<div class="fx-parallax__flow">' + FLOW + '</div>'
  ].join('');
  stage.appendChild(wrap);

  const scene = wrap.querySelector('.fx-parallax__scene');
  const stars = wrap.querySelector('.fx-parallax__stars');
  const far = wrap.querySelector('.fx-parallax__layer--far');
  const mid = wrap.querySelector('.fx-parallax__layer--mid');
  const near = wrap.querySelector('.fx-parallax__layer--near');
  const hint = wrap.querySelector('.fx-parallax__hint');

  let frame = 0;

  // 每层位移 = 滚动进度 × 容器高度 × 速度；速度越小，动得越少
  const update = () => {
    frame = 0;
    const max = wrap.scrollHeight - wrap.clientHeight;
    const progress = max > 0 ? clamp(wrap.scrollTop / max, 0, 1) : 0;
    const height = wrap.clientHeight;
    hint.classList.toggle('is-hidden', wrap.scrollTop > 8);
    if (reduced) return;

    far.style.transform = 'translate3d(0,' + (-progress * height * farSpeed).toFixed(2) + 'px,0)';
    mid.style.transform = 'translate3d(0,' + (-progress * height * midSpeed).toFixed(2) + 'px,0)';
    near.style.transform = 'translate3d(0,' + (-progress * height * nearSpeed).toFixed(2) + 'px,0)';
    stars.style.transform = 'translate3d(0,' + (-progress * height * farSpeed * 0.35).toFixed(2) + 'px,0)';
  };

  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  wrap.addEventListener('scroll', onScroll, { passive: true });
  const observer = new ResizeObserver(onScroll);
  observer.observe(wrap);
  requestAnimationFrame(update);

  return () => {
    wrap.removeEventListener('scroll', onScroll);
    observer.disconnect();
    cancelAnimationFrame(frame);
  };
}
