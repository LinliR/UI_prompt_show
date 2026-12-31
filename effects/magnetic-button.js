/* 磁吸按钮：按钮朝指针方向偏移，偏移量与距离成正比 */

export const style = `
.fx-magnet {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
}

.fx-magnet__btn {
  --mx: 0px;
  --my: 0px;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 13px 26px;
  border: 1px solid #c2c7d3;
  border-radius: 999px;
  background: #ffffff;
  color: #191c22;
  box-shadow: 0 2px 8px -4px rgba(16, 24, 44, .25);
  font-size: 13px;
  letter-spacing: .08em;
  transform: translate(var(--mx), var(--my));
  transition:
    transform .35s cubic-bezier(.2, .8, .2, 1),
    background .3s,
    border-color .3s,
    color .3s;
}

.fx-magnet__btn:hover {
  border-color: transparent;
  background: #d8e2ff;
  color: #001a41;
}

.fx-magnet__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
  box-shadow: 0 0 10px currentColor;
}
`;

export function mount(stage, params) {
  const wrap = document.createElement('div');
  wrap.className = 'fx-magnet';
  wrap.innerHTML = '<button class="fx-magnet__btn" type="button">'
    + '<span class="fx-magnet__dot"></span>磁 吸 按 钮</button>';
  stage.appendChild(wrap);

  const button = wrap.firstElementChild;
  // 强度系数：1 = 完全跟手，0 = 不动
  const strength = params.strength ?? 0.35;

  const onMove = (event) => {
    const rect = button.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    button.style.setProperty('--mx', ((event.clientX - cx) * strength).toFixed(1) + 'px');
    button.style.setProperty('--my', ((event.clientY - cy) * strength).toFixed(1) + 'px');
  };

  const onLeave = () => {
    button.style.setProperty('--mx', '0px');
    button.style.setProperty('--my', '0px');
  };

  // 监听整个舞台，指针在按钮周边也会被"吸"
  stage.addEventListener('mousemove', onMove);
  stage.addEventListener('mouseleave', onLeave);

  return () => {
    stage.removeEventListener('mousemove', onMove);
    stage.removeEventListener('mouseleave', onLeave);
  };
}
