/* 命令面板：⌘K / Ctrl+K 唤起，输入即筛选，方向键 + 回车执行，全键盘可达 */

export const style = `
.fx-pal {
  container-type: size;
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 14px;
  background:
    radial-gradient(90% 80% at 85% 0%, #dfeaff 0%, transparent 62%),
    linear-gradient(180deg, #ffffff 0%, #eef3fb 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  isolation: isolate;
}

/* ---------- 背后假装是一个工作台 ---------- */
.fx-pal__app {
  position: absolute;
  inset: clamp(6px, 1.8cqh, 12px) clamp(7px, 2.2cqw, 14px);
  display: flex;
  flex-direction: column;
  gap: clamp(6px, 2cqh, 14px);
  padding: clamp(8px, 2.4cqw, 16px);
  border-radius: clamp(10px, 3cqw, 16px);
  background: #ffffff;
  border: 1px solid #e2e8f2;
  box-shadow: 0 10px 26px -22px rgba(16, 28, 52, .4);
  overflow: hidden;
}

.fx-pal__top {
  display: flex;
  align-items: center;
  gap: 6px;
}

.fx-pal__dots { display: flex; gap: 4px; }
.fx-pal__dots i { width: 6px; height: 6px; border-radius: 50%; background: #d3dbe9; }
.fx-pal__dots i:first-child { background: #7aa7ff; }

.fx-pal__name {
  margin-left: 4px;
  font-size: clamp(9px, 2.4cqw, 11px);
  font-weight: 600;
  color: var(--md-on-surface-variant, #424752);
  white-space: nowrap;
}

.fx-pal__kbd-btn {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: clamp(22px, 7cqh, 28px);
  padding: 0 clamp(7px, 2cqw, 10px);
  border: 1px solid #d5deec;
  border-radius: 8px;
  background: #f6f9fe;
  color: #44536b;
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.1cqw, 10px);
  cursor: pointer;
  white-space: nowrap;
  transition: background .2s ease, border-color .2s ease;
}

.fx-pal__kbd-btn:hover { background: #eaf1ff; border-color: #9dc0ff; }

.fx-pal__hero {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
}

.fx-pal__title {
  font-size: clamp(13px, 3.6cqw, 18px);
  font-weight: 700;
  letter-spacing: -.01em;
  color: var(--md-on-surface, #191c22);
}

.fx-pal__sub {
  font-size: clamp(9px, 2.4cqw, 11.5px);
  line-height: 1.5;
  color: var(--md-outline, #727783);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fx-pal__lines { display: grid; gap: 4px; margin-top: 2px; }
.fx-pal__lines i { height: 6px; border-radius: 4px; background: #eef2f9; }
.fx-pal__lines i:nth-child(2) { width: 72%; }
.fx-pal__lines i:nth-child(3) { width: 48%; }

.fx-pal__status {
  position: absolute;
  left: 50%;
  bottom: clamp(8px, 2.4cqh, 14px);
  transform: translateX(-50%);
  z-index: 6;
  padding: 3px 10px;
  border-radius: 999px;
  background: #16233f;
  color: #eef3ff;
  font-size: clamp(8px, 2.1cqw, 10px);
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity .2s ease, transform .24s ease;
}

.fx-pal__status.is-on { opacity: 1; transform: translateX(-50%) translateY(-2px); }

/* ---------- 遮罩 + 面板 ---------- */
.fx-pal__scrim {
  position: absolute;
  inset: 0;
  z-index: 3;
  background: rgba(12, 20, 38, .34);
  opacity: 0;
  pointer-events: none;
  transition: opacity .22s ease;
}

.fx-pal.is-open .fx-pal__scrim { opacity: 1; pointer-events: auto; }

.fx-pal__panel {
  position: absolute;
  left: clamp(10px, 6cqw, 28px);
  right: clamp(10px, 6cqw, 28px);
  top: 50%;
  z-index: 4;
  transform: translateY(-50%) scale(.96);
  max-height: calc(100% - 16px);
  display: flex;
  flex-direction: column;
  border-radius: clamp(12px, 3.4cqw, 18px);
  background: #ffffff;
  border: 1px solid rgba(194, 199, 211, .8);
  box-shadow: 0 26px 60px -24px rgba(8, 18, 40, .6);
  overflow: hidden;
  opacity: 0;
  pointer-events: none;
  transition: opacity .2s ease, transform .26s cubic-bezier(.2, .9, .25, 1.08);
}

.fx-pal.is-open .fx-pal__panel {
  opacity: 1;
  transform: translateY(-50%) scale(1);
  pointer-events: auto;
}

.fx-pal__search {
  flex: none;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 0 clamp(9px, 2.6cqw, 13px);
  height: clamp(32px, 10cqh, 42px);
  border-bottom: 1px solid #edf1f7;
}

.fx-pal__search svg { flex: none; width: 14px; height: 14px; color: #7b8598; }

.fx-pal__input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  outline: none;
  background: none;
  font-family: inherit;
  font-size: clamp(10px, 2.8cqw, 13px);
  color: var(--md-on-surface, #191c22);
}

.fx-pal__input::placeholder { color: #9aa3b5; }

.fx-pal__esc {
  flex: none;
  padding: 1px 6px;
  border-radius: 6px;
  background: #f1f4fa;
  border: 1px solid #dfe5ef;
  color: #7b8598;
  font-family: var(--mono, monospace);
  font-size: clamp(7.5px, 2cqw, 9.5px);
}

.fx-pal__list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 5px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  scrollbar-width: none;
}

.fx-pal__list::-webkit-scrollbar { display: none; }

.fx-pal__item {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: clamp(24px, 7.4cqh, 34px);
  padding: 0 clamp(7px, 2cqw, 10px);
  border: 0;
  border-radius: 8px;
  background: none;
  color: var(--md-on-surface, #191c22);
  font-family: inherit;
  font-size: clamp(9.5px, 2.6cqw, 12px);
  text-align: left;
  cursor: pointer;
  white-space: nowrap;
}

.fx-pal__item[hidden] { display: none; }

.fx-pal__item.is-active { background: #eaf1ff; }

.fx-pal__item svg { flex: none; width: 13px; height: 13px; color: #5f6b82; }
.fx-pal__item.is-active svg { color: var(--md-primary, #0b57d0); }

.fx-pal__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fx-pal__key {
  flex: none;
  font-family: var(--mono, monospace);
  font-size: clamp(7.5px, 2cqw, 9.5px);
  color: #9aa3b5;
}

.fx-pal__empty {
  padding: 10px;
  text-align: center;
  font-size: clamp(9px, 2.3cqw, 11px);
  color: #9aa3b5;
}

.fx-pal__foot {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px clamp(9px, 2.6cqw, 12px);
  border-top: 1px solid #edf1f7;
  background: #fbfcff;
  font-size: clamp(7.5px, 2cqw, 9.5px);
  color: #9aa3b5;
  white-space: nowrap;
}

.fx-pal__foot b { font-weight: 500; color: #5f6b82; }

.fx-pal.is-reduced .fx-pal__panel,
.fx-pal.is-reduced .fx-pal__scrim,
.fx-pal.is-reduced .fx-pal__status { transition: none; }

@container (max-height: 200px) {
  .fx-pal__foot { display: none; }
  .fx-pal__lines { display: none; }
}
`;

const ICON_SEARCH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
const ICON_CMD = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg>';
const ICON_THEME = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/></svg>';
const ICON_CODE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 8-4 4 4 4M15 8l4 4-4 4"/></svg>';
const ICON_GEAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8"/></svg>';
const ICON_FILE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v14H6V3ZM14 3v4h4"/></svg>';

const COMMANDS = [
  { id: 'new', label: '新建提示词', key: '⌘N', icon: ICON_CMD },
  { id: 'theme', label: '切换主题', key: '⌘T', icon: ICON_THEME },
  { id: 'export', label: '导出 CSS 代码', key: '⌘E', icon: ICON_CODE },
  { id: 'file', label: '打开最近文件', key: '⌘O', icon: ICON_FILE },
  { id: 'settings', label: '打开设置', key: '⌘,', icon: ICON_GEAR }
];

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);
  const wrap = document.createElement('div');
  wrap.className = 'fx-pal' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<div class="fx-pal__app">',
    '  <div class="fx-pal__top">',
    '    <span class="fx-pal__dots" aria-hidden="true"><i></i><i></i><i></i></span>',
    '    <span class="fx-pal__name">提示词工作台</span>',
    '    <button class="fx-pal__kbd-btn" type="button" data-open>⌘K 命令面板</button>',
    '  </div>',
    '  <div class="fx-pal__hero">',
    '    <div class="fx-pal__title">不用鼠标也能到处走</div>',
    '    <div class="fx-pal__sub">按 Ctrl / ⌘ + K 唤起面板，输入即筛选</div>',
    '    <div class="fx-pal__lines" aria-hidden="true"><i></i><i></i><i></i></div>',
    '  </div>',
    '</div>',
    '<div class="fx-pal__scrim" data-close></div>',
    '<div class="fx-pal__panel" role="dialog" aria-label="命令面板">',
    '  <div class="fx-pal__search">' + ICON_SEARCH,
    '    <input class="fx-pal__input" type="text" placeholder="输入命令，如：主题" autocomplete="off" spellcheck="false" aria-label="搜索命令">',
    '    <span class="fx-pal__esc">Esc</span>',
    '  </div>',
    '  <div class="fx-pal__list" role="listbox">',
    COMMANDS.map((cmd) => [
    '    <button class="fx-pal__item" type="button" role="option" data-cmd="' + cmd.id + '">' + cmd.icon,
    '      <span class="fx-pal__label">' + cmd.label + '</span><span class="fx-pal__key">' + cmd.key + '</span>',
    '    </button>'
    ].join('')).join(''),
    '    <div class="fx-pal__empty" hidden>没有匹配的命令</div>',
    '  </div>',
    '  <div class="fx-pal__foot"><span><b>↑↓</b> 选择 · <b>Enter</b> 执行 · <b>Esc</b> 关闭</span><span>5 条命令</span></div>',
    '</div>',
    '<div class="fx-pal__status" role="status" aria-live="polite"></div>'
  ].join('');
  stage.appendChild(wrap);

  const openBtn = wrap.querySelector('[data-open]');
  const scrim = wrap.querySelector('[data-close]');
  const panel = wrap.querySelector('.fx-pal__panel');
  const input = wrap.querySelector('.fx-pal__input');
  const items = [...wrap.querySelectorAll('.fx-pal__item')];
  const empty = wrap.querySelector('.fx-pal__empty');
  const status = wrap.querySelector('.fx-pal__status');

  let alive = true;
  let open = false;
  let active = 0;
  let statusTimer = 0;
  let autoTimer = 0;
  let holdUntil = 0;
  let hovering = false;

  const visibleItems = () => items.filter((item) => !item.hidden);

  const syncActive = (index) => {
    const list = visibleItems();
    if (!list.length) {
      items.forEach((item) => item.classList.remove('is-active'));
      active = -1;
      return;
    }
    active = (index + list.length) % list.length;
    items.forEach((item) => item.classList.remove('is-active'));
    list[active].classList.add('is-active');
    if (list[active].scrollIntoView) list[active].scrollIntoView({ block: 'nearest' });
  };

  const filter = (query) => {
    const q = query.trim().toLowerCase();
    let shown = 0;
    items.forEach((item) => {
      const match = !q || item.querySelector('.fx-pal__label').textContent.toLowerCase().includes(q);
      item.hidden = !match;
      if (match) shown += 1;
    });
    empty.hidden = shown > 0;
    syncActive(0);
  };

  const say = (text) => {
    status.textContent = text;
    status.classList.add('is-on');
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => { status.classList.remove('is-on'); }, 1900);
  };

  const show = () => {
    if (!alive || open) return;
    open = true;
    wrap.classList.add('is-open');
    input.value = '';
    filter('');
    requestAnimationFrame(() => { if (open) input.focus({ preventScroll: true }); });
  };

  const hide = () => {
    if (!open) return;
    open = false;
    wrap.classList.remove('is-open');
    input.blur();
  };

  const run = (item) => {
    if (!item) return;
    const label = item.querySelector('.fx-pal__label').textContent;
    hide();
    say('已执行：' + label);
  };

  const nudge = () => { holdUntil = performance.now() + 4200; };

  openBtn.addEventListener('click', () => {
    nudge();
    open ? hide() : show();
  });

  scrim.addEventListener('click', () => { nudge(); hide(); });

  items.forEach((item) => {
    item.addEventListener('mouseenter', () => {
      const list = visibleItems();
      syncActive(list.indexOf(item));
    });
    item.addEventListener('click', () => { nudge(); run(item); });
  });

  input.addEventListener('input', () => {
    nudge();
    filter(input.value);
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { event.preventDefault(); hide(); return; }
    if (event.key === 'ArrowDown') { event.preventDefault(); syncActive(active + 1); return; }
    if (event.key === 'ArrowUp') { event.preventDefault(); syncActive(active - 1); return; }
    if (event.key === 'Enter') {
      event.preventDefault();
      const list = visibleItems();
      if (active >= 0 && list[active]) run(list[active]);
    }
  });

  const onDocKey = (event) => {
    if (!alive) return;
    const inScope = wrap.matches(':hover') || wrap.contains(document.activeElement) || open;
    if (!inScope) return;
    const isMod = event.ctrlKey || event.metaKey;
    if (isMod && (event.key === 'k' || event.key === 'K')) {
      event.preventDefault();
      nudge();
      open ? hide() : show();
      return;
    }
    if (event.key === 'Escape' && open) {
      event.preventDefault();
      hide();
    }
  };

  document.addEventListener('keydown', onDocKey);

  const onEnter = () => { hovering = true; };
  const onLeave = () => { hovering = false; };
  wrap.addEventListener('pointerenter', onEnter);
  wrap.addEventListener('pointerleave', onLeave);

  // 自动演示：打开 → 停两秒 → 关闭 → 循环；用户碰过就暂停一会儿
  const loop = () => {
    if (!alive) return;
    clearTimeout(autoTimer);
    if (!reduced && performance.now() >= holdUntil) {
      if (open) hide();
      else show();
    }
    autoTimer = setTimeout(loop, 3200);
  };

  if (!reduced) autoTimer = setTimeout(loop, 900);

  return () => {
    alive = false;
    clearTimeout(statusTimer);
    clearTimeout(autoTimer);
    document.removeEventListener('keydown', onDocKey);
    wrap.removeEventListener('pointerenter', onEnter);
    wrap.removeEventListener('pointerleave', onLeave);
    void hovering;
  };
}
