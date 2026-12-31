/* 点击波纹：从指针落点扩散，可叠加不打断 */

export const style = `
.fx-ripple {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
}

.fx-ripple__btn {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: 14px 28px;
  border: 1px solid rgba(11, 87, 208, .3);
  border-radius: 12px;
  background: #ffffff;
  color: #14233d;
  font-size: 13px;
  letter-spacing: .1em;
  cursor: pointer;
}

.fx-ripple__wave {
  position: absolute;
  z-index: -1;
  border-radius: 50%;
  pointer-events: none;
  background: radial-gradient(circle, rgba(72, 134, 255, .42), rgba(72, 134, 255, 0) 68%);
  transform: translate(-50%, -50%) scale(.3);
  animation: fx-ripple-go .62s ease-out forwards;
}

@keyframes fx-ripple-go {
  to {
    transform: translate(-50%, -50%) scale(1);
    opacity: 0;
  }
}
`;

export function mount(stage, params) {
  const wrap = document.createElement('div');
  wrap.className = 'fx-ripple';
  wrap.innerHTML = '<button class="fx-ripple__btn" type="button">点 击 试 试</button>';
  stage.appendChild(wrap);

  const button = wrap.firstElementChild;
  const radius = params.radius || 120;

  const onDown = (event) => {
    const rect = button.getBoundingClientRect();
    const wave = document.createElement('span');
    wave.className = 'fx-ripple__wave';
    wave.style.width = radius * 2 + 'px';
    wave.style.height = radius * 2 + 'px';
    wave.style.left = event.clientX - rect.left + 'px';
    wave.style.top = event.clientY - rect.top + 'px';
    button.appendChild(wave);

    // 动画结束后自行移除，连续点击自然叠加
    wave.addEventListener('animationend', () => wave.remove(), { once: true });
  };

  button.addEventListener('pointerdown', onDown);
  return () => button.removeEventListener('pointerdown', onDown);
}
