/* 悬停扫光：一道斜向高光扫过按钮，悬停只触发一次 */

export const style = `
.fx-shine {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
}

.fx-shine__btn {
  --dur: .9s;
  position: relative;
  overflow: hidden;
  padding: 14px 28px;
  border: 1px solid rgba(11, 87, 208, .3);
  border-radius: 10px;
  background: #d8e2ff;
  color: #001a41;
  font-size: 13px;
  letter-spacing: .12em;
  cursor: pointer;
  transition: border-color .3s, color .3s;
}

.fx-shine__btn::after {
  content: "";
  position: absolute;
  top: -30%;
  bottom: -30%;
  left: -45%;
  width: 45%;
  background: linear-gradient(
    100deg,
    transparent,
    rgba(255, 255, 255, .85),
    transparent
  );
  transform: translateX(0) skewX(-18deg);
}

.fx-shine__btn:hover {
  border-color: rgba(11, 87, 208, .58);
  color: #001a41;
}

/* 动画挂在 :hover 上：移出后 animation 被移除，再进入即重放 */
.fx-shine__btn:hover::after {
  animation: fx-shine-go var(--dur) ease-out;
}

@keyframes fx-shine-go {
  from { transform: translateX(0) skewX(-18deg); }
  to   { transform: translateX(340%) skewX(-18deg); }
}
`;

export function mount(stage, params) {
  const wrap = document.createElement('div');
  wrap.className = 'fx-shine';
  wrap.innerHTML = '<button class="fx-shine__btn" type="button">悬 停 扫 光</button>';
  stage.appendChild(wrap);

  const button = wrap.firstElementChild;
  button.style.setProperty('--dur', (params.duration || 900) + 'ms');

  return () => {};
}
