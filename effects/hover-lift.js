/* 悬停上浮：位移 + 放大 + 阴影扩散 + 箭头位移 */

export const style = `
.fx-lift {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
}

.fx-lift__card {
  --lift: -8px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 78%;
  padding: 16px 18px;
  border: 1px solid #dfe5f0;
  border-radius: 12px;
  background: linear-gradient(160deg, #ffffff, #f1f5fc);
  box-shadow: 0 6px 14px -10px rgba(16, 28, 52, .16);
  transition:
    transform .35s cubic-bezier(.2, .8, .2, 1),
    box-shadow .35s cubic-bezier(.2, .8, .2, 1),
    border-color .35s;
}

.fx-lift__card:hover {
  transform: translateY(var(--lift)) scale(1.02);
  border-color: rgba(11, 87, 208, .42);
  box-shadow:
    0 28px 46px -24px rgba(16, 28, 52, .3),
    0 0 0 1px rgba(11, 87, 208, .16);
}

.fx-lift__t { font-size: 14px; font-weight: 600; color: #191c22; }
.fx-lift__s { font-size: 11px; color: #727783; }

.fx-lift__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 10px;
  font-family: var(--mono, monospace);
  font-size: 10px;
  letter-spacing: .14em;
  color: #727783;
}

.fx-lift__arrow {
  color: #0b57d0;
  transition: transform .35s cubic-bezier(.2, .8, .2, 1);
}

.fx-lift__card:hover .fx-lift__arrow { transform: translateX(5px); }
`;

export function mount(stage, params) {
  const card = document.createElement('div');
  card.className = 'fx-lift';
  card.innerHTML = [
    '<div class="fx-lift__card">',
    '<strong class="fx-lift__t">悬停上浮</strong>',
    '<span class="fx-lift__s">抬起 / 放大 / 阴影扩散</span>',
    '<div class="fx-lift__row"><span>HOVER ME</span><span class="fx-lift__arrow">→</span></div>',
    '</div>'
  ].join('');
  stage.appendChild(card);

  const panel = card.firstElementChild;
  panel.style.setProperty('--lift', '-' + (params.lift || 8) + 'px');

  return () => {};
}
