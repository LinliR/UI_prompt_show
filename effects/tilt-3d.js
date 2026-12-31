/* 3D 倾斜：指针位置映射为 rotateX / rotateY，内部元素 translateZ 分层 */

export const style = `
.fx-tilt {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  perspective: 900px;
}

.fx-tilt__card {
  --rx: 0deg;
  --ry: 0deg;
  --gx: 50%;
  --gy: 50%;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 5px;
  width: 76%;
  height: 84%;
  padding: 16px;
  border: 1px solid #dbe3f2;
  border-radius: 12px;
  background: linear-gradient(150deg, #ffffff, #ecf1fa 62%);
  box-shadow: 0 22px 42px -28px rgba(16, 30, 60, .28);
  transform: rotateX(var(--rx)) rotateY(var(--ry));
  transform-style: preserve-3d;
  transition: transform .3s cubic-bezier(.2, .8, .2, 1);
}

/* 表面高光，让卡片看起来是凸的 */
.fx-tilt__card::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  background: radial-gradient(
    180px circle at var(--gx) var(--gy),
    rgba(72, 134, 255, .18),
    transparent 62%
  );
}

.fx-tilt__badge {
  font-family: var(--mono, monospace);
  font-size: 10px;
  letter-spacing: .22em;
  color: var(--accent, #0b57d0);
  transform: translateZ(30px);
}

.fx-tilt__t {
  font-size: 15px;
  font-weight: 600;
  color: #191c22;
  transform: translateZ(46px);
}

.fx-tilt__s {
  font-size: 11px;
  color: #727783;
  transform: translateZ(18px);
}
`;

export function mount(stage, params) {
  const wrap = document.createElement('div');
  wrap.className = 'fx-tilt';
  wrap.innerHTML = [
    '<div class="fx-tilt__card">',
    '<span class="fx-tilt__badge">DEPTH</span>',
    '<strong class="fx-tilt__t">3D 倾斜</strong>',
    '<span class="fx-tilt__s">指针即视角</span>',
    '</div>'
  ].join('');
  stage.appendChild(wrap);

  const card = wrap.firstElementChild;
  const max = params.angle || 12;

  const onMove = (event) => {
    const rect = wrap.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    // 0.5 是中心，减去它才能得到"偏离中心"的方向
    card.style.setProperty('--ry', ((px - 0.5) * max * 2).toFixed(2) + 'deg');
    card.style.setProperty('--rx', ((0.5 - py) * max * 2).toFixed(2) + 'deg');
    card.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
    card.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
  };

  const onLeave = () => {
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  };

  wrap.addEventListener('mousemove', onMove);
  wrap.addEventListener('mouseleave', onLeave);

  return () => {
    wrap.removeEventListener('mousemove', onMove);
    wrap.removeEventListener('mouseleave', onLeave);
  };
}
