/* 骨架屏：先立骨架、再交叉淡入内容，把等待变成节奏 */

export const style = `
.fx-skel {
  --dur: 1200ms;
  --fade: 240ms;
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: clamp(6px, 2cqh, 12px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 18px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fc 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
}

.fx-skel__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fx-skel__k {
  font-size: clamp(10px, 2.8cqw, 12px);
  font-weight: 600;
  color: var(--md-on-surface-variant, #45483a);
  white-space: nowrap;
}

.fx-skel__replay {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  background: #ffffff;
  color: var(--md-primary, #0b57d0);
  font-family: inherit;
  font-size: clamp(9px, 2.5cqw, 11px);
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}

.fx-skel__card {
  position: relative;
  flex: 1;
  min-height: 0;
  border-radius: 12px;
  border: 1px solid #e3e8f2;
  background: #ffffff;
  overflow: hidden;
}

.fx-skel__layer {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: clamp(4px, 1.5cqh, 11px);
  padding: clamp(7px, 2.2cqw, 14px);
}

/* 骨架层：真实占据和内容一样的版式，不是随便几条灰线 */
.fx-skel__sk {
  opacity: 1;
  transition: opacity var(--fade) ease;
}

.fx-skel__real {
  opacity: 0;
  transform: translateY(4px);
  transition: opacity var(--fade) ease, transform var(--fade) cubic-bezier(.2, .8, .2, 1);
}

.fx-skel.is-loaded .fx-skel__sk { opacity: 0; }
.fx-skel.is-loaded .fx-skel__real { opacity: 1; transform: translateY(0); }

.fx-skel__head {
  display: flex;
  flex: none;
  align-items: center;
  gap: clamp(6px, 2cqw, 10px);
}

.fx-skel__avatar {
  flex: none;
  width: clamp(20px, 6.8cqw, 36px);
  height: clamp(20px, 6.8cqw, 36px);
  border-radius: 50%;
  background: #e4eaf5;
}

.fx-skel__avatar--real {
  display: grid;
  place-items: center;
  background: linear-gradient(150deg, #3f8cff, #0b57d0);
  color: #ffffff;
  font-size: clamp(10px, 2.8cqw, 13px);
  font-weight: 600;
}

.fx-skel__lines {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.fx-skel__b {
  position: relative;
  height: clamp(5px, 1.6cqh, 10px);
  border-radius: 999px;
  background: #e7ecf6;
  overflow: hidden;
}

.fx-skel__b::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(100deg, transparent 18%, rgba(255, 255, 255, .85) 46%, transparent 74%);
  transform: translateX(-100%);
  animation: fx-skel-shine 1.15s linear infinite;
}

.fx-skel.is-loaded .fx-skel__b::after { animation-play-state: paused; }

.fx-skel__b--title { width: 46%; }
.fx-skel__b--meta { width: 28%; height: clamp(5px, 1.6cqh, 8px); }
.fx-skel__b--l1 { width: 100%; }
.fx-skel__b--l2 { width: 92%; }
.fx-skel__b--l3 { width: 64%; }
.fx-skel__b--pill { width: 22%; height: clamp(8px, 2.6cqh, 14px); border-radius: 6px; }

@keyframes fx-skel-shine {
  to { transform: translateX(100%); }
}

.fx-skel__body {
  display: flex;
  flex: 1;
  min-height: 0;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
}

.fx-skel__name {
  font-size: clamp(10px, 3cqw, 14px);
  font-weight: 600;
  line-height: 1.3;
  color: var(--md-on-surface, #1a1c16);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fx-skel__meta {
  font-size: clamp(8px, 2.4cqw, 11px);
  line-height: 1.3;
  color: var(--md-outline, #767969);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fx-skel__text {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  font-size: clamp(9.5px, 2.7cqw, 12px);
  line-height: 1.5;
  color: var(--md-on-surface-variant, #45483a);
}

.fx-skel__pills {
  display: flex;
  flex: none;
  gap: 6px;
}

.fx-skel__pill {
  padding: 2px 7px;
  border-radius: 6px;
  background: var(--md-primary-container, #d8e2ff);
  color: var(--md-on-primary-container, #001a41);
  font-size: clamp(8px, 2.2cqw, 11px);
  line-height: 1.35;
  font-weight: 600;
}

.fx-skel__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: clamp(9px, 2.6cqw, 11px);
  color: var(--md-outline, #767969);
  white-space: nowrap;
}

/* 矮舞台（画廊小卡）里说明文字会挤掉卡片本身，先收起来，弹层里再显示 */
@container (max-height: 200px) {
  .fx-skel__foot { display: none; }
}

.fx-skel__foot b {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-weight: 500;
  color: var(--md-on-surface-variant, #45483a);
}

.fx-skel.is-reduced .fx-skel__b::after { animation: none; opacity: 0; }
.fx-skel.is-reduced .fx-skel__sk,
.fx-skel.is-reduced .fx-skel__real { transition: none; }
`;

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const duration = clamp(num(params.duration, 1200), 600, 2800);
  const fade = clamp(num(params.fade, 240), 120, 600);
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-skel';
  wrap.style.setProperty('--dur', duration + 'ms');
  wrap.style.setProperty('--fade', fade + 'ms');
  if (reduced) wrap.classList.add('is-reduced');

  wrap.innerHTML = [
    '<div class="fx-skel__top">',
    '  <span class="fx-skel__k">加载态 · skeleton → content</span>',
    '  <button class="fx-skel__replay" type="button">重新加载</button>',
    '</div>',
    '<div class="fx-skel__card">',
    '  <div class="fx-skel__layer fx-skel__sk">',
    '    <div class="fx-skel__head"><div class="fx-skel__avatar"></div>',
    '      <div class="fx-skel__lines"><div class="fx-skel__b fx-skel__b--title"></div><div class="fx-skel__b fx-skel__b--meta"></div></div>',
    '    </div>',
    '    <div class="fx-skel__lines"><div class="fx-skel__b fx-skel__b--l1"></div><div class="fx-skel__b fx-skel__b--l2"></div><div class="fx-skel__b fx-skel__b--l3"></div></div>',
    '    <div class="fx-skel__pills"><div class="fx-skel__b fx-skel__b--pill"></div><div class="fx-skel__b fx-skel__b--pill"></div></div>',
    '  </div>',
    '  <div class="fx-skel__layer fx-skel__real">',
    '    <div class="fx-skel__head"><div class="fx-skel__avatar fx-skel__avatar--real">LY</div>',
    '      <div class="fx-skel__lines"><div class="fx-skel__name">林一 · 产品设计师</div><div class="fx-skel__meta">2 分钟前 · 已读</div></div>',
    '    </div>',
    '    <div class="fx-skel__body">',
    '      <div class="fx-skel__text">把加载态也当成设计的一部分：先立骨架，再让内容交叉淡入，等待就有了节奏。</div>',
    '    </div>',
    '    <div class="fx-skel__pills"><span class="fx-skel__pill">骨架屏</span><span class="fx-skel__pill">加载态</span></div>',
    '  </div>',
    '</div>',
    '<div class="fx-skel__foot"><span>骨架停留 <b>' + duration + 'ms</b></span><span>淡入 <b>' + fade + 'ms</b></span></div>'
  ].join('');
  stage.appendChild(wrap);

  const replay = wrap.querySelector('.fx-skel__replay');
  let alive = true;
  let timer = 0;
  let phase = 0;

  const toSkeleton = () => {
    wrap.classList.remove('is-loaded');
    phase = 0;
  };

  const toContent = () => {
    wrap.classList.add('is-loaded');
    phase = 1;
  };

  const advance = () => {
    if (!alive) return;
    if (phase === 0) {
      toContent();
      timer = setTimeout(advance, 2400);
    } else {
      toSkeleton();
      timer = setTimeout(advance, duration);
    }
  };

  const restart = () => {
    clearTimeout(timer);
    toSkeleton();
    if (reduced) {
      toContent();
      return;
    }
    timer = setTimeout(advance, duration);
  };

  replay.addEventListener('click', (event) => {
    event.stopPropagation();
    restart();
  });

  wrap.addEventListener('click', (event) => {
    event.stopPropagation();
    restart();
  });

  if (reduced) {
    toContent();
  } else {
    timer = setTimeout(advance, duration);
  }

  return () => {
    alive = false;
    clearTimeout(timer);
  };
}
