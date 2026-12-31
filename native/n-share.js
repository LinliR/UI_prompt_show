/* 系统分享：navigator.share() 调起操作系统分享面板，必须由用户手势触发且运行在安全上下文 */

export const style = `
.fn-share {
  container-type: size;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(8px, 2.4cqh, 14px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 22px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  color-scheme: light;
}

.fn-share__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
}

.fn-share__card {
  display: flex;
  align-items: center;
  gap: clamp(8px, 2.6cqw, 14px);
  padding: clamp(9px, 2.6cqw, 16px);
  border-radius: clamp(11px, 3.2cqw, 16px);
  background:
    radial-gradient(120% 140% at 100% 0%, #e3edff 0%, transparent 60%),
    #ffffff;
  border: 1px solid #dde6f4;
  box-shadow: 0 12px 26px -22px rgba(16, 28, 52, .5);
}

.fn-share__glyph {
  flex: none;
  display: grid;
  place-items: center;
  width: clamp(32px, 10cqw, 48px);
  height: clamp(32px, 10cqw, 48px);
  border-radius: 14px;
  background: var(--md-primary, #0b57d0);
  color: #ffffff;
}

.fn-share__glyph svg { width: 50%; height: 50%; }

.fn-share__meta {
  min-width: 0;
  display: grid;
  gap: 2px;
}

.fn-share__meta b {
  font-size: clamp(11px, 3cqw, 15px);
  font-weight: 700;
  line-height: 1.35;
  color: var(--md-on-surface, #191c22);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.fn-share__meta small {
  font-family: var(--mono, monospace);
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  color: var(--md-outline, #727783);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.fn-share__row {
  display: flex;
  align-items: center;
  gap: clamp(8px, 2.4cqw, 12px);
  min-width: 0;
}

.fn-share__btn {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: clamp(30px, 9cqh, 40px);
  padding: 0 clamp(12px, 3.2cqw, 18px);
  border-radius: 999px;
  background: var(--md-primary, #0b57d0);
  color: #ffffff;
  font: inherit;
  font-size: clamp(10.5px, 2.7cqw, 12.5px);
  font-weight: 600;
  white-space: nowrap;
  transition: transform .2s ease, box-shadow .2s ease, background .2s ease;
}

.fn-share__btn:hover { box-shadow: 0 8px 16px -8px rgba(11, 87, 208, .6); }
.fn-share__btn:active { transform: scale(.96); }
.fn-share__btn:focus-visible { outline: 2px solid var(--md-primary, #0b57d0); outline-offset: 2px; }
.fn-share__btn.is-off { background: #b9c3d6; box-shadow: none; cursor: not-allowed; }

.fn-share__state {
  flex: 1;
  min-width: 0;
  font-size: clamp(9px, 2.35cqw, 11.5px);
  line-height: 1.5;
  color: var(--md-on-surface-variant, #424752);
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

@container (max-height: 230px) {
  .fn-share__kicker { display: none; }
}

.fn-share.is-reduced .fn-share__btn { transition: none; }
`;

const SHARE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="m8.4 10.7 7.2-4.2M8.4 13.3l7.2 4.2"/></svg>';

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);
  const supported = typeof navigator.share === 'function';

  const wrap = document.createElement('div');
  wrap.className = 'fn-share' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<span class="fn-share__kicker">WEB SHARE API</span>',
    '<div class="fn-share__card">',
    '  <span class="fn-share__glyph" aria-hidden="true">' + SHARE_ICON + '</span>',
    '  <div class="fn-share__meta"><b>PROMPT LAB · 42 个可复现的 UI 动效</b><small>navigator.share({ title, text, url })</small></div>',
    '</div>',
    '<div class="fn-share__row">',
    '  <button class="fn-share__btn" type="button">调起系统分享</button>',
    '  <span class="fn-share__state" role="status"></span>',
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  const btn = wrap.querySelector('.fn-share__btn');
  const state = wrap.querySelector('.fn-share__state');

  if (supported) {
    state.textContent = '点击后由系统分享面板接管';
  } else {
    btn.classList.add('is-off');
    state.textContent = '此环境没有 navigator.share：需 HTTPS + 移动端或 Windows 桌面 Chrome，且必须由用户手势触发';
  }

  const onShare = async () => {
    if (!supported) {
      state.textContent = '当前环境不支持 · 已展示降级提示（可复制链接代替）';
      return;
    }
    try {
      await navigator.share({
        title: 'PROMPT LAB · 提示词效果库',
        text: '42 个可复现的 UI 动效与 29 条原生能力提醒',
        url: location.href
      });
      state.textContent = '系统分享已完成';
    } catch (error) {
      state.textContent = error && error.name === 'AbortError'
        ? '已取消分享（AbortError）'
        : '分享失败：' + ((error && error.name) || '未知错误');
    }
  };

  btn.addEventListener('click', onShare);

  return () => {
    btn.removeEventListener('click', onShare);
  };
}
