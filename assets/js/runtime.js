/* 效果运行时：模块懒加载 + 挂载 / 卸载生命周期 */

import { injectStyle, reducedMotion } from './utils.js';

const loaded = new Map();   // id -> 模块
const pending = new Map();  // id -> 进行中的 import Promise
const mounted = new Map();  // id -> 清理函数

export function loadModule(entry) {
  if (loaded.has(entry.id)) return Promise.resolve(loaded.get(entry.id));
  if (pending.has(entry.id)) return pending.get(entry.id);

  // 本地服务偶发连接被重置时重试一次，避免单张卡片永久停在加载失败
  const attempt = (retries) => entry.load()
    .then((mod) => {
      pending.delete(entry.id);
      loaded.set(entry.id, mod);
      return mod;
    })
    .catch((error) => {
      if (retries > 0) {
        return new Promise((resolve) => setTimeout(resolve, 160)).then(() => attempt(retries - 1));
      }
      pending.delete(entry.id);
      throw error;
    });

  const task = attempt(1);
  pending.set(entry.id, task);
  return task;
}

export function getModule(id) {
  return loaded.get(id);
}

/** 挂载某个卡片的演示；进入视口时调用 */
export async function mountCard(record) {
  if (mounted.has(record.entry.id)) return;
  record.active = true;
  record.stage.classList.add('is-loading');

  try {
    const mod = await loadModule(record.entry);
    record.stage.classList.remove('is-loading');

    // 加载期间卡片可能已经滚出视口或被筛选掉
    if (!record.active || !record.stage.isConnected || mounted.has(record.entry.id)) return;

    injectStyle('fx-' + record.entry.id, mod.style);
    const cleanup = mod.mount(record.stage, { ...record.params }, { reducedMotion });

    mounted.set(record.entry.id, () => {
      try {
        if (typeof cleanup === 'function') cleanup();
      } finally {
        record.stage.innerHTML = '';
      }
    });
  } catch (error) {
    record.stage.classList.remove('is-loading');
    console.error('[PROMPT LAB] 效果加载失败:', record.entry.id, error);
  }
}

/** 卸载演示，清掉事件监听与 DOM */
export function unmountCard(record) {
  record.active = false;
  const cleanup = mounted.get(record.entry.id);
  if (!cleanup) return;
  cleanup();
  mounted.delete(record.entry.id);
}

/** 参数变化后重建演示 */
export function remountCard(record) {
  unmountCard(record);
  mountCard(record);
}
