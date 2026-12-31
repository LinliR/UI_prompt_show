/* 卡片展开详情页：共享元素过渡（编号 / 标题 / 演示区从卡片飞入详情页），左演示 / 右说明 */

import { copyText, dedent, esc, injectStyle, reducedMotion, toast } from './utils.js';
import { loadModule, remountCard } from './runtime.js';

const sheet = document.getElementById('sheet');
const stage = document.getElementById('sheet-stage');
const info = document.getElementById('sheet-info');
const titleEl = document.getElementById('sheet-title');
const descEl = document.getElementById('sheet-desc');
const indexEl = document.getElementById('sheet-index');
const hintEl = document.getElementById('sheet-hint');
const closeBtn = document.getElementById('sheet-close');
const backBtn = document.getElementById('sheet-back');
const scrim = document.getElementById('sheet-scrim');
const resetBtn = document.getElementById('sheet-reset');
const sheetCard = sheet.querySelector('.sheet__card');

const CARD_RADIUS = '28px';
const MORPH_MS = 520;             // 容器与幽灵元素的飞行时长
const CLOSE_FALLBACK_DELAY = 420;

const ICON_COPY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="3"/><path d="M5 15V6a3 3 0 0 1 3-3h9"/></svg>';

const pad = (n) => String(n).padStart(2, '0');

let record = null;      // 当前效果记录
let params = {};        // 详情页内的一份参数副本
let moduleRef = null;   // 当前效果模块
let cleanup = null;     // 当前演示的清理函数
let tab = 'css';
let mountToken = 0;
let remountFrame = 0;
let lastTrigger = null;
let isOpen = false;
let closingTimer = 0;
let ghostTimer = 0;

/* ---------------- 共享元素工具 ---------------- */

function rectOf(el) {
  const r = el.getBoundingClientRect();
  return { left: r.left, top: r.top, width: r.width, height: r.height, right: r.right, bottom: r.bottom };
}

function clearGhosts() {
  clearTimeout(ghostTimer);
  ghostTimer = 0;
  sheet.querySelectorAll('.sheet__ghost').forEach((node) => node.remove());
}

/** 把卡片里的元素克隆成一个固定定位的幽灵，摆在 originRect 的位置上 */
function spawnGhost(node, originRect, opts = {}) {
  const ghost = node.cloneNode(true);
  ghost.classList.add('sheet__ghost');
  if (opts.className) ghost.classList.add(opts.className);
  if (opts.loading) ghost.classList.remove('is-loading');
  ghost.style.left = originRect.left + 'px';
  ghost.style.top = originRect.top + 'px';
  if (opts.width) ghost.style.width = originRect.width + 'px';
  if (opts.height) ghost.style.height = originRect.height + 'px';
  ghost.removeAttribute('id');
  ghost.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
  sheet.appendChild(ghost);
  return ghost;
}

/** 幽灵从当前位置按字号等比缩放到 toRect 并淡出 */
function flyGhost(ghost, toRect, opts = {}) {
  const nat = ghost.getBoundingClientRect();
  const k = opts.k || toRect.height / nat.height;
  const dx = opts.centerX ? (toRect.width - nat.width * k) / 2 : 0;
  const dy = (toRect.height - nat.height * k) / 2;
  const transform = `translate(${toRect.left - nat.left + dx}px, ${toRect.top - nat.top + dy}px) scale(${k})`;

  void ghost.offsetWidth;   // 让起始帧先生效
  requestAnimationFrame(() => {
    ghost.style.transition =
      `transform ${MORPH_MS}ms cubic-bezier(.2, 0, 0, 1), opacity .2s linear ${MORPH_MS - 160}ms`;
    ghost.style.transform = transform;
    ghost.style.opacity = '0';
  });
}

/** 演示区幽灵：直接过渡它的位置与尺寸，让里面的效果按新尺寸重排而不是被拉扁 */
function boxGhost(ghost, toRect) {
  requestAnimationFrame(() => {
    ghost.style.transition =
      `left ${MORPH_MS}ms cubic-bezier(.2, 0, 0, 1), top ${MORPH_MS}ms cubic-bezier(.2, 0, 0, 1), `
      + `width ${MORPH_MS}ms cubic-bezier(.2, 0, 0, 1), height ${MORPH_MS}ms cubic-bezier(.2, 0, 0, 1), `
      + `border-radius ${MORPH_MS}ms cubic-bezier(.2, 0, 0, 1), opacity .2s linear ${MORPH_MS - 160}ms`;
    ghost.style.left = toRect.left + 'px';
    ghost.style.top = toRect.top + 'px';
    ghost.style.width = toRect.width + 'px';
    ghost.style.height = toRect.height + 'px';
    ghost.style.borderRadius = '24px';
    ghost.style.opacity = '0';
  });
}

/** 原地淡出的幽灵（描述、标签脚注），避免开场时卡片内容凭空消失 */
function fadeGhost(ghost) {
  requestAnimationFrame(() => {
    ghost.style.transition = 'opacity .2s linear';
    ghost.style.opacity = '0';
  });
}

/* ---------------- 打开 / 关闭 ---------------- */

export function openSheet(target) {
  clearTimeout(closingTimer);
  closingTimer = 0;
  clearGhosts();

  record = target;
  params = { ...target.params };
  moduleRef = null;
  const isNativeEntry = target.entry.kind === 'native';
  tab = isNativeEntry
    ? ((target.entry.snippets && target.entry.snippets[0] && target.entry.snippets[0].label) || 'HTML')
    : 'css';
  isOpen = true;
  lastTrigger = document.activeElement;

  // 没有可调参数时重置按钮没意义（原生条目大多无参数，个别带滑杆的照常显示）
  resetBtn.hidden = !(target.entry.params && target.entry.params.length);

  const card = target.card;
  const idxNode = card.querySelector('.card__index');
  const titleNode = card.querySelector('.card__title');
  const descNode = card.querySelector('.card__desc');
  const footNode = card.querySelector('.card__foot');

  // 起点：被点中的卡片（含悬停上浮后的实际屏幕位置）
  const from = {
    index: rectOf(idxNode),
    title: rectOf(titleNode),
    desc: rectOf(descNode),
    stage: rectOf(target.stage),
    foot: rectOf(footNode)
  };
  const cardRect = rectOf(card);
  const idxPaint = getComputedStyle(idxNode);

  indexEl.textContent = pad(target.index);
  titleEl.textContent = target.entry.title;
  descEl.textContent = target.entry.desc;
  hintEl.textContent = target.entry.hint || '在演示区里移动指针体验';

  sheetCard.classList.remove('is-morphing', 'is-closing');
  sheetCard.style.cssText = '';

  sheet.hidden = false;
  document.body.classList.add('is-locked');
  closeBtn.focus({ preventScroll: true });

  renderInfo();
  mountPreview();

  if (reducedMotion) {
    sheet.classList.add('is-open');
    return;
  }

  // 量详情页的最终布局：面板 rect 与共享元素的目的地 rect
  sheetCard.style.transition = 'none';
  sheetCard.style.transform = 'none';
  sheetCard.style.opacity = '1';
  sheetCard.style.borderRadius = CARD_RADIUS;
  const finalRect = rectOf(sheetCard);
  const to = {
    index: rectOf(indexEl),
    title: rectOf(titleEl),
    stage: rectOf(stage)
  };

  // 容器 FLIP：用 translate + scale 把整页倒推回卡片的位置与尺寸，下一帧放回全屏
  sheetCard.style.transformOrigin = 'top left';
  sheetCard.style.transform = `translate(${cardRect.left - finalRect.left}px, ${cardRect.top - finalRect.top}px) `
    + `scale(${cardRect.width / finalRect.width}, ${cardRect.height / finalRect.height})`;
  sheetCard.classList.add('is-morphing');
  void sheetCard.offsetWidth;

  // 共享元素幽灵：编号、标题、演示区从卡片原位飞向详情页里的对应位置
  const ghostIndex = spawnGhost(idxNode, from.index);
  const ghostTitle = spawnGhost(titleNode, from.title, { className: 'sheet__ghost--title' });
  const ghostStage = spawnGhost(target.stage, from.stage, { width: true, height: true, loading: true });
  const ghostDesc = spawnGhost(descNode, from.desc, { width: true });
  const ghostFoot = spawnGhost(footNode, from.foot, { width: true });

  // 卡片原本是悬停高亮态，幽灵保持同样的高亮色，避免起点闪一下
  ghostIndex.style.backgroundColor = idxPaint.backgroundColor;
  ghostIndex.style.color = idxPaint.color;

  const indexK = parseFloat(getComputedStyle(indexEl).fontSize) / parseFloat(idxPaint.fontSize);
  const titleK = parseFloat(getComputedStyle(titleEl).fontSize)
    / parseFloat(getComputedStyle(titleNode).fontSize);

  flyGhost(ghostIndex, to.index, { k: indexK, centerX: true });
  flyGhost(ghostTitle, to.title, { k: titleK });
  boxGhost(ghostStage, to.stage);
  fadeGhost(ghostDesc);
  fadeGhost(ghostFoot);

  sheetCard.style.transition = '';
  requestAnimationFrame(() => {
    sheet.classList.add('is-open');
    sheetCard.style.transform = '';
    sheetCard.style.opacity = '';
    sheetCard.style.borderRadius = '';
    sheetCard.style.transformOrigin = '';
    sheetCard.classList.remove('is-morphing');
  });

  ghostTimer = setTimeout(() => {
    clearGhosts();
  }, MORPH_MS + 220);
}

export function closeSheet() {
  if (!isOpen) return;
  isOpen = false;
  mountToken += 1;          // 让在途的挂载失效
  destroyPreview();

  const closing = record;

  // 把调过的参数回写给画廊卡片，卡片上看到的始终是最后一次设置
  if (closing) {
    Object.assign(closing.params, params);
    remountCard(closing);
  }

  if (lastTrigger && lastTrigger.focus) lastTrigger.focus({ preventScroll: true });

  clearGhosts();
  document.body.classList.remove('is-locked');
  sheet.classList.remove('is-open');   // 遮罩随窗口一起淡出

  if (reducedMotion) {
    finishClose();
    return;
  }

  // 共享元素回收：整页缩回被点开的卡片
  const to = closing ? rectOf(closing.card) : null;
  const cardInView = to && to.width > 0
    && to.bottom > 0 && to.top < window.innerHeight
    && to.right > 0 && to.left < window.innerWidth;

  if (cardInView) {
    const from = rectOf(sheetCard);
    const sx = to.width / from.width;
    const sy = to.height / from.height;
    const tx = to.left - from.left;
    const ty = to.top - from.top;

    sheetCard.classList.add('is-closing');
    sheetCard.style.transition =
      'transform .46s var(--ease-emphasized), border-radius .46s var(--ease-emphasized), opacity .12s linear .32s';
    sheetCard.style.transformOrigin = 'top left';
    sheetCard.style.transform = `translate(${tx}px, ${ty}px) scale(${sx}, ${sy})`;
    sheetCard.style.borderRadius = CARD_RADIUS;
    sheetCard.style.opacity = '0';

    closingTimer = setTimeout(finishClose, 480);
  } else {
    // 卡片已不在视口：直接淡出
    sheetCard.classList.add('is-closing');
    sheetCard.style.transition = 'opacity .2s linear, transform .24s var(--ease-emphasized)';
    sheetCard.style.transformOrigin = 'center';
    sheetCard.style.transform = 'scale(.98)';
    sheetCard.style.opacity = '0';
    closingTimer = setTimeout(finishClose, CLOSE_FALLBACK_DELAY);
  }
}

function finishClose() {
  closingTimer = 0;
  if (isOpen) return;
  sheet.hidden = true;
  sheet.classList.remove('is-open');
  sheetCard.classList.remove('is-morphing', 'is-closing');
  sheetCard.style.cssText = '';
  clearGhosts();
  record = null;
}

/* ---------------- 演示挂载 ---------------- */

function destroyPreview() {
  if (cleanup) {
    try {
      cleanup();
    } catch (_) {
      /* 忽略清理异常，避免阻断关闭流程 */
    }
    cleanup = null;
  }
  stage.innerHTML = '';
}

async function mountPreview() {
  if (!record) return;
  const entry = record.entry;
  const token = ++mountToken;

  try {
    const mod = await loadModule(entry);
    if (token !== mountToken || !isOpen) return;
    moduleRef = mod;
    injectStyle('fx-' + entry.id, mod.style);
    destroyPreview();
    cleanup = mod.mount(stage, { ...params }, { reducedMotion });
    paintCode();
  } catch (error) {
    console.error('[PROMPT LAB] 演示加载失败:', entry.id, error);
  }
}

function remountPreview() {
  if (!isOpen) return;
  cancelAnimationFrame(remountFrame);
  remountFrame = requestAnimationFrame(() => {
    destroyPreview();
    mountPreview();
  });
}

/* ---------------- 右侧说明 ---------------- */

function paramsHtml(list) {
  if (!list || !list.length) return '';
  const rows = list.map((param) => {
    const value = params[param.key] ?? param.value;
    const fill = ((value - param.min) / (param.max - param.min)) * 100;
    return `
      <label class="param">
        <span class="param__label">${esc(param.label)}</span>
        <output class="param__val" data-out="${param.key}">${value}${esc(param.unit || '')}</output>
        <input type="range" data-key="${param.key}" min="${param.min}" max="${param.max}"
               step="${param.step}" value="${value}" style="--fill:${fill}%">
      </label>
    `;
  }).join('');

  return `
    <section class="sec">
      <h4 class="sec__title">参数</h4>
      <div class="params">${rows}</div>
    </section>
  `;
}

function renderInfo() {
  const { entry } = record;

  if (entry.kind === 'native') {
    renderNativeInfo(entry);
    return;
  }

  info.innerHTML = `
    <section class="sec">
      <h4 class="sec__title">提示词</h4>
      <div class="prompt">
        <p class="prompt__text"></p>
        <button class="btn btn--tonal" type="button" data-act="copy-prompt">${ICON_COPY}复制提示词</button>
      </div>
    </section>

    <section class="sec">
      <h4 class="sec__title">提示词拆解</h4>
      <ol class="breakdown">
        ${entry.breakdown.map((item) => `
          <li>
            <span class="bd__k">${esc(item.at)}</span>
            <span class="bd__v">${esc(item.how)}</span>
          </li>
        `).join('')}
      </ol>
    </section>

    ${paramsHtml(entry.params)}

    <section class="sec">
      <h4 class="sec__title">实现代码</h4>
      <div class="tabs" role="tablist">
        <button class="tab" type="button" role="tab" data-tab="css" aria-selected="${tab === 'css'}">CSS</button>
        <button class="tab" type="button" role="tab" data-tab="js" aria-selected="${tab === 'js'}">JS</button>
      </div>
      <div class="code-wrap">
        <pre class="code"><code id="code-body">加载中…</code></pre>
        <button class="btn btn--tonal" type="button" data-act="copy-code">${ICON_COPY}复制</button>
      </div>
    </section>
  `;

  info.querySelector('.prompt__text').textContent = entry.prompt;

  bindParams();
  bindTabs();
  paintCode();
}

/* 原生条目的右侧说明：原生能力 + 支持度 + 使用场景 + 提示词 + 要点 + 原生代码 */
function renderNativeInfo(entry) {
  const snippets = entry.snippets || [];
  const activeLabel = snippets.some((item) => item.label === tab) ? tab : (snippets[0] && snippets[0].label);

  info.innerHTML = `
    <section class="sec">
      <h4 class="sec__title">原生能力</h4>
      <div class="native-meta">
        <code class="native-tag">${esc(entry.native || '')}</code>
        <span class="native-badge" data-level="${esc(entry.level || 'wide')}">${esc(entry.support || '')}</span>
      </div>
    </section>

    <section class="sec">
      <h4 class="sec__title">产品里怎么用</h4>
      <ul class="native-uses">
        ${(entry.useCase || []).map((text) => `<li>${esc(text)}</li>`).join('')}
      </ul>
    </section>

    <section class="sec">
      <h4 class="sec__title">提示词</h4>
      <div class="prompt">
        <p class="prompt__text"></p>
        <button class="btn btn--tonal" type="button" data-act="copy-prompt">${ICON_COPY}复制提示词</button>
      </div>
    </section>

    ${paramsHtml(entry.params)}

    <section class="sec">
      <h4 class="sec__title">要点</h4>
      <ol class="breakdown">
        ${(entry.breakdown || []).map((item) => `
          <li>
            <span class="bd__k">${esc(item.at)}</span>
            <span class="bd__v">${esc(item.how)}</span>
          </li>
        `).join('')}
      </ol>
    </section>

    <section class="sec">
      <h4 class="sec__title">原生代码</h4>
      <div class="tabs" role="tablist">
        ${snippets.map((item) => `
          <button class="tab" type="button" role="tab" data-tab="${esc(item.label)}" aria-selected="${item.label === activeLabel}">${esc(item.label)}</button>
        `).join('')}
      </div>
      <div class="code-wrap">
        <pre class="code"><code id="code-body"></code></pre>
        <button class="btn btn--tonal" type="button" data-act="copy-code">${ICON_COPY}复制</button>
      </div>
    </section>
  `;

  info.querySelector('.prompt__text').textContent = entry.prompt;
  bindParams();
  bindTabs();
  paintCode();
}

function paintCode() {
  const node = document.getElementById('code-body');
  if (!node || !record) return;

  if (record.entry.kind === 'native') {
    const snippets = record.entry.snippets || [];
    const snippet = snippets.find((item) => item.label === tab) || snippets[0];
    node.textContent = snippet ? snippet.code : '';
    return;
  }

  if (!moduleRef) return;
  node.textContent = tab === 'css'
    ? moduleRef.style.trim()
    : dedent(moduleRef.mount.toString());
}

function bindTabs() {
  info.querySelectorAll('.tab').forEach((button) => {
    button.addEventListener('click', () => {
      tab = button.dataset.tab;
      info.querySelectorAll('.tab').forEach((item) => {
        item.setAttribute('aria-selected', String(item === button));
      });
      paintCode();
    });
  });
}

function bindParams() {
  const list = record.entry.params || [];
  info.querySelectorAll('input[type="range"]').forEach((input) => {
    input.addEventListener('input', () => {
      const config = list.find((item) => item.key === input.dataset.key);
      if (!config) return;

      const value = Number(input.value);
      params[config.key] = value;

      input.style.setProperty('--fill', ((value - config.min) / (config.max - config.min)) * 100 + '%');
      const out = info.querySelector(`[data-out="${config.key}"]`);
      if (out) out.textContent = value + (config.unit || '');

      remountPreview();
    });
  });
}

/* ---------------- 事件绑定 ---------------- */

closeBtn.addEventListener('click', closeSheet);
backBtn.addEventListener('click', closeSheet);
scrim.addEventListener('click', closeSheet);

resetBtn.addEventListener('click', () => {
  if (!record) return;
  params = {};
  (record.entry.params || []).forEach((param) => { params[param.key] = param.value; });
  renderInfo();
  remountPreview();
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !isOpen) return;
  if (event.defaultPrevented) return;
  // 原生浮层 / 模态对话框先自己关闭，再按一次才轮到详情窗口
  if (document.querySelector(':popover-open')) return;
  if (document.querySelector('dialog:modal')) return;
  closeSheet();
});

info.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-act]');
  if (!button || !record) return;

  if (button.dataset.act === 'copy-prompt') {
    const ok = await copyText(record.entry.prompt);
    toast(ok ? '提示词已复制' : '复制失败，请手动选择');
    return;
  }

  if (button.dataset.act === 'copy-code') {
    const node = document.getElementById('code-body');
    const ok = await copyText(node ? node.textContent : '');
    const label = tab === 'css' ? 'CSS' : tab === 'js' ? 'JS' : tab;
    toast(ok ? (label + ' 代码已复制') : '复制失败，请手动选择');
  }
});
