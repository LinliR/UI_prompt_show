/* 原生文件选择：<input type="file"> + accept / multiple，::file-selector-button 可单独换肤 */

const UPLOAD_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>';

export const style = `
.fn-file {
  container-type: size;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(8px, 2.2cqh, 12px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 22px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  color-scheme: light;
}

.fn-file__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.fn-file__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
  white-space: nowrap;
}

.fn-file__hint {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.1cqw, 10px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fn-file__zone {
  position: relative;
  display: flex;
  align-items: center;
  gap: clamp(8px, 2.6cqw, 14px);
  padding: clamp(10px, 2.8cqw, 18px) clamp(10px, 3cqw, 18px);
  border-radius: clamp(10px, 3cqw, 16px);
  border: 1.5px dashed #b7c4dc;
  background: #ffffff;
  cursor: pointer;
  transition: border-color .2s ease, background .2s ease, box-shadow .2s ease;
}

.fn-file__zone:hover,
.fn-file__zone:focus-within {
  border-color: var(--md-primary, #0b57d0);
  background: #f5f9ff;
  box-shadow: 0 0 0 3px rgba(11, 87, 208, .1);
}

.fn-file__input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
  font-size: 0;
}

.fn-file__icon {
  flex: none;
  display: grid;
  place-items: center;
  width: clamp(30px, 9.4cqw, 44px);
  height: clamp(30px, 9.4cqw, 44px);
  border-radius: 12px;
  background: var(--md-primary-container, #d8e2ff);
  color: var(--md-on-primary-container, #001a41);
}

.fn-file__icon svg { width: 52%; height: 52%; }

.fn-file__txt {
  min-width: 0;
  display: grid;
  gap: 1px;
}

.fn-file__txt b {
  font-size: clamp(11px, 2.9cqw, 14px);
  font-weight: 600;
  color: var(--md-on-surface, #191c22);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fn-file__txt small {
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  color: var(--md-on-surface-variant, #424752);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fn-file__list {
  font-size: clamp(9px, 2.4cqw, 11.5px);
  line-height: 1.55;
  color: var(--md-on-surface-variant, #424752);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fn-file__list.is-picked { color: #146c43; font-weight: 600; }

/* 第二个原生 input：只给 ::file-selector-button 换肤，展示默认按钮形态 */
.fn-file__raw {
  width: 100%;
  font: inherit;
  font-size: clamp(9.5px, 2.4cqw, 11.5px);
  color: var(--md-on-surface-variant, #424752);
}

.fn-file__raw::file-selector-button {
  height: clamp(26px, 7.6cqh, 32px);
  margin-right: 10px;
  padding: 0 clamp(10px, 2.8cqw, 14px);
  border: 0;
  border-radius: 999px;
  background: var(--md-secondary-container, #d9e2f7);
  color: var(--md-on-secondary-container, #0d1c33);
  font: inherit;
  font-size: clamp(9.5px, 2.4cqw, 11.5px);
  font-weight: 600;
  cursor: pointer;
}

.fn-file__raw::file-selector-button:hover { background: #c9d6f1; }

@container (max-height: 230px) {
  .fn-file__head,
  .fn-file__raw { display: none; }
}

.fn-file.is-reduced .fn-file__zone { transition: none; }
`;

const formatSize = (bytes) => {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / 1024 / 1024).toFixed(1) + ' MB';
};

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fn-file' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<div class="fn-file__head">',
    '  <span class="fn-file__kicker">NATIVE FILE PICKER</span>',
    '  <span class="fn-file__hint">accept="image/*,.pdf" multiple</span>',
    '</div>',
    '<label class="fn-file__zone">',
    '  <input class="fn-file__input" type="file" accept="image/*,.pdf" multiple aria-label="选择文件">',
    '  <span class="fn-file__icon">' + UPLOAD_ICON + '</span>',
    '  <span class="fn-file__txt"><b>点击选择文件</b><small>可多选 · 由系统文件选择器接管</small></span>',
    '</label>',
    '<div class="fn-file__list" role="status">还没有选择文件</div>',
    '<input class="fn-file__raw" type="file" accept="image/*" aria-label="原生按钮样式示例">'
  ].join('');
  stage.appendChild(wrap);

  const input = wrap.querySelector('.fn-file__input');
  const list = wrap.querySelector('.fn-file__list');

  const onChange = () => {
    const files = [...input.files];
    if (!files.length) {
      list.classList.remove('is-picked');
      list.textContent = '还没有选择文件';
      return;
    }
    const total = files.reduce((sum, file) => sum + file.size, 0);
    const names = files.map((file) => file.name).join('、');
    list.classList.add('is-picked');
    list.textContent = '已选 ' + files.length + ' 个 · ' + formatSize(total) + ' · ' + names;
    list.title = names;
  };

  input.addEventListener('change', onChange);

  return () => {
    input.removeEventListener('change', onChange);
  };
}
