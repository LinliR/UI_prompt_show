/* 原生下拉与联想：<select>/<optgroup> 弹出系统菜单，<input list> + <datalist> 做轻量联想 */

let seq = 0;

const CHEVRON = 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23424752%27 stroke-width=%272.2%27 stroke-linecap=%27round%27%3E%3Cpath d=%27m6 9 6 6 6-6%27/%3E%3C/svg%3E")';

export const style = `
.fn-select {
  container-type: size;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(8px, 2.4cqh, 14px);
  width: 100%;
  height: 100%;
  padding: clamp(10px, 3.2cqw, 22px);
  border-radius: 14px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5fd 100%);
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  overflow: hidden;
  color-scheme: light;
}

.fn-select__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.fn-select__kicker {
  font-family: var(--mono, monospace);
  font-size: clamp(8px, 2.2cqw, 10.5px);
  letter-spacing: .14em;
  color: var(--md-primary, #0b57d0);
  white-space: nowrap;
}

.fn-select__val {
  font-family: var(--mono, monospace);
  font-size: clamp(8.5px, 2.3cqw, 11px);
  color: var(--md-on-surface-variant, #424752);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.fn-select__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(8px, 2.4cqw, 14px);
}

.fn-select__field {
  display: grid;
  gap: 4px;
  min-width: 0;
}

.fn-select__field > span {
  font-size: clamp(9px, 2.4cqw, 11px);
  color: var(--md-on-surface-variant, #424752);
}

.fn-select__field select,
.fn-select__field input {
  width: 100%;
  min-width: 0;
  height: clamp(32px, 10cqh, 44px);
  padding: 0 clamp(8px, 2.2cqw, 12px);
  border-radius: 10px;
  border: 1px solid var(--md-outline-variant, #c2c7d3);
  background-color: #ffffff;
  font: inherit;
  font-size: clamp(11px, 2.8cqw, 14px);
  color: var(--md-on-surface, #191c22);
  outline: none;
  transition: border-color .2s ease, box-shadow .2s ease;
}

.fn-select__field select {
  -webkit-appearance: none;
  appearance: none;
  padding-right: clamp(24px, 7cqw, 32px);
  background-image: ${CHEVRON};
  background-repeat: no-repeat;
  background-position: right 8px center;
  background-size: 14px 14px;
  cursor: pointer;
}

.fn-select__field select:focus,
.fn-select__field input:focus {
  border-color: var(--md-primary, #0b57d0);
  box-shadow: 0 0 0 3px rgba(11, 87, 208, .16);
}

.fn-select__tip {
  font-size: clamp(8.5px, 2.2cqw, 10.5px);
  color: var(--md-outline, #727783);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@container (max-height: 230px) {
  .fn-select__head { display: none; }
}

.fn-select.is-reduced .fn-select__field select,
.fn-select.is-reduced .fn-select__field input { transition: none; }
`;

export function mount(stage, params = {}, options = {}) {
  const reduced = Boolean(options.reducedMotion);
  const uid = 'fn-select-list-' + (++seq);

  const planLabel = { starter: '入门版', pro: '专业版', team: '团队版', ent: '企业版' };
  const cities = ['北京', '上海', '广州', '深圳', '杭州', '成都', '武汉', '西安'];

  const wrap = document.createElement('div');
  wrap.className = 'fn-select' + (reduced ? ' is-reduced' : '');
  wrap.innerHTML = [
    '<div class="fn-select__head">',
    '  <span class="fn-select__kicker">NATIVE SELECT + DATALIST</span>',
    '  <span class="fn-select__val" role="status"></span>',
    '</div>',
    '<div class="fn-select__grid">',
    '  <label class="fn-select__field"><span>套餐</span>',
    '    <select aria-label="套餐">',
    '      <optgroup label="个人">',
    '        <option value="starter">入门版 ¥0</option>',
    '        <option value="pro" selected>专业版 ¥39</option>',
    '      </optgroup>',
    '      <optgroup label="团队">',
    '        <option value="team">团队版 ¥99</option>',
    '        <option value="ent">企业版 定制</option>',
    '      </optgroup>',
    '    </select>',
    '  </label>',
    '  <label class="fn-select__field"><span>城市（输入联想）</span>',
    '    <input type="text" list="' + uid + '" placeholder="输入：上海" autocomplete="off" aria-label="城市">',
    '    <datalist id="' + uid + '">' + cities.map((c) => '<option value="' + c + '"></option>').join('') + '</datalist>',
    '  </label>',
    '</div>',
    '<div class="fn-select__tip">下拉面板由系统渲染；datalist 只给建议，不限制输入</div>'
  ].join('');
  stage.appendChild(wrap);

  const select = wrap.querySelector('select');
  const city = wrap.querySelector('input');
  const out = wrap.querySelector('.fn-select__val');

  const paint = () => {
    out.textContent = (planLabel[select.value] || select.value) + ' · ' + (city.value.trim() || '未选城市');
  };

  select.addEventListener('change', paint);
  city.addEventListener('input', paint);
  paint();

  return () => {
    select.removeEventListener('change', paint);
    city.removeEventListener('input', paint);
  };
}
