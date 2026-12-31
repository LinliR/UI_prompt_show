/* 入口：双集合切换（动效效果 / 原生 UI）、搜索、标签筛选、标签跑马灯 */

import { manifest } from './manifest.js';
import { nativeManifest } from './native-manifest.js';
import { buildGallery, watchViewport } from './gallery.js';
import { openSheet } from './sheet.js';
import { unmountCard } from './runtime.js';
import { reducedMotion } from './utils.js';

const galleryEl = document.getElementById('gallery');
const emptyEl = document.getElementById('empty');
const searchEl = document.getElementById('search');
const filterEl = document.getElementById('tag-filter');
const marqueeEl = document.getElementById('tag-marquee');
const statTotal = document.getElementById('stat-total');
const statTags = document.getElementById('stat-tags');
const statVisible = document.getElementById('stat-visible');
const statTotalLabel = document.getElementById('stat-total-label');
const statTagsLabel = document.getElementById('stat-tags-label');
const heroKicker = document.getElementById('hero-kicker');
const heroTitle = document.getElementById('hero-title');
const heroLead = document.getElementById('hero-lead');
const tabCountEffects = document.getElementById('tab-count-effects');
const tabCountNative = document.getElementById('tab-count-native');
const tabButtons = [...document.querySelectorAll('.tabs-switch__btn')];
const glider = document.getElementById('tabs-glider');

const ALL = '全部';
const MARQUEE_SPEED = 52;   // 跑马灯速度（px / 秒）

/* 两个集合共用同一套画廊 / 搜索 / 详情，只是数据与文案不同 */
const COLLECTIONS = {
  effects: {
    entries: manifest,
    kicker: '提示词 × 效果 · 可复现的交互样本',
    title: '把一句话，<br><em>变成能摸到的交互。</em>',
    lead: '每个效果都可现场体验：拆开看提示词怎么写的、参数改了会怎样、代码直接复制走。',
    placeholder: '搜索效果、标签或提示词',
    empty: '没有匹配的效果，换个关键词试试。',
    totalLabel: '效果总数',
    tagsLabel: '标签'
  },
  native: {
    entries: nativeManifest,
    kicker: '浏览器原生能力 · 零依赖的参考清单',
    title: '平台本来就有的，<br><em>别急着再造一遍。</em>',
    lead: '这些控件与行为浏览器原生就提供：体积更小、可访问性更好，也不容易在框架升级时坏掉。做产品前先来翻一翻，看看哪些交互根本不用自己写。',
    placeholder: '搜索原生控件、属性或使用场景',
    empty: '没有匹配的原生能力，换个关键词试试。',
    totalLabel: '原生条目',
    tagsLabel: '分类'
  }
};

if (tabCountEffects) tabCountEffects.textContent = manifest.length;
if (tabCountNative) tabCountNative.textContent = nativeManifest.length;

const CHECK_ICON = '<svg class="chip__check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="m5 13 4 4L19 7"></path></svg>';

/* ---- 页面滚动呈现：首屏文案、卡片、页脚进入视口时依次浮现 ---- */
const revealEls = [...document.querySelectorAll('.hero > *, .site-footer')];
revealEls.forEach((el) => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  const batch = entries
    .filter((item) => item.isIntersecting)
    .sort((a, b) => (a.boundingClientRect.top - b.boundingClientRect.top)
      || (a.boundingClientRect.left - b.boundingClientRect.left));

  batch.forEach((item, index) => {
    const el = item.target;
    el.style.setProperty('--reveal-delay', Math.min(index, 8) * 60 + 'ms');
    el.classList.add('is-revealed');
    revealObserver.unobserve(el);
  });
}, { rootMargin: '0px 0px -7% 0px', threshold: 0.08 });

revealEls.forEach((el) => {
  if (reducedMotion) el.classList.add('is-revealed');
  else revealObserver.observe(el);
});

/* ---- 标签筛选条：单行跑马灯 ----
   “全部”常驻左侧；“全部”之外的所有标签建两份完全相同的 chip，首尾相接，
   整条轨道匀速平移 -50% 即完成一次无缝循环。第二组 aria-hidden 且不可聚焦。 */
const allButton = document.createElement('button');
allButton.type = 'button';
allButton.className = 'chip chip--all';
allButton.innerHTML = CHECK_ICON;
allButton.appendChild(document.createTextNode(ALL));
allButton.dataset.tag = ALL;
allButton.setAttribute('aria-pressed', 'true');
marqueeEl.prepend(allButton);

let filterGroup = null;
let filterClone = null;

function buildFilters(list) {
  if (filterGroup) filterGroup.remove();
  if (filterClone) filterClone.remove();

  filterGroup = document.createElement('div');
  filterGroup.className = 'tag-marquee__group';

  list.forEach((tag) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chip';
    button.innerHTML = CHECK_ICON;
    button.appendChild(document.createTextNode(tag));
    button.dataset.tag = tag;
    button.setAttribute('aria-pressed', 'false');
    filterGroup.appendChild(button);
  });

  filterClone = filterGroup.cloneNode(true);
  filterClone.setAttribute('aria-hidden', 'true');
  filterClone.querySelectorAll('.chip').forEach((item) => { item.tabIndex = -1; });

  filterEl.append(filterGroup, filterClone);
  updateMarquee();
}

/* 一组标签的宽度决定一轮时长，保证像素速度恒定；标签太少撑不满一行时停转 */
function updateMarquee() {
  if (!filterGroup) return;
  const width = filterGroup.scrollWidth;
  const enough = width > filterEl.parentElement.clientWidth + 1;
  marqueeEl.classList.toggle('is-static', !enough);
  if (enough) {
    marqueeEl.style.setProperty('--marquee-duration', (width / MARQUEE_SPEED).toFixed(2) + 's');
  }
}

if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateMarquee);

let resizeFrame = 0;
window.addEventListener('resize', () => {
  cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(() => {
    updateMarquee();
    paintGlider();
  });
});

/* 触摸设备没有 hover：按住期间先停住，松手稍后再继续 */
let resumeTimer = 0;
const holdMarquee = () => {
  marqueeEl.classList.add('is-paused');
  clearTimeout(resumeTimer);
};
const releaseMarquee = () => {
  clearTimeout(resumeTimer);
  resumeTimer = setTimeout(() => marqueeEl.classList.remove('is-paused'), 900);
};
marqueeEl.addEventListener('pointerdown', holdMarquee);
marqueeEl.addEventListener('pointerup', releaseMarquee);
marqueeEl.addEventListener('pointercancel', releaseMarquee);
marqueeEl.addEventListener('pointerleave', releaseMarquee);

/* 点击交给容器统一处理：常驻的“全部”和两组里任意一个 chip 都能筛选 */
marqueeEl.addEventListener('click', (event) => {
  const button = event.target.closest('.chip');
  if (!button || !current) return;
  current.activeTag = button.dataset.tag;
  marqueeEl.querySelectorAll('.chip').forEach((item) => {
    item.setAttribute('aria-pressed', String(item.dataset.tag === current.activeTag));
  });
  applyFilter();
});

/* ---- 集合状态 ---- */
let current = null;   // { key, config, records, observer, activeTag, tags }

/* ---- 筛选 ---- */
function applyFilter() {
  if (!current) return;
  const keyword = searchEl.value.trim().toLowerCase();
  let visible = 0;

  current.records.forEach((record) => {
    const { entry } = record;
    const matchTag = current.activeTag === ALL || entry.tags.includes(current.activeTag);
    const haystack = [
      entry.title,
      entry.desc,
      entry.prompt,
      entry.native || '',
      ...(entry.useCase || []),
      ...entry.tags
    ].join(' ').toLowerCase();
    const matchKeyword = !keyword || haystack.includes(keyword);
    const match = matchTag && matchKeyword;

    record.card.classList.toggle('is-hidden', !match);

    if (match) {
      visible += 1;
      current.observer.observe(record.card);
      if (reducedMotion) {
        record.card.classList.add('is-revealed');
      } else if (!record.card.classList.contains('is-revealed')) {
        revealObserver.observe(record.card);
      }
    } else {
      current.observer.unobserve(record.card);
      revealObserver.unobserve(record.card);
      record.card.classList.remove('is-revealed');
      unmountCard(record);
    }
  });

  statTotal.textContent = current.config.entries.length;
  statTags.textContent = current.tags.length;
  statVisible.textContent = visible;
  emptyEl.hidden = visible > 0;
}

searchEl.addEventListener('input', applyFilter);

/* 按 / 快速聚焦搜索框 */
document.addEventListener('keydown', (event) => {
  const tag = document.activeElement && document.activeElement.tagName;
  if (event.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
    event.preventDefault();
    searchEl.focus();
  }
});

/* ---- 顶栏分段 Tab：滑动指示块 + 切换集合 ---- */
function paintGlider() {
  const active = tabButtons.find((btn) => btn.getAttribute('aria-selected') === 'true');
  if (!active || !glider) return;
  glider.style.width = active.offsetWidth + 'px';
  glider.style.transform = 'translateX(' + active.offsetLeft + 'px)';
}

function activate(key, updateUrl = true) {
  const config = COLLECTIONS[key] || COLLECTIONS.effects;
  const id = COLLECTIONS[key] ? key : 'effects';
  if (current && current.key === id) return;

  // 卸载旧集合：清掉监听与 DOM，避免两套卡片同时跑动画
  if (current) {
    current.observer.disconnect();
    current.records.forEach((record) => {
      revealObserver.unobserve(record.card);
      unmountCard(record);
      record.card.remove();
    });
  }

  galleryEl.innerHTML = '';
  galleryEl.dataset.kind = id;

  heroKicker.textContent = config.kicker;
  heroTitle.innerHTML = config.title;
  heroLead.textContent = config.lead;
  searchEl.placeholder = config.placeholder;
  emptyEl.textContent = config.empty;
  statTotalLabel.textContent = config.totalLabel;
  statTagsLabel.textContent = config.tagsLabel;

  const records = buildGallery(config.entries, galleryEl, id);
  const observer = watchViewport(records);
  const tags = [...new Set(config.entries.flatMap((entry) => entry.tags))];
  current = { key: id, config, records, observer, activeTag: ALL, tags };

  records.forEach((record) => {
    record.card.addEventListener('click', (event) => {
      if (event.target.closest('.stage')) return;
      openSheet(record);
    });
  });

  tabButtons.forEach((btn) => {
    const on = btn.dataset.collection === id;
    btn.setAttribute('aria-selected', String(on));
    btn.tabIndex = on ? 0 : -1;
  });

  searchEl.value = '';
  buildFilters(tags);
  applyFilter();

  requestAnimationFrame(paintGlider);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(paintGlider);

  if (updateUrl && history.replaceState) {
    const url = new URL(location.href);
    if (id === 'effects') url.searchParams.delete('tab');
    else url.searchParams.set('tab', id);
    history.replaceState(null, '', url);
  }
}

function bindTabs() {
  tabButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => activate(btn.dataset.collection));
    btn.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const next = tabButtons[(index + (event.key === 'ArrowRight' ? 1 : tabButtons.length - 1)) % tabButtons.length];
      next.focus();
      activate(next.dataset.collection);
    });
  });
  window.addEventListener('load', paintGlider);
}

bindTabs();

const initial = new URLSearchParams(location.search).get('tab') === 'native' ? 'native' : 'effects';
activate(initial, false);
paintGlider();
