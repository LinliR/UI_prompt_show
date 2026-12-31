/* 原生拖放：draggable + dragstart / dragover / drop + DataTransfer，浏览器自带拖拽影像与放置目标 */

const TASKS = [
  { id: 'a', label: '动效走查' },
  { id: 'b', label: '文案校对' },
  { id: 'c', label: '发布检查' }
];

export const style = `
.fn-drag {
  container-type: size;
  display: flex;
  flex-direction: column;
  gap: clamp(6px, 1.8cqh, 12px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 22px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  color-scheme: light;
}

.fn-drag__head {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.fn-drag__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
  white-space: nowrap;
}

.fn-drag__state {
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  color: var(--md-on-surface-variant, #424752);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fn-drag__cols {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(8px, 2.4cqw, 14px);
}

.fn-drag__col {
  display: flex;
  flex-direction: column;
  gap: clamp(4px, 1.2cqh, 8px);
  min-width: 0;
  min-height: 0;
}

.fn-drag__label {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: clamp(9px, 2.4cqw, 11.5px);
  font-weight: 600;
  color: var(--md-on-surface-variant, #424752);
}

.fn-drag__label b {
  font-family: var(--mono, monospace);
  font-weight: 600;
  color: var(--md-primary, #0b57d0);
}

.fn-drag__list {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: clamp(4px, 1.2cqh, 8px);
  padding: clamp(5px, 1.6cqw, 8px);
  border-radius: clamp(9px, 2.6cqw, 13px);
  border: 1.5px dashed #cdd8ea;
  background: #f7faff;
  overflow: hidden;
  transition: border-color .18s ease, background .18s ease;
}

.fn-drag__list.is-over {
  border-color: var(--md-primary, #0b57d0);
  background: #e9f1ff;
}

.fn-drag__item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: clamp(5px, 1.6cqh, 9px) clamp(7px, 2.2cqw, 11px);
  border-radius: 9px;
  background: #ffffff;
  border: 1px solid #e0e7f2;
  box-shadow: 0 6px 14px -12px rgba(16, 28, 52, .5);
  font-size: clamp(9.5px, 2.5cqw, 12px);
  font-weight: 500;
  color: var(--md-on-surface, #191c22);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  transition: transform .2s cubic-bezier(.2, .8, .2, 1), opacity .18s ease, box-shadow .2s ease;
}

.fn-drag__item::before {
  content: "";
  flex: none;
  width: 4px;
  height: 14px;
  border-radius: 2px;
  background: repeating-linear-gradient(180deg, #b9c6dd 0 2px, transparent 2px 4px);
}

.fn-drag__item:hover { transform: translateY(-1px); box-shadow: 0 10px 18px -12px rgba(16, 28, 52, .55); }
.fn-drag__item:active { cursor: grabbing; }
.fn-drag__item.is-dragging { opacity: .4; transform: scale(.97); }

.fn-drag__empty {
  margin: auto;
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  color: #9aa3b5;
  pointer-events: none;
}

@container (max-height: 230px) {
  .fn-drag__head { display: none; }
}

.fn-drag.is-reduced .fn-drag__item,
.fn-drag.is-reduced .fn-drag__list { transition: none; }
`;

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);

  const wrap = document.createElement('div');
  wrap.className = 'fn-drag' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<div class="fn-drag__head">',
    '  <span class="fn-drag__kicker">HTML5 DRAG &amp; DROP</span>',
    '  <span class="fn-drag__state" role="status">按住卡片拖到右侧「完成」</span>',
    '</div>',
    '<div class="fn-drag__cols">',
    '  <div class="fn-drag__col">',
    '    <span class="fn-drag__label">待办 <b data-count="todo">0</b></span>',
    '    <div class="fn-drag__list" data-drop="todo" aria-label="待办">',
    TASKS.map((task) => '      <div class="fn-drag__item" draggable="true" data-id="' + task.id + '">' + task.label + '</div>').join(''),
    '    </div>',
    '  </div>',
    '  <div class="fn-drag__col">',
    '    <span class="fn-drag__label">完成 <b data-count="done">0</b></span>',
    '    <div class="fn-drag__list" data-drop="done" aria-label="完成"></div>',
    '  </div>',
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  const state = wrap.querySelector('.fn-drag__state');
  const lists = [...wrap.querySelectorAll('.fn-drag__list')];
  const counts = {
    todo: wrap.querySelector('[data-count="todo"]'),
    done: wrap.querySelector('[data-count="done"]')
  };
  let dragId = null;

  const sync = () => {
    lists.forEach((list) => {
      const key = list.dataset.drop;
      const items = list.querySelectorAll('.fn-drag__item');
      counts[key].textContent = String(items.length);
      const empty = list.querySelector('.fn-drag__empty');
      if (!items.length && !empty) {
        const hint = document.createElement('span');
        hint.className = 'fn-drag__empty';
        hint.textContent = '拖到这里';
        list.appendChild(hint);
      } else if (items.length && empty) {
        empty.remove();
      }
    });
  };

  const onDragStart = (event) => {
    const item = event.target.closest('.fn-drag__item');
    if (!item) return;
    dragId = item.dataset.id;
    item.classList.add('is-dragging');
    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = 'move';
      event.dataTransfer.setData('text/plain', dragId);
    }
    state.textContent = '拖拽中：松手放到「完成」或拖回来';
  };

  const onDragEnd = (event) => {
    const item = event.target.closest('.fn-drag__item');
    if (item) item.classList.remove('is-dragging');
    lists.forEach((list) => list.classList.remove('is-over'));
    dragId = null;
  };

  const findList = (target) => target.closest('.fn-drag__list');

  const onDragOver = (event) => {
    const list = findList(event.target);
    if (!list) return;
    event.preventDefault();                 // 不 preventDefault 就不会触发 drop
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
    lists.forEach((item) => item.classList.toggle('is-over', item === list));
  };

  const onDragLeave = (event) => {
    const list = findList(event.target);
    if (list && !list.contains(event.relatedTarget)) list.classList.remove('is-over');
  };

  const onDrop = (event) => {
    const list = findList(event.target);
    if (!list) return;
    event.preventDefault();
    const id = dragId || (event.dataTransfer ? event.dataTransfer.getData('text/plain') : '');
    const item = wrap.querySelector('.fn-drag__item[data-id="' + id + '"]');
    if (!item) return;
    item.classList.remove('is-dragging');
    list.appendChild(item);
    lists.forEach((node) => node.classList.remove('is-over'));
    state.textContent = '已移到「' + list.dataset.drop.replace('todo', '待办').replace('done', '完成') + '」· 拖回可撤销';
    sync();
  };

  wrap.addEventListener('dragstart', onDragStart);
  wrap.addEventListener('dragend', onDragEnd);
  wrap.addEventListener('dragover', onDragOver);
  wrap.addEventListener('dragleave', onDragLeave);
  wrap.addEventListener('drop', onDrop);
  sync();

  return () => {
    wrap.removeEventListener('dragstart', onDragStart);
    wrap.removeEventListener('dragend', onDragEnd);
    wrap.removeEventListener('dragover', onDragOver);
    wrap.removeEventListener('dragleave', onDragLeave);
    wrap.removeEventListener('drop', onDrop);
  };
}
