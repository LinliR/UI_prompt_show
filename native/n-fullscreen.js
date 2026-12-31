/* 原生全屏：Element.requestFullscreen() 让一个元素铺满屏幕，Esc 退出由浏览器负责 */

export const style = `
.fn-fs {
  container-type: size;
  display: flex;
  flex-direction: column;
  gap: clamp(8px, 2.2cqh, 14px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 22px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  color-scheme: light;
}

.fn-fs__view {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: clamp(5px, 1.6cqh, 10px);
  padding: clamp(10px, 3cqw, 20px);
  border-radius: clamp(10px, 3cqw, 16px);
  background:
    radial-gradient(90% 90% at 82% 12%, rgba(122, 167, 255, .55) 0%, transparent 62%),
    linear-gradient(150deg, #0c1a36 0%, #12306b 48%, #0b57d0 100%);
  color: #eef3ff;
  overflow: hidden;
  transition: border-radius .3s ease;
}

.fn-fs__view:fullscreen {
  border-radius: 0;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 6vh 8vw;
}

.fn-fs__art {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.fn-fs__art i {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, .14);
  border: 1px solid rgba(255, 255, 255, .22);
}

.fn-fs__art i:nth-child(1) { width: 34%; padding-top: 34%; right: 8%; top: 10%; }
.fn-fs__art i:nth-child(2) { width: 18%; padding-top: 18%; right: 34%; top: 38%; background: rgba(255, 255, 255, .1); }
.fn-fs__art i:nth-child(3) { width: 9%; padding-top: 9%; right: 16%; top: 56%; background: #7aa7ff; border: 0; }

.fn-fs__cap {
  position: relative;
  display: grid;
  gap: 2px;
}

.fn-fs__cap b {
  font-size: clamp(12px, 3.4cqw, 20px);
  font-weight: 700;
  line-height: 1.3;
}

.fn-fs__cap span {
  font-size: clamp(9px, 2.4cqw, 12px);
  color: rgba(238, 243, 255, .78);
}

.fn-fs__view:fullscreen .fn-fs__cap b { font-size: clamp(22px, 4vw, 44px); }

.fn-fs__view:fullscreen .fn-fs__cap span { font-size: clamp(13px, 1.5vw, 18px); }

.fn-fs__row {
  flex: none;
  display: flex;
  align-items: center;
  gap: clamp(8px, 2.4cqw, 12px);
  min-width: 0;
}

.fn-fs__btn {
  flex: none;
  height: clamp(28px, 8.4cqh, 38px);
  padding: 0 clamp(11px, 3cqw, 16px);
  border-radius: 999px;
  background: var(--md-primary, #0b57d0);
  color: #ffffff;
  font: inherit;
  font-size: clamp(10px, 2.6cqw, 12.5px);
  font-weight: 600;
  white-space: nowrap;
  transition: transform .2s ease, box-shadow .2s ease;
}

.fn-fs__btn:hover { box-shadow: 0 8px 16px -8px rgba(11, 87, 208, .6); }
.fn-fs__btn:active { transform: scale(.96); }
.fn-fs__btn:focus-visible { outline: 2px solid var(--md-primary, #0b57d0); outline-offset: 2px; }

.fn-fs__state {
  flex: 1;
  min-width: 0;
  font-size: clamp(8.5px, 2.3cqw, 11px);
  color: var(--md-on-surface-variant, #424752);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@container (max-height: 230px) {
  .fn-fs__cap span { display: none; }
}

.fn-fs.is-reduced .fn-fs__view,
.fn-fs.is-reduced .fn-fs__btn { transition: none; }
`;

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fn-fs' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<div class="fn-fs__view">',
    '  <div class="fn-fs__art" aria-hidden="true"><i></i><i></i><i></i></div>',
    '  <div class="fn-fs__cap"><b>原生全屏放映</b><span>按 Esc 或再次点击按钮退出全屏</span></div>',
    '</div>',
    '<div class="fn-fs__row">',
    '  <button class="fn-fs__btn" type="button">进入全屏</button>',
    '  <span class="fn-fs__state" role="status">requestFullscreen() · 需用户手势触发</span>',
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  const view = wrap.querySelector('.fn-fs__view');
  const btn = wrap.querySelector('.fn-fs__btn');
  const state = wrap.querySelector('.fn-fs__state');

  const sync = () => {
    const on = document.fullscreenElement === view;
    btn.textContent = on ? '退出全屏' : '进入全屏';
    state.textContent = on ? '已进入全屏 · Esc 是浏览器自带的退出方式' : 'requestFullscreen() · 需用户手势触发';
  };

  const onToggle = async () => {
    if (document.fullscreenElement === view) {
      try {
        await document.exitFullscreen();
      } catch (_) {
        /* 退出失败时保留原状态 */
      }
      return;
    }
    if (typeof view.requestFullscreen !== 'function') {
      state.textContent = '当前环境不支持 Fullscreen API';
      return;
    }
    try {
      await view.requestFullscreen();
    } catch (error) {
      state.textContent = '全屏被拒绝：' + ((error && error.name) || '未知错误');
    }
  };

  btn.addEventListener('click', onToggle);
  document.addEventListener('fullscreenchange', sync);
  sync();

  return () => {
    if (document.fullscreenElement === view) document.exitFullscreen().catch(() => {});
    btn.removeEventListener('click', onToggle);
    document.removeEventListener('fullscreenchange', sync);
  };
}
