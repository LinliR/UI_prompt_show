/* 通用工具：注入样式 / 复制 / 轻提示 / 文本处理 */

/** 同一个效果只注入一次样式，避免重复挂载时堆叠 <style> */
export function injectStyle(id, css) {
  if (document.getElementById(id)) return;
  const node = document.createElement('style');
  node.id = id;
  node.textContent = css;
  document.head.appendChild(node);
}

/** 去掉模板字符串 / 函数源码首部的公共缩进，让展示的代码可直接读 */
export function dedent(text) {
  const lines = String(text).replace(/\t/g, '  ').split('\n');
  const indents = lines.filter((line) => line.trim()).map((line) => line.match(/^\s*/)[0].length);
  const base = indents.length ? Math.min(...indents) : 0;
  return lines.map((line) => line.slice(base)).join('\n').trim();
}

/** 插入 HTML 前转义，防止提示词里的尖括号破坏结构 */
export function esc(text) {
  return String(text).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

let toastTimer = 0;
export function toast(message) {
  const node = document.getElementById('toast');
  if (!node) return;
  node.textContent = message;
  node.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove('is-on'), 1700);
}

/** 复制文本，非 https / 老浏览器下退回 execCommand */
export async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (_) {
    /* 继续走兜底方案 */
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch (_) {
    return false;
  }
}

export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
