/* 滚动叙事：滚到哪一句，哪一句才被点亮，其余句子沉在雾里 */

export const style = `
.fx-story {
  --band: 130px;
  container-type: size;
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 14px;
  overflow: hidden;
  isolation: isolate;
  background:
    radial-gradient(120% 100% at 100% 0%, #eef4ff 0%, transparent 55%),
    linear-gradient(180deg, #fbfcff 0%, #f2f5fc 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  box-shadow: 0 10px 26px -22px rgba(16, 28, 52, .35);
}

.fx-story__scroll {
  position: absolute;
  inset: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 36cqh clamp(18px, 6cqw, 44px) 58cqh clamp(34px, 9cqw, 58px);
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}

.fx-story__scroll::-webkit-scrollbar { display: none; }

/* 左侧进度轨 */
.fx-story__rail {
  position: absolute;
  left: clamp(14px, 4cqw, 22px);
  top: clamp(16px, 5cqw, 26px);
  bottom: clamp(16px, 5cqw, 26px);
  z-index: 2;
  width: 2px;
  border-radius: 2px;
  background: rgba(16, 28, 52, .1);
  pointer-events: none;
}

.fx-story__rail i {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(180deg, var(--md-primary, #0b57d0), #6aa6ff);
  transform-origin: 50% 0;
  transform: scaleY(0);
}

.fx-story__kicker {
  display: block;
  margin: 0 0 8px;
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 11px);
  font-weight: 600;
  letter-spacing: .24em;
  color: rgb(11 87 208 / calc(.18 + .74 * var(--lit, 0)));
  transform: translateX(calc((1 - var(--lit, 0)) * -6px));
}

.fx-story__kicker ~ .fx-story__kicker { margin-top: clamp(18px, 5cqw, 34px); }

.fx-story__line {
  margin: 0;
  font-size: clamp(13px, 3.5cqw, 23px);
  line-height: 1.55;
  font-weight: 600;
  letter-spacing: -.01em;
  color: rgb(18 30 52 / calc(.1 + .86 * var(--lit, 0)));
  filter: blur(calc((1 - var(--lit, 0)) * 1.3px));
}

.fx-story__line + .fx-story__line { margin-top: clamp(6px, 1.8cqw, 12px); }

.fx-story__line--em {
  color: rgb(11 87 208 / calc(.12 + .88 * var(--lit, 0)));
}

.fx-story__hint {
  position: absolute;
  right: 12px;
  top: 10px;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 10px;
  border-radius: 999px;
  background: rgba(16, 28, 52, .82);
  color: #f6f8fd;
  font-family: var(--mono, monospace);
  font-size: 9.5px;
  letter-spacing: .14em;
  white-space: nowrap;
  pointer-events: none;
  transition: opacity .3s ease, transform .3s ease;
}

.fx-story__hint.is-hidden {
  opacity: 0;
  transform: translateY(-4px);
}
`;

const STORY = `
  <span class="fx-story__kicker">01 / 山雾</span>
  <p class="fx-story__line">凌晨四点，山谷还沉在雾里。</p>
  <p class="fx-story__line">第一束光翻过山脊，落在观测站的穹顶上。</p>

  <span class="fx-story__kicker">02 / 信号</span>
  <p class="fx-story__line">编号 0042 的信号，正在被一点点解码。</p>
  <p class="fx-story__line">没人知道它从哪里来——</p>
  <p class="fx-story__line">只知道它每 1.4 秒重复一次。</p>

  <span class="fx-story__kicker">03 / 回声</span>
  <p class="fx-story__line">工程师调亮了屏幕，把波形放大。</p>
  <p class="fx-story__line">当最后一个字符浮出来时，整间屋子安静了下来。</p>
  <p class="fx-story__line fx-story__line--em">上面写着：「别找了，我们一直在。」</p>
`;

export function mount(stage, params = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const band = clamp(num(params.band, 130), 50, 260);
  const focus = clamp(num(params.focus, 42), 20, 80);

  const wrap = document.createElement('div');
  wrap.className = 'fx-story';
  wrap.style.setProperty('--band', band + 'px');
  wrap.innerHTML = [
    '<span class="fx-story__rail" aria-hidden="true"><i></i></span>',
    '<div class="fx-story__scroll"><div class="fx-story__text">' + STORY + '</div></div>',
    '<span class="fx-story__hint">↓ 滚动阅读</span>'
  ].join('');
  stage.appendChild(wrap);

  const scroller = wrap.querySelector('.fx-story__scroll');
  const fill = wrap.querySelector('.fx-story__rail i');
  const hint = wrap.querySelector('.fx-story__hint');
  const lines = [...wrap.querySelectorAll('.fx-story__line, .fx-story__kicker')];

  let frame = 0;

  // 每帧只算「每行中心离聚焦带中心多远」，距离越近 --lit 越接近 1
  const update = () => {
    frame = 0;
    const box = wrap.getBoundingClientRect();
    const focusY = box.top + box.height * (focus / 100);
    const max = scroller.scrollHeight - scroller.clientHeight;
    const progress = max > 0 ? scroller.scrollTop / max : 0;
    fill.style.transform = 'scaleY(' + progress.toFixed(3) + ')';
    hint.classList.toggle('is-hidden', scroller.scrollTop > 6);

    for (const line of lines) {
      const rect = line.getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      const distance = Math.abs(centerY - focusY);
      const t = clamp(1 - distance / (band * 0.72), 0, 1);
      const lit = t * t * (3 - 2 * t);     // smoothstep，避免亮度在边界折线跳变
      line.style.setProperty('--lit', lit.toFixed(3));
    }
  };

  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  scroller.addEventListener('scroll', onScroll, { passive: true });
  const observer = new ResizeObserver(onScroll);
  observer.observe(wrap);
  requestAnimationFrame(update);

  return () => {
    scroller.removeEventListener('scroll', onScroll);
    observer.disconnect();
    cancelAnimationFrame(frame);
  };
}
