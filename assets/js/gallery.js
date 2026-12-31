/* 画廊：卡片构建 + 视口懒挂载 */

import { esc } from './utils.js';
import { mountCard, unmountCard } from './runtime.js';

const pad = (n) => String(n).padStart(2, '0');

export function buildGallery(entries, container, kind = 'effects') {
  const records = [];

  entries.forEach((entry, index) => {
    const card = document.createElement('article');
    card.className = 'card reveal' + (kind === 'native' ? ' card--native' : '');
    card.dataset.id = entry.id;
    card.dataset.kind = kind;
    card.innerHTML = `
      <div class="card__top">
        <span class="card__index">${pad(index + 1)}</span>
        <div class="card__meta">
          <h3 class="card__title">${esc(entry.title)}</h3>
          <p class="card__desc">${esc(entry.desc)}</p>
        </div>
      </div>
      <div class="stage"></div>
      <div class="card__foot">
        <div class="chips">${entry.tags.map((tag) => `<span class="chip chip--static">${esc(tag)}</span>`).join('')}</div>
        <button class="card__cue" type="button" aria-label="查看提示词">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6"></path>
          </svg>
        </button>
      </div>
    `;
    container.appendChild(card);

    const params = {};
    (entry.params || []).forEach((param) => { params[param.key] = param.value; });

    records.push({
      entry,
      card,
      index: index + 1,
      stage: card.querySelector('.stage'),
      params,
      active: false
    });
  });

  return records;
}

/** 只挂载进入视口的卡片，滚远了就卸载，几十个效果同屏也不掉帧 */
export function watchViewport(records) {
  const map = new Map(records.map((record) => [record.card, record]));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((item) => {
      const record = map.get(item.target);
      if (!record || record.card.classList.contains('is-hidden')) return;
      if (item.isIntersecting) mountCard(record);
      else unmountCard(record);
    });
  }, { rootMargin: '160px 0px', threshold: 0.01 });

  records.forEach((record) => observer.observe(record.card));
  return observer;
}
