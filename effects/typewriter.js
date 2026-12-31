/* 打字机：逐字敲出、停留、退格，再换下一句循环 */

export const style = `
.fx-type {
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(6px, 2.4cqw, 14px);
  width: 100%;
  height: 100%;
  padding: clamp(14px, 4.6cqw, 30px);
  box-sizing: border-box;
  border-radius: 14px;
  overflow: hidden;
  isolation: isolate;
  background:
    radial-gradient(110% 120% at 100% 0%, #eaf1ff 0%, transparent 52%),
    linear-gradient(180deg, #ffffff 0%, #f3f6fc 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  box-shadow: 0 10px 26px -22px rgba(16, 28, 52, .35);
}

.fx-type__k {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  font-weight: 500;
  letter-spacing: .24em;
  color: var(--md-primary, #0b57d0);
}

.fx-type__line {
  display: flex;
  align-items: center;
  min-height: 1.35em;
  font-size: clamp(19px, 6.2cqw, 42px);
  font-weight: 700;
  letter-spacing: -.015em;
  line-height: 1.35;
  color: var(--md-on-surface, #191c22);
  white-space: nowrap;
}

.fx-type__caret {
  flex: none;
  width: clamp(3px, .9cqw, 5px);
  height: 1.06em;
  margin-left: clamp(2px, .7cqw, 5px);
  border-radius: 2px;
  background: var(--md-primary, #0b57d0);
  box-shadow: 0 0 10px rgba(60, 120, 255, .45);
  animation: fx-type-blink 1s steps(2, jump-none) infinite;
}

.fx-type__foot {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.1cqw, 10.5px);
  letter-spacing: .08em;
  color: var(--md-on-surface-variant, #424752);
  opacity: .62;
}

@keyframes fx-type-blink {
  50% { opacity: 0; }
}

/* 降低动效偏好：直接给完整句子，光标不闪 */
.fx-type.is-reduced .fx-type__caret { animation: none; }
`;

const PHRASES = [
  '把灵感，变成作品。',
  '把细节，做到极致。',
  '把复杂，留给自己。'
];

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const typeMs = clamp(num(params.typeMs, 100), 30, 220);
  const holdMs = clamp(num(params.holdMs, 1000), 200, 3000);
  const deleteMs = Math.max(22, Math.round(typeMs * 0.45));
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fx-type';
  wrap.innerHTML = [
    '<span class="fx-type__k">TYPEWRITER / CONSOLE</span>',
    '<div class="fx-type__line"><span class="fx-type__text"></span><i class="fx-type__caret" aria-hidden="true"></i></div>',
    '<span class="fx-type__foot">自动循环 · 3 句文案</span>'
  ].join('');
  stage.appendChild(wrap);

  const textEl = wrap.querySelector('.fx-type__text');

  if (reduced) {
    wrap.classList.add('is-reduced');
    textEl.textContent = PHRASES[0];
    return () => wrap.remove();
  }

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;
  let timer = 0;
  let alive = true;

  const step = () => {
    if (!alive) return;
    const phrase = PHRASES[phraseIndex];

    if (!deleting) {
      charIndex += 1;
      textEl.textContent = phrase.slice(0, charIndex);
      if (charIndex >= phrase.length) {
        deleting = true;
        timer = setTimeout(step, holdMs);     // 敲完整句，停一会儿
        return;
      }
      timer = setTimeout(step, typeMs);
      return;
    }

    charIndex -= 1;
    textEl.textContent = phrase.slice(0, charIndex);
    if (charIndex <= 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % PHRASES.length;
      timer = setTimeout(step, 320);          // 退完换句前的短停
      return;
    }
    timer = setTimeout(step, deleteMs);
  };

  timer = setTimeout(step, 320);

  return () => {
    alive = false;
    clearTimeout(timer);
    wrap.remove();
  };
}
