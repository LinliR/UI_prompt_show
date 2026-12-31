/* :has() 联动：不写 JS，一个 checked 状态驱动父级、兄弟与兄弟内部样式 */

export const style = `
.fn-has {
  --dim: .45;
  container-type: size;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(6px, 2.2cqh, 14px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3cqw, 20px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  user-select: none;
  -webkit-user-select: none;
}

.fn-has__head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fn-has__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .16em;
  color: var(--md-primary, #0b57d0);
}

/* 父级 :has()：只要有勾选，就亮出底部的汇总条 */
.fn-has__badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 9px;
  border-radius: 999px;
  background: #eef2f9;
  color: #7b8598;
  font-size: clamp(8px, 2.2cqw, 10px);
  font-weight: 600;
  white-space: nowrap;
  transition: background .24s ease, color .24s ease;
}

.fn-has:has(input:checked) .fn-has__badge {
  background: var(--md-primary-container, #d8e2ff);
  color: var(--md-on-primary-container, #001a41);
}

.fn-has__badge::before {
  content: "未选";
}

.fn-has__n { font: inherit; }

.fn-has:has(input:checked) .fn-has__badge::before {
  content: "已启用";
}

.fn-has__opts {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(6px, 2cqw, 12px);
}

.fn-has__opt {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: clamp(3px, 1.4cqh, 8px);
  min-height: 0;
  padding: 6px 4px;
  border-radius: clamp(10px, 3.2cqw, 16px);
  border: 1.5px solid var(--md-outline-variant, #c2c7d3);
  background: #ffffff;
  cursor: pointer;
  transition: border-color .22s ease, background .22s ease, transform .28s cubic-bezier(.2, .8, .2, 1), opacity .22s ease, box-shadow .22s ease;
}

/* 编号的序号：用每种颜色各自的 checked 选一个，做选中态高亮 */
.fn-has__opt:has(input:checked) {
  border-color: var(--md-primary, #0b57d0);
  background: #f2f7ff;
  box-shadow: 0 8px 18px -14px rgba(11, 87, 208, .7);
  transform: translateY(-2px);
}

/* 兄弟联动：只要组里有被选中的，没选中的兄弟自动变淡后退 */
.fn-has:has(input:checked) .fn-has__opt:not(:has(input:checked)) {
  opacity: var(--dim);
  transform: scale(.965);
}

.fn-has__opt input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

.fn-has__opt:has(input:focus-visible) {
  outline: 2px solid var(--md-primary, #0b57d0);
  outline-offset: 2px;
}

.fn-has__ico {
  width: clamp(26px, 8cqw, 38px);
  height: clamp(26px, 8cqw, 38px);
  display: grid;
  place-items: center;
  border-radius: 10px;
  background: #eef2f9;
  color: #5f6b82;
  transition: background .22s ease, color .22s ease, transform .3s cubic-bezier(.34, 1.4, .64, 1);
}

.fn-has__opt:has(input:checked) .fn-has__ico {
  background: var(--md-primary, #0b57d0);
  color: #ffffff;
  transform: scale(1.06);
}

.fn-has__ico svg { width: 52%; height: 52%; }

.fn-has__name {
  font-size: clamp(9.5px, 2.7cqw, 12.5px);
  font-weight: 600;
  color: var(--md-on-surface, #191c22);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.fn-has__sub {
  font-size: clamp(7.5px, 2.1cqw, 10px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
}

/* 汇总条：父级 :has() 只负责显隐，三段亮条各自 :has() 自己那项 */
.fn-has__sum {
  flex: none;
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows .36s cubic-bezier(.2, .8, .2, 1), opacity .26s ease;
}

.fn-has:has(input:checked) .fn-has__sum {
  grid-template-rows: 1fr;
  opacity: 1;
}

.fn-has__sum-in {
  min-height: 0;
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 2px;
}

.fn-has__sum-text {
  flex: none;
  font-size: clamp(8.5px, 2.3cqw, 10.5px);
  color: var(--md-on-surface-variant, #424752);
  white-space: nowrap;
}

.fn-has__meter {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
  height: 6px;
}

.fn-has__meter i {
  border-radius: 999px;
  background: #dfe5ef;
  transition: background .26s ease, transform .3s cubic-bezier(.34, 1.4, .64, 1);
  transform-origin: left center;
  transform: scaleX(.65);
}

/* 用父级 :has() 判断第 n 项是否被选中，点亮对应亮条（不需要 JS 计数） */
.fn-has:has(.fn-has__opt:nth-child(1) input:checked) .fn-has__meter i:nth-child(1),
.fn-has:has(.fn-has__opt:nth-child(2) input:checked) .fn-has__meter i:nth-child(2),
.fn-has:has(.fn-has__opt:nth-child(3) input:checked) .fn-has__meter i:nth-child(3) {
  background: var(--md-primary, #0b57d0);
  transform: scaleX(1);
}

.fn-has.is-reduced .fn-has__opt,
.fn-has.is-reduced .fn-has__ico,
.fn-has.is-reduced .fn-has__sum,
.fn-has.is-reduced .fn-has__meter i,
.fn-has.is-reduced .fn-has__badge { transition: none; }

@container (max-height: 168px) {
  .fn-has__sub { display: none; }
  .fn-has__opt { padding: 4px; }
}
`;

const ICONS = {
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 7H4c0-1 2-2 2-7ZM10 20a2.4 2.4 0 0 0 4 0"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4V5Z"/><path d="M8 9h8M8 12h5"/></svg>'
};

const OPTS = [
  { key: 'bell', name: '站内通知', sub: '桌面角标', on: true },
  { key: 'mail', name: '邮件摘要', sub: '每日 09:00', on: false },
  { key: 'chat', name: '即时消息', sub: '实时推送', on: false }
];

export function mount(stage, params = {}, options = {}) {
  const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  const dim = clamp(num(params.dim, 45), 15, 85) / 100;
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fn-has' + (reduced ? ' is-reduced' : '');
  wrap.style.setProperty('--dim', String(dim));
  wrap.innerHTML = [
    '<div class="fn-has__head">',
    '  <span class="fn-has__kicker">:HAS() LINKED</span>',
    '  <span class="fn-has__badge"><b class="fn-has__n"></b></span>',
    '</div>',
    '<div class="fn-has__opts">',
    OPTS.map((opt, i) => [
      '  <label class="fn-has__opt">',
      '    <input type="checkbox" value="' + opt.key + '"' + (opt.on ? ' checked' : '') + '>',
      '    <span class="fn-has__ico">' + ICONS[opt.key] + '</span>',
      '    <span class="fn-has__name">' + opt.name + '</span>',
      '    <span class="fn-has__sub">' + opt.sub + '</span>',
      '  </label>'
    ].join('')).join(''),
    '</div>',
    '<div class="fn-has__sum">',
    '  <div class="fn-has__sum-in">',
    '    <span class="fn-has__sum-text">刚亮起的渠道</span>',
    '    <span class="fn-has__meter" aria-hidden="true"><i></i><i></i><i></i></span>',
    '  </div>',
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  // 纯 CSS 联动，JS 只负责把选中数量写进徽章（不改任何样式类，视觉联动仍全由 :has() 完成）
  const badge = wrap.querySelector('.fn-has__badge');
  const nEl = wrap.querySelector('.fn-has__n');
  const sync = () => {
    const count = wrap.querySelectorAll('input:checked').length;
    nEl.textContent = count ? ' ' + count + ' 项' : '';
    badge.setAttribute('aria-label', count ? '已启用 ' + count + ' 项通知渠道' : '未启用任何通知渠道');
  };
  wrap.addEventListener('change', sync);
  sync();

  return () => {
    wrap.removeEventListener('change', sync);
  };
}
