/* ============================================================
   原生 UI 注册表
   一条记录 = 一个浏览器原生的控件 / 能力提醒：
   怎么用（snippets）、什么时候用（useCase）、踩坑要点（breakdown）
   新增一个条目 = 在 native/ 建演示文件 + 这里加一条记录
   ============================================================ */

export const nativeManifest = [
  {
    id: 'n-date',
    kind: 'native',
    title: '原生日期时间',
    desc: '日历面板、时间滚轮由系统接管，值格式统一',
    category: '表单控件',
    tags: ['表单控件'],
    native: '<input type="date"> · <input type="time"> · showPicker()',
    support: 'Baseline · 所有现代浏览器',
    level: 'wide',
    hint: '点输入框右侧的日历图标，或按「打开选择器」唤起系统面板',
    useCase: [
      '预约、排期、筛选等需要选日期或时间的场景，原生面板自动跟随系统语言、键盘与读屏。',
      '外观只能改输入框本身，弹出面板由浏览器绘制；提交格式固定为 yyyy-MM-dd / HH:mm，可用 valueAsDate 取 Date 对象。'
    ],
    prompt: '用原生 <input type="date"> 与 <input type="time"> 实现日期时间选择，不要引入第三方日历组件；需要按钮主动唤起时调用 showPicker()，并保留右侧日历图标这个原生入口。',
    breakdown: [
      { at: 'type="date" / "time"', how: 'Chrome、Safari、Firefox 都内置面板，点右侧日历或时钟图标即可弹出，值统一为 yyyy-MM-dd 与 HH:mm' },
      { at: 'showPicker()', how: '在用户手势里主动打开面板；不在手势中会抛 NotAllowedError，需要 try / catch 后退回 focus()' },
      { at: 'color-scheme: light', how: '给输入框声明配色方案，深色系统里面板与图标也不会突然变黑' },
      { at: '老浏览器兜底', how: '不支持时会退化成普通文本框，可先判断输入框能否接受 value 再启用增强' }
    ],
    snippets: [
      {
        label: 'HTML',
        code: `<label>
  入住日期
  <input type="date" name="checkin" value="2026-12-31" min="2026-01-01">
</label>
<label>
  到店时间
  <input type="time" name="arrival" value="14:30" step="900">
</label>
<button type="button" id="pick">打开选择器</button>`
      },
      {
        label: 'JS',
        code: `const date = document.querySelector('input[type="date"]');

document.getElementById('pick').addEventListener('click', () => {
  // 必须在用户手势里调用，否则会抛 NotAllowedError
  if (typeof date.showPicker === 'function') date.showPicker();
  else date.focus();
});

date.addEventListener('input', () => {
  console.log(date.value, date.valueAsDate); // "2026-12-31" Date
});`
      },
      {
        label: 'CSS',
        code: `input[type="date"],
input[type="time"] {
  color-scheme: light;          /* 面板与图标跟随浅色 */
  height: 40px;
  padding: 0 12px;
  border: 1px solid #c2c7d3;
  border-radius: 10px;
  font: inherit;
}

input[type="date"]::-webkit-calendar-picker-indicator {
  cursor: pointer;
}`
      }
    ],
    params: [],
    load: () => import('../../native/n-date.js')
  },
  {
    id: 'n-color',
    kind: 'native',
    title: '原生取色器',
    desc: '点一下弹出系统调色板，input 事件实时回传',
    category: '表单控件',
    tags: ['表单控件'],
    native: '<input type="color">',
    support: 'Baseline · 所有现代浏览器',
    level: 'wide',
    hint: '点下方两个圆形色钮，弹出系统调色板拖动选色',
    useCase: [
      '主题色、标签色、图表配色等需要自由选色的场景，最省事的做法就是原生取色器。',
      '只支持 #rrggbb 一种格式，透明度需另加滑杆；不同系统调色板长得不一样，但行为一致。'
    ],
    prompt: '用原生 <input type="color"> 做取色入口，监听 input 事件把 value 写进 CSS 变量实时预览，不要自己画调色板；用 ::-webkit-color-swatch 把色块改成圆形色钮。',
    breakdown: [
      { at: '<input type="color">', how: '点击弹出系统取色面板，value 永远是 7 位十六进制，input 事件随拖动实时触发' },
      { at: '::-webkit-color-swatch', how: '默认色块带内边距和方框，把 wrapper 的 padding 归零、swatch 设圆角与边框就能变成圆形色钮' },
      { at: '实时预览', how: '把输入框的 value 写进 --c1 / --c2，再用 color-mix() 派生浅底、描边与点缀色' },
      { at: '深色界面', how: '给输入框加 color-scheme: dark，系统调色板会跟着切成深色' }
    ],
    snippets: [
      {
        label: 'HTML',
        code: `<label>
  主色
  <input type="color" value="#0b57d0" aria-label="主色">
</label>
<label>
  点缀色
  <input type="color" value="#7aa7ff" aria-label="点缀色">
</label>`
      },
      {
        label: 'JS',
        code: `const wrap = document.querySelector('.preview');
const pickers = wrap.querySelectorAll('input[type="color"]');

pickers.forEach((input) => {
  input.addEventListener('input', () => {
    wrap.style.setProperty('--c1', pickers[0].value);
    wrap.style.setProperty('--c2', pickers[1].value);
    console.log('当前颜色', input.value.toUpperCase());
  });
});`
      },
      {
        label: 'CSS',
        code: `input[type="color"] {
  -webkit-appearance: none;
  appearance: none;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  overflow: hidden;
  cursor: pointer;
}

input[type="color"]::-webkit-color-swatch-wrapper { padding: 0; }

input[type="color"]::-webkit-color-swatch {
  border: 2px solid #fff;
  border-radius: 50%;
  box-shadow: 0 0 0 1px #c2c7d3;
}

.preview {
  background: color-mix(in srgb, var(--c1) 9%, #fff);
  border: 1px solid color-mix(in srgb, var(--c1) 28%, #fff);
}`
      }
    ],
    params: [],
    load: () => import('../../native/n-color.js')
  },
  {
    id: 'n-range',
    kind: 'native',
    title: '原生滑块',
    desc: '单行滑杆自带键盘、触屏与刻度，accent-color 换肤',
    category: '表单控件',
    tags: ['表单控件'],
    native: '<input type="range"> · list + <datalist> · accent-color',
    support: 'Baseline · 所有现代浏览器',
    level: 'wide',
    hint: '拖动滑杆，或聚焦后按 ← → 微调',
    useCase: [
      '音量、强度、缩放、筛选上限等连续数值，原生滑块已经处理好拖拽、方向键与读屏。',
      '双柄区间范围需要组合两个 range 或自建组件；单柄滑块的配色用 accent-color 一行搞定。'
    ],
    prompt: '用原生 <input type="range"> 做数值调节，用 accent-color 对齐主题色、用 list 属性关联 <datalist> 显示原生刻度，不要重造滑块。',
    breakdown: [
      { at: 'accent-color', how: '一行属性同时改轨道已填充部分与滑块颜色，Chrome、Safari、Firefox 都支持' },
      { at: 'list + <datalist>', how: 'range 关联带 value 的 datalist 后，Chrome 会在轨道上画出刻度点，不需要自己定位' },
      { at: 'input 事件', how: '拖动过程中持续触发，配合 output 实时显示数值；键盘左右键与 Home / End 自动可用' },
      { at: '触屏优化', how: '加 touch-action: manipulation 去掉双击缩放的等待，拖动更跟手' }
    ],
    snippets: [
      {
        label: 'HTML',
        code: `<label for="vol">音量</label>
<input id="vol" type="range" min="0" max="100" step="1" value="64" list="ticks">
<datalist id="ticks">
  <option value="0"></option>
  <option value="25"></option>
  <option value="50"></option>
  <option value="75"></option>
  <option value="100"></option>
</datalist>
<output for="vol">64</output>`
      },
      {
        label: 'JS',
        code: `const input = document.getElementById('vol');
const out = document.querySelector('output');

input.addEventListener('input', () => {
  out.value = input.value;   // 拖动过程中持续触发
});`
      },
      {
        label: 'CSS',
        code: `input[type="range"] {
  width: 100%;
  height: 28px;
  accent-color: #0b57d0;       /* 轨道与滑块一起换色 */
  cursor: pointer;
  touch-action: manipulation;
}

input[type="range"]:focus-visible {
  outline: 2px solid #0b57d0;
  outline-offset: 4px;
}`
      }
    ],
    params: [],
    load: () => import('../../native/n-range.js')
  },
  {
    id: 'n-select',
    kind: 'native',
    title: '原生下拉与联想',
    desc: '<select> 弹系统菜单，<datalist> 做轻量输入建议',
    category: '表单控件',
    tags: ['表单控件'],
    native: '<select> + <optgroup> · <input list> + <datalist>',
    support: 'Baseline · 所有现代浏览器',
    level: 'wide',
    hint: '展开套餐下拉，或在城市框里输入「上」看联想',
    useCase: [
      '选项固定且不多时优先 <select>，移动端会调起系统滚轮；需要自由输入又给建议时用 datalist。',
      '<select> 的弹出选项列表无法换肤，只能改触发框；多选、搜索、复杂分组再上组件库。'
    ],
    prompt: '选项固定时用原生 <select> 和 <optgroup> 分组，需要可输入的建议列表用 <input list> 配 <datalist>，只对触发框做外观定制，不要重写下拉菜单。',
    breakdown: [
      { at: 'appearance: none', how: '只去掉触发框的默认外观再自绘箭头；展开后的选项列表仍由操作系统绘制，不能换肤' },
      { at: '<optgroup label>', how: '给选项分组，读屏会念出分组名；聚焦后输入首字母可快速定位' },
      { at: '<datalist>', how: '只提供建议不限制输入；同一页面多个实例的 id 必须唯一，要用计数器生成' },
      { at: 'change 与 input', how: 'select 监听 change，datalist 输入框监听 input；datalist 不保证用户选了列表里的项' }
    ],
    snippets: [
      {
        label: 'HTML',
        code: `<label>
  套餐
  <select name="plan">
    <optgroup label="个人">
      <option value="starter">入门版 ¥0</option>
      <option value="pro" selected>专业版 ¥39</option>
    </optgroup>
    <optgroup label="团队">
      <option value="team">团队版 ¥99</option>
      <option value="ent">企业版 定制</option>
    </optgroup>
  </select>
</label>

<label>
  城市
  <input name="city" list="cities" placeholder="输入试试">
  <datalist id="cities">
    <option value="北京"></option>
    <option value="上海"></option>
    <option value="杭州"></option>
  </datalist>
</label>`
      },
      {
        label: 'JS',
        code: `const select = document.querySelector('select[name="plan"]');
const city = document.querySelector('input[name="city"]');

select.addEventListener('change', () => {
  console.log('套餐', select.value);
});

city.addEventListener('input', () => {
  console.log('城市输入', city.value);
});`
      },
      {
        label: 'CSS',
        code: `select {
  -webkit-appearance: none;
  appearance: none;
  height: 40px;
  padding: 0 32px 0 12px;
  border: 1px solid #c2c7d3;
  border-radius: 10px;
  background: #fff url("chevron.svg") no-repeat right 8px center / 14px;
  font: inherit;
  cursor: pointer;
}`
      }
    ],
    params: [],
    load: () => import('../../native/n-select.js')
  },
  {
    id: 'n-validate',
    kind: 'native',
    title: '原生表单校验',
    desc: '必填、格式、范围由浏览器拦下并弹系统气泡',
    category: '表单控件',
    tags: ['表单控件'],
    native: 'required · type="email" · pattern · :user-invalid · reportValidity()',
    support: 'Baseline · 所有现代浏览器（:user-invalid 较新）',
    level: 'wide',
    hint: '留空或填错邮箱点「订阅周报」，看浏览器原生提示气泡',
    useCase: [
      '登录、订阅、收货信息等常规表单，先用原生约束做第一层拦截，减少无效提交。',
      ':user-invalid 让标红只在用户交互后出现；想完全接管提示样式就给 form 加 novalidate 并自绘。'
    ],
    prompt: '用 required、type="email"、pattern、minlength 等原生约束做表单校验，用 :user-invalid 控制出错样式；提交事件里只处理校验通过的分支，不要自己写一套空值与正则判断。',
    breakdown: [
      { at: 'submit 才触发校验', how: '带约束的表单在提交时由浏览器拦截并弹出气泡，未通过时 submit 事件不会触发，代码只处理通过的情况' },
      { at: ':user-invalid / :user-valid', how: '只在用户交互过之后才匹配，页面刚打开不会一片红；老浏览器可用 :invalid 兜底但会一开始就标红' },
      { at: 'setCustomValidity()', how: '把业务规则写进原生气泡：传空字符串表示通过，传非空文本即视为错误信息' },
      { at: 'novalidate', how: '想自绘错误提示时给 form 加 novalidate，再用 checkValidity() / reportValidity() 手动控制时机' }
    ],
    snippets: [
      {
        label: 'HTML',
        code: `<form action="/subscribe">
  <label>
    工作邮箱
    <input type="email" name="email" required placeholder="you@studio.com">
  </label>
  <button type="submit">订阅周报</button>
</form>`
      },
      {
        label: 'JS',
        code: `const form = document.querySelector('form');
const email = form.email;

// 校验不通过时浏览器直接拦截，submit 事件根本不会触发
form.addEventListener('submit', (event) => {
  event.preventDefault();
  console.log('校验通过，提交', email.value);
});

// 需要加业务规则时，把错误写进原生气泡
email.addEventListener('change', () => {
  email.setCustomValidity(email.value.endsWith('@studio.com') ? '' : '请使用公司邮箱');
});`
      },
      {
        label: 'CSS',
        code: `input:user-invalid {
  border-color: #b3261e;
  box-shadow: 0 0 0 3px rgba(179, 38, 30, .14);
}

input:user-valid {
  border-color: #2e9e6b;
}`
      }
    ],
    params: [],
    load: () => import('../../native/n-validate.js')
  },
  {
    id: 'n-file',
    kind: 'native',
    title: '原生文件选择',
    desc: '系统文件选择器 + accept / multiple 过滤',
    category: '表单控件',
    tags: ['表单控件'],
    native: '<input type="file"> · accept · multiple · ::file-selector-button',
    support: 'Baseline · 所有现代浏览器',
    level: 'wide',
    hint: '点击上传区选择文件（会打开系统文件选择器）',
    useCase: [
      '上传头像、附件、导入数据时，原生选择器自带最近目录、搜索与多选，移动端还能调起相册与相机。',
      'accept 只是提示不是安全限制，类型与大小校验仍要在服务端做；拖拽上传需要另外监听 drop 事件。'
    ],
    prompt: '用原生 <input type="file" accept="image/*,.pdf" multiple> 选文件，监听 change 读取 input.files，用 ::file-selector-button 只给原生按钮换肤，不要重造文件选择器。',
    breakdown: [
      { at: 'accept / multiple', how: 'accept 给出候选类型（image/*、.pdf），multiple 允许多选；移动端会据此调起相册或相机' },
      { at: 'input.files', how: 'change 后拿到 FileList，每个 File 带 name、size、type，可用 URL.createObjectURL 直接预览图片' },
      { at: '::file-selector-button', how: '唯一能改的原生按钮样式钩子，把 input 自身透明覆盖在拖放区上即可做成任意造型' },
      { at: '重置选择', how: '想清空已选文件，把 input.value 设为空字符串即可，清空后 change 不会自动触发' }
    ],
    snippets: [
      {
        label: 'HTML',
        code: `<label class="dropzone">
  <input type="file" accept="image/*,.pdf" multiple>
  <span>点击选择文件</span>
</label>

<input type="file" accept="image/*">`
      },
      {
        label: 'JS',
        code: `const input = document.querySelector('input[type="file"]');

input.addEventListener('change', () => {
  const files = [...input.files];
  console.log(files.map((file) => file.name + ' · ' + file.size));
  // 图片可直接预览
  // const url = URL.createObjectURL(files[0]);
});

// 清空已选文件
// input.value = '';`
      },
      {
        label: 'CSS',
        code: `.dropzone {
  position: relative;
  display: flex;
  align-items: center;
  padding: 16px;
  border: 1.5px dashed #b7c4dc;
  border-radius: 14px;
  cursor: pointer;
}

.dropzone:focus-within { border-color: #0b57d0; }

.dropzone input {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}

/* 只改原生按钮本身 */
input[type="file"]::file-selector-button {
  margin-right: 10px;
  padding: 6px 14px;
  border: 0;
  border-radius: 999px;
  background: #d9e2f7;
  font: inherit;
  cursor: pointer;
}`
      }
    ],
    params: [],
    load: () => import('../../native/n-file.js')
  },
  {
    id: 'n-field-sizing',
    kind: 'native',
    title: '输入框自适应',
    desc: 'textarea 随内容长高，不用 JS 量高度',
    category: '表单控件',
    tags: ['表单控件'],
    native: 'field-sizing: content',
    support: '较新 · Chrome / Edge 123+ 支持，其余浏览器渐进增强',
    level: 'new',
    hint: '在输入框里换行或继续打字，看它自己长高',
    useCase: [
      '聊天输入框、备注、评论框等多行输入，希望从一行开始随内容长高时优先用它。',
      '配 max-height + overflow-y: auto 到上限后内部滚动；不支持时用 scrollHeight 回退，行为一致。'
    ],
    prompt: '让 <textarea> 随内容自动增高：优先用 CSS 的 field-sizing: content，配合 min-height、max-height 与 overflow-y: auto；用 input 事件更新字数，不支持时回退到 scrollHeight 重设高度。',
    breakdown: [
      { at: 'field-sizing: content', how: '表单控件按内容决定尺寸，textarea 从一行开始自动长高，不需要每次 input 都重设 height' },
      { at: 'CSS.supports 降级', how: '用 CSS.supports("field-sizing", "content") 判断，不支持时监听 input 把 height 设为 scrollHeight' },
      { at: 'max-height + overflow', how: '长到上限后出现内部滚动条，避免输入框把整块布局顶飞' },
      { at: 'rows="1"', how: '初始只占一行，配合 min-height 保证空状态也有可点击的高度' }
    ],
    snippets: [
      {
        label: 'HTML',
        code: `<textarea rows="1" maxlength="160" placeholder="写一句备注…"></textarea>`
      },
      {
        label: 'CSS',
        code: `textarea {
  field-sizing: content;      /* 核心：随内容长高 */
  min-height: 1.55em;
  max-height: 160px;
  resize: none;
  overflow-y: auto;
  line-height: 1.55;
  font: inherit;
}`
      },
      {
        label: 'JS',
        code: `const area = document.querySelector('textarea');
const native = CSS.supports('field-sizing', 'content');

area.addEventListener('input', () => {
  if (native) return;              // 原生支持时什么都不用做
  area.style.height = 'auto';
  area.style.height = Math.min(area.scrollHeight, 160) + 'px';
});`
      }
    ],
    params: [],
    load: () => import('../../native/n-field-sizing.js')
  },
  {
    id: 'n-dialog',
    kind: 'native',
    title: '原生对话框',
    desc: 'showModal() 进顶层，带遮罩、焦点锁与 Esc',
    category: '弹层与浮层',
    tags: ['弹层与浮层'],
    native: '<dialog> · show() / showModal() · ::backdrop',
    support: 'Baseline · 所有现代浏览器',
    level: 'wide',
    hint: '点「show() 非模态」留在卡片里，点「showModal() 模态」盖到整屏',
    useCase: [
      '确认删除、二次验证、表单弹层等阻断式交互，原生 <dialog> 一次解决焦点陷阱、Esc 与遮罩。',
      '非模态 show() 不锁焦点也不渲染遮罩，适合常驻面板；需要进出场动画时配合 @starting-style。'
    ],
    prompt: '用原生 <dialog> 做模态框：showModal() 打开、close(returnValue) 关闭，::backdrop 做遮罩，Esc 由浏览器负责；配合点击遮罩时判断 event.target === dialog 关闭，不要自己写焦点陷阱。',
    breakdown: [
      { at: 'showModal()', how: '把对话框放进顶层并自动聚焦第一个可交互元素，Tab 被限制在框内，背景下不可操作' },
      { at: '::backdrop', how: '遮罩伪元素只在模态时出现，可单独设置背景色与 backdrop-filter；点击遮罩关闭要判断 event.target === dialog' },
      { at: 'returnValue', how: '按钮带 value 或 close("ok") 写入返回值，close 事件里读取它区分取消、确认与 Esc' },
      { at: '非模态 show()', how: '留在正常文档流里、不锁焦点也没有遮罩；Esc 不会自动关闭，需自己监听 keydown 或使用 closedby="any"' }
    ],
    snippets: [
      {
        label: 'HTML',
        code: `<button type="button" id="open-modal">删除工作区</button>

<dialog id="confirm" aria-label="删除确认">
  <h2>删除「设计稿 v3」？</h2>
  <p>删除后可在回收站保留 30 天。</p>
  <form method="dialog">
    <button value="cancel">取消</button>
    <button value="ok">删除</button>
  </form>
</dialog>`
      },
      {
        label: 'JS',
        code: `const dialog = document.getElementById('confirm');

document.getElementById('open-modal').addEventListener('click', () => {
  dialog.returnValue = '';        // 每次打开前清掉旧返回值
  dialog.showModal();             // 模态；只显示的用 dialog.show()
});

dialog.addEventListener('close', () => {
  console.log('用户选择了', dialog.returnValue); // "ok" / "cancel" / ""（Esc）
});

// 点遮罩关闭：事件目标正好是 dialog 本身
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close('backdrop');
});`
      },
      {
        label: 'CSS',
        code: `dialog {
  width: min(86%, 330px);
  padding: 0;
  border: 0;
  border-radius: 18px;
  box-shadow: 0 30px 70px -24px rgba(10, 22, 48, .55);
}

dialog::backdrop {
  background: rgba(12, 20, 38, .48);
  backdrop-filter: blur(3px);
}`
      }
    ],
    params: [],
    load: () => import('../../native/n-dialog.js')
  },
  {
    id: 'n-popover',
    kind: 'native',
    title: '原生轻量浮层',
    desc: 'popover 属性声明一个菜单，点空白处自动收起',
    category: '弹层与浮层',
    tags: ['弹层与浮层'],
    native: 'popover · popovertarget · popovertargetaction',
    support: 'Baseline · 主流浏览器新版（2024 起）',
    level: 'modern',
    hint: '点「分享选项」展开，再点空白处或按 Esc 收起',
    useCase: [
      '下拉菜单、气泡菜单、提示卡这类轻量浮层，用 popover 不用自己处理 z-index 与点击外部关闭。',
      'popover 打开后位于顶层，不受父级 overflow 裁切；位置需要自己算，或交给 CSS 锚点定位。'
    ],
    prompt: '用原生 Popover API 做菜单浮层：元素加 popover 属性，触发按钮写 popovertarget，菜单项点击后调用 hidePopover()；利用自带的顶层渲染与 light dismiss，不要手写点击外部关闭。',
    breakdown: [
      { at: 'popover="auto"', how: '打开时自动关掉其他同类型浮层，点空白处或按 Esc 自动收起，不需要监听 document' },
      { at: 'manual / hint', how: 'manual 不自动关闭由代码控制；hint 不会关掉 auto 浮层，适合悬浮提示' },
      { at: 'toggle 事件', how: 'newState 为 open / closed，在打开瞬间读取触发按钮的 rect 写 left / top 即可贴住按钮' },
      { at: '顶层渲染', how: '展开时进入 top layer，不会被父级 overflow: hidden 裁掉，也不怕 z-index 竞争' }
    ],
    snippets: [
      {
        label: 'HTML',
        code: `<button type="button" popovertarget="share-menu">分享选项</button>

<div id="share-menu" popover role="menu">
  <button type="button" role="menuitem">复制链接</button>
  <button type="button" role="menuitem">生成图片</button>
  <button type="button" role="menuitem">发送到设备</button>
</div>`
      },
      {
        label: 'JS',
        code: `const btn = document.querySelector('[popovertarget]');
const menu = document.getElementById('share-menu');

// 打开时把菜单贴到按钮下方（不贴也可以，默认在视口居中）
menu.addEventListener('toggle', (event) => {
  if (event.newState !== 'open') return;
  const b = btn.getBoundingClientRect();
  const m = menu.getBoundingClientRect();
  menu.style.left = Math.min(b.left, innerWidth - m.width - 8) + 'px';
  menu.style.top = (b.bottom + 8) + 'px';
});

// 点击菜单项后手动收起
menu.addEventListener('click', (event) => {
  if (event.target.closest('[role="menuitem"]')) menu.hidePopover();
});`
      },
      {
        label: 'CSS',
        code: `[popover] {
  position: fixed;            /* 顶层固定定位，left / top 由 JS 写入 */
  inset: auto;
  margin: 0;
  padding: 6px;
  border: 1px solid #c2c7d3;
  border-radius: 14px;
  background: #fff;
  box-shadow: 0 24px 50px -20px rgba(10, 22, 48, .45);
}

[popover]:popover-open {
  display: flex;
  flex-direction: column;
  gap: 2px;
}`
      }
    ],
    params: [],
    load: () => import('../../native/n-popover.js')
  },
  {
    id: 'n-anchor',
    kind: 'native',
    title: 'CSS 锚点定位',
    desc: '提示气泡贴住按钮，空间不够自动翻转',
    category: '弹层与浮层',
    tags: ['弹层与浮层'],
    native: 'anchor-name · position-anchor · position-area · position-try-fallbacks',
    support: '较新 · Chrome / Edge 新版本支持，建议 @supports 渐进增强',
    level: 'new',
    hint: '点「换个位置」把按钮挪到四角，看气泡自动翻转',
    useCase: [
      '菜单、提示气泡、选择框需要跟随某个按钮定位时，用 CSS 锚点定位可以彻底去掉 JS 里的 getBoundingClientRect。',
      '支持度还在铺开，务必用 @supports 检测，不支持时退回相对定位的兜底方案。'
    ],
    prompt: '用 CSS 锚点定位把提示气泡绑定到按钮：按钮声明 anchor-name，气泡用 position-anchor + position-area: top 贴到上方，再加 position-try-fallbacks: flip-block 处理空间不足；用 @supports 判断并准备绝对定位兜底。',
    breakdown: [
      { at: 'anchor-name', how: '在锚点元素上声明自定义标识（--btn），同一页面必须唯一，多实例要用计数器生成' },
      { at: 'position-anchor + position-area', how: '气泡用 position-anchor 指向锚点，position-area: top 表示放进锚点上方的区域' },
      { at: 'position-try-fallbacks', how: '上方放不下时按顺序尝试 flip-block / flip-inline，自动翻到下方或侧面' },
      { at: '对齐与参照块', how: 'justify-self: anchor-center 水平对准锚点、align-self: end 贴住区域底边；气泡的定位参照块要留出上方空间，否则上方区域高度为 0 会翻不下去' },
      { at: '@supports 兜底', how: 'CSS.supports("position-area", "top") 或 anchor-center 为假时给容器加 is-fallback，用相对按钮的绝对定位代替' }
    ],
    snippets: [
      {
        label: 'HTML',
        code: `<button class="cart" type="button">加入购物车</button>
<span class="tip" role="tooltip">新客立减 ¥20</span>`
      },
      {
        label: 'CSS',
        code: `.cart {
  anchor-name: --cart;
}

.tip {
  position: absolute;
  position-anchor: --cart;
  position-area: top;
  justify-self: anchor-center;   /* 水平方向对准锚点中心 */
  align-self: end;               /* 贴住上方区域的底边，紧挨按钮 */
  margin: 8px 0;                 /* 翻转后同样保留 8px 间距 */
  position-try-fallbacks: flip-block, flip-inline;
}

/* 不支持锚点定位时退回相对定位 */
@supports not (position-area: top) {
  .tip { left: 50%; bottom: calc(100% + 8px); transform: translateX(-50%); }
}`
      },
      {
        label: 'JS',
        code: `// 多实例时锚点名称必须唯一，用计数器生成
let seq = 0;
const name = '--tip-' + (++seq);
btn.style.setProperty('anchor-name', name);
tip.style.setProperty('position-anchor', name);

// 能力检测
const supported = CSS.supports('position-area', 'top') && CSS.supports('justify-self', 'anchor-center');`
      }
    ],
    params: [],
    load: () => import('../../native/n-anchor.js')
  },
  {
    id: 'n-starting',
    kind: 'native',
    title: '原生开合动画',
    desc: '@starting-style 让 display:none 的东西也能淡入',
    category: '弹层与浮层',
    tags: ['弹层与浮层'],
    native: '@starting-style · transition-behavior: allow-discrete',
    support: '较新 · 主流浏览器新版支持',
    level: 'modern',
    hint: '点「查看提示卡」展开 / 收起，看入场与退场都有过渡',
    useCase: [
      'popover、dialog、下拉菜单这类从 display: none 切换出来的浮层，想做入场与退场过渡时用它。',
      '退场要同时过渡 overlay 与 display 并加 allow-discrete，否则元素会瞬间消失。'
    ],
    prompt: '给 popover 或 dialog 做原生进出场动画：用 @starting-style 定义第一次显示时的起始帧（透明 + 位移 + 缩放），关闭态写 :not(:popover-open)，transition 里给 overlay 与 display 加 allow-discrete 让退场也能播完。',
    breakdown: [
      { at: '@starting-style', how: '描述元素第一次变为可见时的样式，浏览器把它当第一帧，再过渡到正常样式' },
      { at: ':not(:popover-open)', how: '关闭时把 opacity 与 transform 归位，配合 allow-discrete 让元素在退场动画播完后才隐藏' },
      { at: 'allow-discrete', how: 'overlay 与 display 属于离散属性默认不能过渡，transition-behavior: allow-discrete 让它们在过渡结束后才切换' },
      { at: 'popover 进场', how: 'popover 通过 :popover-open 命中 @starting-style，不用 JS 也能有入场帧；位置仍需 JS 或锚点定位' }
    ],
    snippets: [
      {
        label: 'HTML',
        code: `<button type="button" popovertarget="toast-card">查看提示卡</button>

<div id="toast-card" popover>
  <b>已加入收藏</b>
  <span>再次点击或点空白处收起</span>
</div>`
      },
      {
        label: 'CSS',
        code: `[popover] {
  opacity: 1;
  transform: translateY(0) scale(1);
  transition:
    opacity .22s ease,
    transform .3s cubic-bezier(.34, 1.4, .64, 1),
    overlay .3s allow-discrete,
    display .3s allow-discrete;
}

/* 关闭态：透明度与缩放归零，等退场播完再隐藏 */
[popover]:not(:popover-open) {
  opacity: 0;
  transform: translateY(8px) scale(.94);
}

/* 第一次显示时的起始帧 */
@starting-style {
  [popover]:popover-open {
    opacity: 0;
    transform: translateY(8px) scale(.94);
  }
}`
      },
      {
        label: 'JS',
        code: `const panel = document.getElementById('toast-card');

panel.addEventListener('toggle', (event) => {
  // newState: "open" 入场 / "closed" 退场
  console.log(event.newState);
});`
      }
    ],
    params: [],
    load: () => import('../../native/n-starting.js')
  },
  {
    id: 'n-details',
    kind: 'native',
    title: '互斥手风琴',
    desc: '<details name> 同名分组，同时只展开一项',
    category: '弹层与浮层',
    tags: ['弹层与浮层'],
    native: '<details> + <summary> + name',
    support: 'Baseline · 主流浏览器支持',
    level: 'wide',
    hint: '依次点开三个问题，同一时间只会展开一个',
    useCase: [
      'FAQ、设置分组、说明折叠，原生 details 自带展开状态与键盘支持，同名 name 还能互斥。',
      '想加平滑高度过渡可配合 ::details-content 与 interpolate-size，目前属于渐进增强。'
    ],
    prompt: '用原生 <details> 与 <summary> 做手风琴，多个分组用相同的 name 属性实现互斥展开；隐藏默认三角并自绘箭头，用 [open] 状态控制旋转。',
    breakdown: [
      { at: 'name="faq"', how: '同名的多个 details 同时只能打开一个，打开新的会自动收起旧的，不需要监听 toggle' },
      { at: 'summary::-webkit-details-marker', how: '隐藏浏览器默认的三角，再用 summary::after 画箭头并在 [open] 时旋转' },
      { at: 'details[open]', how: '展开状态直接作为样式钩子，标题颜色、背景与箭头都跟着变' },
      { at: '可访问性', how: 'summary 自带按钮语义与键盘 Enter / Space 切换，读屏会播报展开状态' }
    ],
    snippets: [
      {
        label: 'HTML',
        code: `<details name="faq" open>
  <summary>支持 7 天无理由退款吗？</summary>
  <p>支持。未使用的订单 7 天内可在订单页一键退回。</p>
</details>

<details name="faq">
  <summary>团队版怎么计算人数？</summary>
  <p>按激活的成员席位计费，随时增减。</p>
</details>`
      },
      {
        label: 'CSS',
        code: `summary {
  display: flex;
  align-items: center;
  padding: 10px 14px;
  cursor: pointer;
  list-style: none;                 /* 去掉默认三角 */
}

summary::-webkit-details-marker { display: none; }

summary::after {
  content: "";
  width: 7px;
  height: 7px;
  margin-left: auto;
  border-right: 2px solid #727783;
  border-bottom: 2px solid #727783;
  transform: rotate(45deg);
  transition: transform .25s ease;
}

details[open] summary::after {
  transform: rotate(-135deg);
  border-color: #0b57d0;
}`
      },
      {
        label: 'JS',
        code: `// 互斥、展开、键盘切换全是原生行为，不需要 JS
// 需要监听展开状态时：
document.querySelectorAll('details').forEach((item) => {
  item.addEventListener('toggle', () => console.log(item.open));
});`
      }
    ],
    params: [],
    load: () => import('../../native/n-details.js')
  },
  {
    id: 'n-text-wrap',
    kind: 'native',
    title: '文字折行控制',
    desc: '标题各行字数均衡，正文避免孤行',
    category: '文本与排版',
    tags: ['文本与排版'],
    native: 'text-wrap: balance / pretty',
    support: 'Baseline · 主流浏览器支持（balance 更早）',
    level: 'wide',
    hint: '切换 balance / pretty / 默认，看同一段标题与正文的折行差别',
    useCase: [
      '营销标题、卡片标题容易出现最后一行只剩一两个字，balance 能把字数均分到各行。',
      '正文长段用 pretty 避免末行孤字；只对短文本用 balance，段落太长浏览器会忽略。'
    ],
    prompt: '给标题加 text-wrap: balance 让多行字数均衡，给正文段落加 text-wrap: pretty 避免孤行；不要为了折行手动插入 <br>，响应式宽度下会错位。',
    breakdown: [
      { at: 'text-wrap: balance', how: '浏览器重新分配每行字数，让最宽行与最窄行尽量接近；适用于 6 行以内的标题' },
      { at: 'text-wrap: pretty', how: '不追求行宽相等，而是避免末行只剩一两个字并优化断词，用于正文长段落' },
      { at: '不要手插 <br>', how: '写死换行在窄屏会出现尴尬断句，折行交给浏览器按可用宽度计算' },
      { at: '配合 max-width', how: '标题限制在 18 到 22 个汉字宽度内，balance 的效果最明显' }
    ],
    snippets: [
      {
        label: 'CSS',
        code: `h1, h2, h3 {
  text-wrap: balance;       /* 标题：各行字数均衡 */
}

p {
  text-wrap: pretty;        /* 正文：避免孤行与断词 */
}

/* 超出 6 行的长段落会被浏览器忽略 balance，属正常行为 */`
      },
      {
        label: 'HTML',
        code: `<h2>把提示词拆成可复现的交互样本，让每一次动效都有据可查</h2>
<p>折行平衡会把标题的字数均匀分到每一行，避免最后一行只剩一两个字。</p>`
      }
    ],
    params: [],
    load: () => import('../../native/n-text-wrap.js')
  },
  {
    id: 'n-line-clamp',
    kind: 'native',
    title: '多行截断',
    desc: '-webkit-line-clamp 已是事实标准，纯 CSS 省略',
    category: '文本与排版',
    tags: ['文本与排版'],
    native: '-webkit-line-clamp · -webkit-box · text-overflow',
    support: 'Baseline · 所有现代浏览器',
    level: 'wide',
    hint: '切换 1 行 / 2 行 / 3 行 / 全文，看省略号自动补上',
    useCase: [
      '卡片摘要、评论预览、列表标题需要固定行数并在末尾显示省略号时，直接用它。',
      '需要知道是否被截断时可在 JS 里比较 scrollHeight 与 clientHeight，再决定是否显示「展开全文」。'
    ],
    prompt: '用 -webkit-line-clamp 做多行截断：display: -webkit-box、-webkit-box-orient: vertical、-webkit-line-clamp: N 配合 overflow: hidden，再写标准 line-clamp 属性；展开全文时把这组属性移除。',
    breakdown: [
      { at: 'display: -webkit-box', how: '必须搭配 -webkit-box-orient: vertical 与 overflow: hidden，否则 line-clamp 不生效' },
      { at: '-webkit-line-clamp: N', how: '限制显示 N 行，多出的文字在末尾自动补省略号；展开时把该属性设为 unset 即可' },
      { at: '单行省略', how: '单行场景更简单：white-space: nowrap + overflow: hidden + text-overflow: ellipsis' },
      { at: '判断是否被截断', how: '内容溢出时 scrollHeight > clientHeight，据此决定是否显示展开按钮' }
    ],
    snippets: [
      {
        label: 'CSS',
        code: `.clamp {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;            /* 标准属性，作为渐进增强 */
  overflow: hidden;
}

/* 展开全文：去掉截断 */
.clamp.is-full {
  display: block;
  -webkit-line-clamp: unset;
  line-clamp: unset;
}

/* 单行省略 */
.ellipsis {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}`
      },
      {
        label: 'JS',
        code: `const el = document.querySelector('.clamp');

// 内容是否被截断
const clamped = el.scrollHeight > el.clientHeight + 1;
toggleBtn.hidden = !clamped;

toggleBtn.addEventListener('click', () => {
  el.classList.toggle('is-full');
});`
      }
    ],
    params: [],
    load: () => import('../../native/n-line-clamp.js')
  },
  {
    id: 'n-highlight',
    kind: 'native',
    title: '自定义高亮',
    desc: '用 Range 标记文字，不改 DOM 就能上色',
    category: '文本与排版',
    tags: ['文本与排版'],
    native: 'CSS.highlights · ::highlight() · Range',
    support: '较新 · Chrome / Edge / Safari 新版本支持',
    level: 'new',
    hint: '改输入框里的关键词，看命中处实时高亮',
    useCase: [
      '搜索关键词高亮、代码检索、批注标记这类场景，不想破坏原有 DOM 或虚拟列表结构时用它。',
      '高亮名是全局注册表，多实例要用唯一名称并在卸载时清除；不支持时退回 <mark> 包裹。'
    ],
    prompt: '用 CSS Custom Highlight API 做搜索高亮：遍历文本节点用 Range 找到匹配区间，new Highlight(...ranges) 注册到 CSS.highlights，再用 ::highlight(name) 定义配色，不要直接改 innerHTML 塞 <mark>。',
    breakdown: [
      { at: 'Range + TreeWalker', how: '在文本节点上按关键词位置创建 Range，保留元素结构与事件不被打断' },
      { at: 'CSS.highlights.set(name, highlight)', how: '注册表按名称保存高亮，重名会覆盖；每个实例用唯一名称并在卸载时 delete' },
      { at: '::highlight(name)', how: '该伪元素只能用颜色、背景、文字装饰等少量属性，规则可按实例动态注入' },
      { at: '不支持时', how: '用正则把文本替换成 <mark> 包裹，转义关键词后再输出 HTML' }
    ],
    snippets: [
      {
        label: 'JS',
        code: `const name = 'search-hl';
const keyword = '动效';

// 每个实例一条专属配色规则
const style = document.createElement('style');
style.textContent = '::highlight(' + name + ') { background: #ffe08a; color: #3a2e00; }';
document.head.appendChild(style);

function highlight(root, word) {
  const ranges = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    const text = node.nodeValue.toLowerCase();
    let i = text.indexOf(word.toLowerCase());
    while (i !== -1) {
      const range = document.createRange();
      range.setStart(node, i);
      range.setEnd(node, i + word.length);
      ranges.push(range);
      i = text.indexOf(word.toLowerCase(), i + word.length);
    }
    node = walker.nextNode();
  }
  if (ranges.length) CSS.highlights.set(name, new Highlight(...ranges));
  else CSS.highlights.delete(name);
}`
      },
      {
        label: 'CSS',
        code: `/* 伪元素选择器里的名字要和 CSS.highlights.set 的第一个参数一致 */
::highlight(search-hl) {
  background-color: #ffe08a;
  color: #3a2e00;
}`
      }
    ],
    params: [],
    load: () => import('../../native/n-highlight.js')
  },
  {
    id: 'n-dropcap',
    kind: 'native',
    title: '原生文本装饰',
    desc: '首字下沉、列表上色、下划线留白都能纯 CSS',
    category: '文本与排版',
    tags: ['文本与排版'],
    native: '::first-letter · ::marker · text-underline-offset',
    support: 'Baseline · 所有现代浏览器',
    level: 'wide',
    hint: '看首段首字、列表圆点与下划线的三处细节',
    useCase: [
      '文章首段、详情页简介想让排版更像出版物，这三个伪元素与属性比引入排版库更轻。',
      '::marker 只能改颜色与字体相关属性；想做自定义序号图标要用计数器与 ::before。'
    ],
    prompt: '用 ::first-letter 做首字下沉（float + 大字号 + 主色），用 ::marker 给列表圆点上色，用 text-underline-offset 与 text-decoration-thickness 调下划线留白。',
    breakdown: [
      { at: '::first-letter', how: 'float: left 让首字脱离行盒，后续文字自动环绕；line-height 调到 0.85 左右避免首字上下顶开' },
      { at: '::marker', how: '能改颜色、字号与字重，不用再隐藏默认圆点改用伪元素' },
      { at: 'text-underline-offset', how: '让下划线与文字拉开距离，配 text-decoration-color 改变深浅更有呼吸感' },
      { at: 'text-decoration-skip-ink', how: '默认 auto 会让下划线在字母下缘断开，中文场景可保持默认' }
    ],
    snippets: [
      {
        label: 'CSS',
        code: `/* 首字下沉 */
.article p::first-letter {
  float: left;
  margin: 4px 8px 0 0;
  font-size: 2.9em;
  font-weight: 700;
  line-height: .86;
  color: #0b57d0;
}

/* 列表圆点上色 */
.article li::marker {
  color: #0b57d0;
}

/* 下划线留白 */
.article a {
  text-decoration: underline;
  text-decoration-color: rgba(11, 87, 208, .5);
  text-decoration-thickness: 2px;
  text-underline-offset: .26em;
}`
      },
      {
        label: 'HTML',
        code: `<p>动效设计师最容易被忽略的一件事，是先看浏览器已经替你把哪些细节做好了。</p>
<ul>
  <li>列表圆点由 ::marker 上色</li>
</ul>`
      }
    ],
    params: [],
    load: () => import('../../native/n-dropcap.js')
  },
  {
    id: 'n-drag',
    kind: 'native',
    title: 'HTML5 拖放',
    desc: '列表之间拖动卡片，浏览器自带拖拽影像',
    category: '原生交互',
    tags: ['原生交互'],
    native: 'draggable · dragstart / dragover / drop · DataTransfer',
    support: 'Baseline · 桌面浏览器广泛支持',
    level: 'wide',
    hint: '按住左侧卡片，拖到右侧「完成」再拖回来',
    useCase: [
      '看板、排序、上传区这类桌面端拖拽，用原生 DnD 不用引入拖拽库；移动端触屏不触发，需要另做 Pointer 方案。',
      '拖拽期间只有 dragstart 能写数据，drop 的目标区域必须在 dragover 里 preventDefault。'
    ],
    prompt: '用 HTML5 拖放实现卡片在列表间移动：卡片加 draggable="true"，dragstart 里把 id 写进 dataTransfer，列表 dragover 里 preventDefault 并加高亮，drop 时把节点 append 到目标列表并更新计数。',
    breakdown: [
      { at: 'dragover 必须 preventDefault', how: '默认不允许放置，只有取消默认行为才会触发 drop；顺便设置 dropEffect = "move" 改鼠标光标' },
      { at: 'DataTransfer', how: 'dragstart 时 setData 写入标识，drop 时用 getData 读取；Firefox 不写数据不会开始拖拽' },
      { at: '拖拽影像', how: '浏览器自动把被拖元素做半透明快照，也可以 setDragImage 自定义；原节点不会被移动，需要自己改 DOM' },
      { at: '触屏不支持', how: '移动端不会触发 drag 系列事件，需要 Pointer Events 实现或提供键盘移动方案' }
    ],
    snippets: [
      {
        label: 'HTML',
        code: `<div class="col" data-drop="todo">
  <div class="item" draggable="true" data-id="a">动效走查</div>
  <div class="item" draggable="true" data-id="b">文案校对</div>
</div>

<div class="col" data-drop="done"></div>`
      },
      {
        label: 'JS',
        code: `let dragId = null;
const list = document.querySelector('.board');

list.addEventListener('dragstart', (event) => {
  const item = event.target.closest('.item');
  if (!item) return;
  dragId = item.dataset.id;
  event.dataTransfer.effectAllowed = 'move';
  event.dataTransfer.setData('text/plain', dragId);
});

list.addEventListener('dragover', (event) => {
  const col = event.target.closest('[data-drop]');
  if (!col) return;
  event.preventDefault();             // 不取消默认行为就不会触发 drop
  event.dataTransfer.dropEffect = 'move';
});

list.addEventListener('drop', (event) => {
  const col = event.target.closest('[data-drop]');
  if (!col) return;
  event.preventDefault();
  const item = document.querySelector('.item[data-id="' + dragId + '"]');
  col.appendChild(item);
});`
      },
      {
        label: 'CSS',
        code: `.item {
  cursor: grab;
  user-select: none;
  transition: transform .2s ease, opacity .18s ease;
}

.item:active { cursor: grabbing; }
.item.is-dragging { opacity: .4; }

[data-drop].is-over {
  border-color: #0b57d0;
  background: #e9f1ff;
}`
      }
    ],
    params: [],
    load: () => import('../../native/n-drag.js')
  },
  {
    id: 'n-editable',
    kind: 'native',
    title: '原生可编辑区域',
    desc: 'contenteditable + plaintext-only，粘贴自动去格式',
    category: '原生交互',
    tags: ['原生交互'],
    native: 'contenteditable="plaintext-only" · :empty · caret-color',
    support: 'Baseline · 主流浏览器支持（plaintext-only 较新）',
    level: 'wide',
    hint: '直接在便签里打字或粘贴一段带格式的文字试试',
    useCase: [
      '便签、评论草稿、轻量笔记这类不需要工具栏的富文本，可编辑区域比受控 textarea 更自然。',
      'plaintext-only 只接受纯文本；不支持时退回 contenteditable="true" 并在 paste 时截取 text/plain。'
    ],
    prompt: '用 contenteditable="plaintext-only" 做一个可编辑便签：用 :empty::before 显示占位文字，input 事件统计字数并自动保存，删除到空时手动清掉残留的 <br>。',
    breakdown: [
      { at: 'plaintext-only', how: '只允许纯文本输入，粘贴自动去格式，同时保留浏览器原生的撤销栈与光标行为' },
      { at: ':empty::before', how: '内容为空时用 ::before 显示 data-placeholder；删空后浏览器常留一个 <br> 导致不匹配，需手动清掉 innerHTML' },
      { at: 'caret-color', how: '把光标颜色设成主色，与主题呼应，比默认黑色更精致' },
      { at: '降级处理', how: '把 probe.contentEditable 设为 plaintext-only，读回是否等于该字符串；否则用 true 并在 paste 事件里插入纯文本' }
    ],
    snippets: [
      {
        label: 'HTML',
        code: `<div class="note" contenteditable="plaintext-only"
     role="textbox" aria-multiline="true" aria-label="便签"
     data-placeholder="写点什么…"></div>`
      },
      {
        label: 'CSS',
        code: `.note {
  min-height: 44px;
  outline: none;
  line-height: 1.7;
  white-space: pre-wrap;
  caret-color: #0b57d0;          /* 光标跟随主题色 */
}

/* 空状态占位文字 */
.note:empty::before {
  content: attr(data-placeholder);
  color: #9aa3b5;
  pointer-events: none;
}

.note::selection {
  background: rgba(11, 87, 208, .2);
}`
      },
      {
        label: 'JS',
        code: `const note = document.querySelector('.note');

// 检测 plaintext-only 支持
const probe = document.createElement('div');
probe.contentEditable = 'plaintext-only';
const plaintext = probe.contentEditable === 'plaintext-only';

note.addEventListener('input', () => {
  const text = note.textContent || '';
  // 删空后常残留 <br>，清掉才能命中 :empty
  if (!text && note.innerHTML !== '') note.innerHTML = '';
  count.textContent = text.length + ' 字';
});`
      }
    ],
    params: [],
    load: () => import('../../native/n-editable.js')
  },
  {
    id: 'n-share',
    kind: 'native',
    title: '系统分享面板',
    desc: 'navigator.share() 调起操作系统分享',
    category: '原生交互',
    tags: ['原生交互'],
    native: 'navigator.share() · navigator.canShare()',
    support: '移动端广泛支持；桌面 Chrome / Edge 在 Windows 可用',
    level: 'modern',
    hint: '点「调起系统分享」，看当前环境是否支持 share()',
    useCase: [
      '分享链接、邀请、成绩单等场景，让用户直接发给通讯录里的 App，比自绘分享图标更顺手。',
      '必须运行在 HTTPS 且由用户手势触发；桌面 Linux 与部分浏览器没有实现，要准备复制链接降级。'
    ],
    prompt: '用 navigator.share() 调起系统分享面板，点击时传入 title、text 与 url，捕获 AbortError 表示用户取消；先用 typeof navigator.share === "function" 判断，不存在时显示复制链接的降级提示。',
    breakdown: [
      { at: '用户手势触发', how: 'share() 必须在 click 等手势的回调里调用，异步之后再调会抛 NotAllowedError' },
      { at: 'AbortError', how: '用户关掉分享面板会 reject 一个名为 AbortError 的错误，不要当成失败提示' },
      { at: 'canShare()', how: '需要分享文件时先用 navigator.canShare({ files }) 判断类型是否被支持' },
      { at: '降级', how: '桌面 Linux 与部分浏览器没有实现，准备复制链接按钮与说明文案' }
    ],
    snippets: [
      {
        label: 'JS',
        code: `const btn = document.querySelector('#share');

btn.addEventListener('click', async () => {
  if (typeof navigator.share !== 'function') {
    // 降级：复制链接
    await navigator.clipboard.writeText(location.href);
    return;
  }
  try {
    await navigator.share({
      title: 'PROMPT LAB',
      text: '42 个可复现的 UI 动效',
      url: location.href
    });
  } catch (error) {
    if (error.name !== 'AbortError') console.warn('分享失败', error);
  }
});`
      },
      {
        label: 'HTML',
        code: `<button type="button" id="share">调起系统分享</button>
<span id="share-state" role="status"></span>`
      }
    ],
    params: [],
    load: () => import('../../native/n-share.js')
  },
  {
    id: 'n-fullscreen',
    kind: 'native',
    title: '原生全屏',
    desc: 'requestFullscreen() 让一个元素铺满屏幕',
    category: '原生交互',
    tags: ['原生交互'],
    native: 'Element.requestFullscreen() · :fullscreen · fullscreenchange',
    support: 'Baseline · 所有现代浏览器',
    level: 'wide',
    hint: '点「进入全屏」后按 Esc 退出（会真的全屏整个预览区）',
    useCase: [
      '图片 / 视频查看器、演示稿、数据大屏进入专注模式时使用，Esc 退出由浏览器负责。',
      '必须在用户手势里调用；全屏的是被调用的那个元素，想让整个播放器进去记得选对外层。'
    ],
    prompt: '用 Element.requestFullscreen() 让预览容器进入全屏，用 :fullscreen 伪类改写全屏态布局，监听 fullscreenchange 同步按钮文案，并在组件卸载时退出全屏。',
    breakdown: [
      { at: 'requestFullscreen()', how: '返回 Promise，必须在用户手势中调用，否则被拒绝并抛出 NotAllowedError' },
      { at: ':fullscreen', how: '全屏元素匹配该伪类，可以把圆角归零、切换内边距与排版，退出时自动恢复' },
      { at: 'fullscreenchange', how: '按 Esc 或切换标签页都会触发，读取 document.fullscreenElement 判断当前全屏的是谁' },
      { at: '卸载时清理', how: '组件销毁时如果仍处于全屏要调用 exitFullscreen()，避免整页停留在全屏态' }
    ],
    snippets: [
      {
        label: 'HTML',
        code: `<div class="viewer" id="viewer">
  <h3>原生全屏放映</h3>
  <p>按 Esc 或再次点击退出</p>
</div>
<button type="button" id="fs-btn">进入全屏</button>`
      },
      {
        label: 'JS',
        code: `const viewer = document.getElementById('viewer');
const btn = document.getElementById('fs-btn');

btn.addEventListener('click', async () => {
  if (document.fullscreenElement === viewer) {
    await document.exitFullscreen();
  } else {
    await viewer.requestFullscreen().catch((error) => {
      console.warn('全屏被拒绝', error.name);
    });
  }
});

document.addEventListener('fullscreenchange', () => {
  const on = document.fullscreenElement === viewer;
  btn.textContent = on ? '退出全屏' : '进入全屏';
});`
      },
      {
        label: 'CSS',
        code: `.viewer {
  border-radius: 16px;
  background: linear-gradient(150deg, #0c1a36, #0b57d0);
  color: #eef3ff;
}

/* 全屏时铺满并改布局 */
.viewer:fullscreen {
  border-radius: 0;
  display: grid;
  place-items: center;
  padding: 6vh 8vw;
  text-align: center;
}`
      }
    ],
    params: [],
    load: () => import('../../native/n-fullscreen.js')
  },
  {
    id: 'n-focus-ring',
    kind: 'native',
    title: '键盘焦点环',
    desc: '键盘 Tab 才亮的描边，鼠标点击不残留',
    category: '原生交互',
    tags: ['原生交互'],
    native: ':focus-visible · outline / outline-offset',
    support: 'Baseline · 所有现代浏览器',
    level: 'wide',
    hint: '演示会在「键盘 Tab」与「鼠标点击」之间自动切换：只有前者出现焦点环',
    useCase: [
      '按钮、链接、输入框、自定义控件都应保留键盘焦点环——这是键盘用户判断「我现在在哪」的唯一线索，别只写 outline: none。',
      '用 :focus-visible 而不是 :focus：鼠标点击不出环，键盘 Tab 或输入时才出；自定义外观直接改 outline 与 outline-offset，不要用 box-shadow 模拟。'
    ],
    prompt: '给一排按钮做焦点环：用 outline 画一圈 2–4px 的主色描边，偏移 3px，不要用 box-shadow 代替——现代浏览器里 outline 会跟着圆角走、不占布局，也不会顶开按钮。关键规则只有一条：焦点环只在键盘操作时出现，用 :focus-visible，鼠标点击后的 :focus 不出环，键盘 Tab 才出。鼠标按下时按钮给一点 92% 的缩放作为点击反馈，但不显示焦点环；换了输入方式后焦点环跟着消失，不残留。演示里让它在「键盘 Tab」和「鼠标点击」两种模式间自动轮换，方便对比。降低动效偏好时不做轮换，直接停在第一个按钮的键盘焦点上。',
    breakdown: [
      { at: '只在键盘聚焦时出现', how: ':focus-visible 由浏览器根据输入方式判定；演示为了让对比在无人操作时也成立，额外维护一个 .is-kb 类驱动同一套 outline' },
      { at: '焦点环用 outline 不用 box-shadow', how: 'outline 不参与布局、不会让按钮位移，outline-offset 留出呼吸缝；outline 也跟随 border-radius 走圆角' },
      { at: '鼠标点击不残留', how: 'pointerdown 时把容器切到鼠标态、只加缩放反馈；真正移除态的是下一次键盘事件或 blur' },
      { at: '老浏览器兜底', how: '不支持 :focus-visible 时可监听 keydown / pointerdown 记录输入方式，把类名加到根节点，用 .is-kb :focus 命中同一套描边' }
    ],
    snippets: [
      {
        label: 'HTML',
        code: `<button type="button" class="btn">保存</button>
<button type="button" class="btn">预览</button>
<a class="btn" href="#docs">查看文档</a>`
      },
      {
        label: 'JS',
        code: `// 一般不需要 JS：:focus-visible 由浏览器按输入方式自动判定。
// 只有需要兼容不支持 :focus-visible 的旧浏览器时，才手动记录输入方式：
let keyboard = false;
window.addEventListener('keydown', (event) => {
  if (event.key === 'Tab') keyboard = true;
});
window.addEventListener('pointerdown', () => { keyboard = false; });
document.addEventListener('focusin', (event) => {
  event.target.classList.toggle('is-kb', keyboard);
});`
      },
      {
        label: 'CSS',
        code: `.btn {
  border-radius: 12px;
}

/* 键盘聚焦才出环：鼠标点击不会命中这条 */
.btn:focus-visible {
  outline: 3px solid #1f5fd6;   /* 不占布局、跟随圆角 */
  outline-offset: 3px;          /* 留出呼吸缝 */
}

/* 旧浏览器兜底：脚本记录的输入方式命中同一套样式 */
.btn.is-kb:focus {
  outline: 3px solid #1f5fd6;
  outline-offset: 3px;
}`
      }
    ],
    params: [
      { key: 'ring', label: '描边粗细', min: 1, max: 6, step: 0.5, value: 3, unit: 'px' },
      { key: 'offset', label: '偏移距离', min: 0, max: 8, step: 1, value: 3, unit: 'px' }
    ],
    load: () => import('../../native/n-focus-ring.js')
  },
  {
    id: 'n-hover-capability',
    kind: 'native',
    title: '悬停能力检测',
    desc: '用 @media (hover: hover) 把悬停关进真有指针的设备',
    category: '原生交互',
    tags: ['原生交互'],
    native: '@media (hover: hover) and (pointer: fine)',
    support: 'Baseline · 所有现代浏览器',
    level: 'wide',
    hint: '点右上角切换「桌面 / 触屏」，看同一张卡片在两种设备上的差别',
    useCase: [
      '只在真指针设备上给卡片加悬停上浮、悬停才出现的操作按钮；触屏上 :hover 会在点按后粘住不散，必须换成点按展开。',
      '也能当特性开关用：触屏上放大点击区、收起重依赖悬停的快捷预览，避免做出「只有鼠标能用」的交互。'
    ],
    prompt: '做一个只在有指针的设备上才生效的悬停卡片：卡片悬停时上浮 6px、描边变蓝、左下角浮出「快速预览」按钮。所有 :hover 规则都包在 @media (hover: hover) and (pointer: fine) 里——触屏没有真正的悬停，:hover 要么不触发、要么在点按后粘住不散，所以触屏分支改成点按展开、1.4 秒后自动收回。演示顶部放一个「桌面 / 触屏」切换，触屏模式用容器上的 .is-touch 类模拟 hover: none 时该走的那条分支，底部实时显示命中的媒体特性。降低动效偏好时关闭自动切换与上浮，只保留描边变化。',
    breakdown: [
      { at: 'hover 规则为什么要包起来', how: '触屏上 :hover 会在点按后保留，按钮一直亮着像卡住了；用 @media (hover: hover) and (pointer: fine) 把整段规则关进有指针的设备' },
      { at: '触屏分支怎么处理', how: '同一张卡在 .is-touch 下换成「点按 → 展开 → 1.4s 收回」的状态类，不再靠 :hover' },
      { at: '怎么在桌面演示触屏', how: '媒体查询没法在页面里改，所以用容器类 .is-touch 复刻触屏分支，同时用 :not(.is-touch) 把真实 hover 规则排除掉' },
      { at: '用 JS 判断时保持一致', how: 'matchMedia("(hover: hover) and (pointer: fine)") 与 CSS 媒体查询同源，脚本里做分支时别再用触屏 UA 或 window.orientation 猜' }
    ],
    snippets: [
      {
        label: 'HTML',
        code: `<article class="card">
  <h3>极简日程</h3>
  <p>把一周的会，收进一张时间表。</p>
  <button class="card__preview" type="button">快速预览</button>
</article>`
      },
      {
        label: 'JS',
        code: `// 触屏分支不靠 :hover：点按一下展开，1.4 秒后自动收回
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
if (!fine) {
  document.querySelectorAll('.card').forEach((card) => {
    let timer = 0;
    card.addEventListener('click', () => {
      card.classList.add('is-open');
      clearTimeout(timer);
      timer = setTimeout(() => card.classList.remove('is-open'), 1400);
    });
  });
}`
      },
      {
        label: 'CSS',
        code: `.card__preview { opacity: 1; }   /* 默认（触屏）：按钮直接可见 */

/* 只有真指针设备才启用悬停效果 */
@media (hover: hover) and (pointer: fine) {
  .card {
    transition: transform .22s ease, border-color .22s ease;
  }
  .card:hover {
    transform: translateY(-6px);
    border-color: #1f5fd6;
  }
  .card__preview {
    opacity: 0;
    transition: opacity .2s ease;
  }
  .card:hover .card__preview,
  .card:focus-within .card__preview {
    opacity: 1;
  }
}

/* 触屏：点按展开，不依赖 hover */
.card.is-open {
  border-color: #1f5fd6;
}`
      }
    ],
    params: [
      { key: 'lift', label: '上浮距离', min: 0, max: 16, step: 1, value: 6, unit: 'px' }
    ],
    load: () => import('../../native/n-hover-capability.js')
  },
  {
    id: 'n-has-linked',
    kind: 'native',
    title: ':has() 联动',
    desc: ':has() 让勾选驱动父级、兄弟和内嵌样式',
    category: '原生交互',
    tags: ['原生交互'],
    native: ':has() · :is() · :not()',
    support: '较新 · Chrome 105+ / Safari 15.4+ / Firefox 121+',
    level: 'modern',
    hint: '勾选任意一个渠道卡片：顶部徽章、未选中的兄弟卡片、底部亮条会一起响应，全程没有切换样式的 JS 类名',
    useCase: [
      '表单勾选驱动父级与兄弟节点样式：组里有人选中时展开汇总、其余选项自动变淡、按第几项被选中点亮对应进度条，不用为每个状态写 JS 类名。',
      '常见用法还有：卡片内含焦点输入框时给整张卡加描边（.field:has(:focus-visible)）、列表项含未读标记时改父级外观、校验失败时高亮整个字段组（.field:has(:user-invalid)）。'
    ],
    prompt: '做一个完全由 :has() 选择器驱动的联动界面：一张通知渠道卡片，里面横排三个可勾选的选项（站内通知、邮件摘要、即时消息），每个选项由隐藏的 checkbox 加 label 组成。只靠 CSS 完成下面四件事：第一，选项自己被选中时边框变蓝、图标底色变蓝并轻微上浮；第二，只要组里任意一项被选中，父级通过 :has(input:checked) 把底部原本折叠的汇总条展开（grid-template-rows 0fr 到 1fr）并把右上角徽章从灰色切换成蓝色文案「已启用」；第三，未被选中的兄弟选项用 :not(:has(input:checked)) 自动变淡并缩小，让选中项更突出；第四，汇总条里的三段亮条分别通过父级 :has() 找到第 n 个选项是否选中来点亮，不需要 JS 数数。JS 只负责把已选数量写进徽章的小字和 aria 标签，不参与任何视觉状态切换。降低动效偏好时去掉过渡。',
    breakdown: [
      { at: '父级根据子级状态变形', how: '.fn-has:has(input:checked) 选中整个组件，再让下面的汇总条与徽章改变 grid-template-rows、颜色和文案' },
      { at: '兄弟互相影响', how: '.fn-has:has(input:checked) .opt:not(:has(input:checked)) 命中「组里有人选中、但自己没选中」的选项，降低透明度并缩小' },
      { at: '三段亮条逐个点亮', how: '用 :has(.opt:nth-child(n) input:checked) 分别点亮第 n 段，序号和选项顺序一一对应，不用写 JS 计数' },
      { at: '文案切换不换节点', how: '徽章用 ::before 的 content 在「未选」与「已启用」间切换，JS 只往旁边的小 b 里写数量' },
      { at: '为什么 hidden checkbox 仍可访问', how: 'input 只做视觉隐藏（absolute + 1px + opacity 0），仍可被 Tab 聚焦、被空格切换；再用 :has(input:focus-visible) 把焦点环画到整张卡片上' }
    ],
    snippets: [
      {
        label: 'HTML',
        code: `<div class="notify">
  <span class="notify__badge"></span>
  <label class="opt"><input type="checkbox"><span>站内通知</span></label>
  <label class="opt"><input type="checkbox"><span>邮件摘要</span></label>
  <label class="opt"><input type="checkbox"><span>即时消息</span></label>
  <div class="notify__sum">已选 <b>0</b> 项</div>
</div>`
      },
      {
        label: 'JS',
        code: `// JS 只负责写数量和 aria，不参与任何视觉状态切换
const box = document.querySelector('.notify');
const count = box.querySelector('.notify__sum b');
box.addEventListener('change', () => {
  count.textContent = box.querySelectorAll('input:checked').length;
});`
      },
      {
        label: 'CSS',
        code: `/* 组里任意一项选中：徽章变蓝、汇总条展开 */
.notify:has(input:checked) .notify__badge { background: #1f5fd6; }
.notify:has(input:checked) .notify__sum { grid-template-rows: 1fr; }

/* 组里有人选中、但自己没选中：其余选项自动变淡 */
.notify:has(input:checked) .opt:not(:has(input:checked)) {
  opacity: .45;
  transform: scale(.96);
}

/* 第 1 / 2 / 3 项被选中时分别点亮对应亮条 */
.notify:has(.opt:nth-of-type(1) input:checked) .seg:nth-child(1),
.notify:has(.opt:nth-of-type(2) input:checked) .seg:nth-child(2),
.notify:has(.opt:nth-of-type(3) input:checked) .seg:nth-child(3) {
  background: #1f5fd6;
}

/* 键盘焦点画到整张卡片上 */
.opt:has(input:focus-visible) {
  outline: 2px solid #1f5fd6;
  outline-offset: 2px;
}`
      }
    ],
    params: [
      { key: 'dim', label: '未选中淡化', min: 15, max: 85, step: 1, value: 45, unit: '%' }
    ],
    load: () => import('../../native/n-has-linked.js')
  },
  {
    id: 'n-progress',
    kind: 'native',
    title: '原生进度与计量',
    desc: '<progress> 表示完成度，<meter> 表示带区间的量',
    category: '系统与滚动',
    tags: ['系统与滚动'],
    native: '<progress> · <meter> · ::-webkit-progress-* / ::-webkit-meter-*',
    support: 'Baseline · 所有现代浏览器',
    level: 'wide',
    hint: '两条指示条会自动推进，看 meter 按 low / high 变色',
    useCase: [
      '上传进度、任务完成度用 progress；存储占用、评分、电量这类有高低区间的量用 meter。',
      '两者自带读屏语义，不用补 aria-valuenow；定制外观时要同时写 -webkit 与 -moz 伪元素。'
    ],
    prompt: '用原生 <progress> 表示上传完成度、<meter low high optimum> 表示带区间的量值，再用 ::-webkit-progress-bar / ::-webkit-progress-value 与 ::-webkit-meter-* 伪元素统一成主题配色。',
    breakdown: [
      { at: 'progress 的 value / max', how: '不写 value 就是不确定进度条；写 max="1" 与 0 到 1 之间的 value 最省心' },
      { at: 'meter 的 low / high / optimum', how: '浏览器按值所处区间自动判定最优、次优或偏差，读屏会播报，不用手写颜色逻辑' },
      { at: '::-webkit-meter-suboptimum-value', how: 'Chromium 用三套伪元素区分 meter 区间，Firefox 只有 ::-moz-meter-bar，需要分别上色' },
      { at: '语义角色', how: 'progress 自带 progressbar 角色，meter 自带 meter 角色，不必再手写 aria 属性' }
    ],
    snippets: [
      {
        label: 'HTML',
        code: `<label>上传进度
  <progress max="1" value="0.64"></progress>
</label>

<label>存储占用
  <meter min="0" max="1" low="0.4" high="0.8" optimum="0.2" value="0.72"></meter>
</label>`
      },
      {
        label: 'CSS',
        code: `progress,
meter {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 10px;
  border: 0;
  border-radius: 999px;
  overflow: hidden;
  background: #e2e8f3;
}

progress::-webkit-progress-bar { background: #e2e8f3; }
progress::-webkit-progress-value {
  border-radius: 999px;
  background: linear-gradient(90deg, #0b57d0, #7aa7ff);
}

meter::-webkit-meter-bar { background: #e2e8f3; border: 0; }
meter::-webkit-meter-suboptimum-value {
  border-radius: 999px;
  background: linear-gradient(90deg, #d98a00, #ffc866);
}
meter::-webkit-meter-optimum-value { background: #2e9e6b; }
meter::-webkit-meter-even-less-good-value { background: #b3261e; }`
      },
      {
        label: 'JS',
        code: `// 进度更新：直接改 value，动画交给 CSS 或用户自己看
const progress = document.querySelector('progress');
let value = 0.04;

setInterval(() => {
  value = value > 1 ? 0.04 : value + 0.01;
  progress.value = value;
}, 120);`
      }
    ],
    params: [],
    load: () => import('../../native/n-progress.js')
  },
  {
    id: 'n-theme',
    kind: 'native',
    title: '原生深浅色',
    desc: 'color-scheme + light-dark()，原生控件一起换肤',
    category: '系统与滚动',
    tags: ['系统与滚动'],
    native: 'color-scheme · light-dark()',
    support: 'light-dark() 较新 · Chrome 123+ / Safari 17.5+ / Firefox 120+',
    level: 'modern',
    hint: '点右上角「切换深色」，看复选框与滑块也跟着变',
    useCase: [
      '希望整页和原生控件随系统深浅色切换时，设置 color-scheme 就能同步滚动条、复选框、日期面板。',
      'light-dark() 只适合简单颜色；复杂主题仍建议用 CSS 变量，两者可以共存（@supports 内切换）。'
    ],
    prompt: '用 color-scheme: light dark 让原生控件跟随系统主题，颜色直接写 light-dark(浅色, 深色) 自动切换；需要手动切换时只改容器的 color-scheme，不支持的浏览器用 @supports 退回 data 属性变量。',
    breakdown: [
      { at: 'color-scheme: light dark', how: '告诉浏览器该元素同时支持两种配色，滚动条、表单控件与系统面板会自动跟随系统设置' },
      { at: 'light-dark(a, b)', how: '按当前元素的 color-scheme 取值，浏览器支持时变量里可以直接写，不必准备两套类名' },
      { at: '@supports 兜底', how: '检测 color: light-dark(#fff, #000)，不支持时用 data-scheme 属性切换 CSS 变量' },
      { at: '原生控件换肤', how: '声明 color-scheme: dark 后，滚动条、复选框、滑块与取色器都会自动变成深色样式' }
    ],
    snippets: [
      {
        label: 'CSS',
        code: `/* 告诉浏览器：这个元素支持浅色与深色 */
:root {
  color-scheme: light dark;
}

.card {
  background: light-dark(#ffffff, #101a30);
  color: light-dark(#191c22, #eef3ff);
  border: 1px solid light-dark(#c2c7d3, #2a3a5c);
}

/* 手动指定的主题覆盖系统设置 */
[data-scheme="dark"] { color-scheme: dark; }
[data-scheme="light"] { color-scheme: light; }

/* 不支持 light-dark() 时的兜底 */
@supports not (color: light-dark(#fff, #000)) {
  .card {
    --bg: #ffffff;
    --fg: #191c22;
    background: var(--bg);
    color: var(--fg);
  }
  [data-scheme="dark"] .card { --bg: #101a30; --fg: #eef3ff; }
}`
      },
      {
        label: 'JS',
        code: `// 切换主题只需要改容器的 color-scheme
const root = document.documentElement;
root.style.colorScheme = root.style.colorScheme === 'dark' ? 'light' : 'dark';

// 或跟随系统
const dark = matchMedia('(prefers-color-scheme: dark)');
dark.addEventListener('change', (event) => {
  console.log('系统切换为', event.matches ? 'dark' : 'light');
});`
      }
    ],
    params: [],
    load: () => import('../../native/n-theme.js')
  },
  {
    id: 'n-overscroll',
    kind: 'native',
    title: '滚动链隔离',
    desc: '内层滚到底不把滚动传给外层页面',
    category: '系统与滚动',
    tags: ['系统与滚动'],
    native: 'overscroll-behavior: contain / none',
    support: 'Baseline · 所有现代浏览器',
    level: 'wide',
    hint: '在列表里滚到底继续滚，再切到 auto 对比外层页面是否被带走',
    useCase: [
      '弹层、抽屉、侧边栏里的可滚动区域，滚到底时最烦的就是把背后的页面一起带走，一行 contain 解决。',
      'contain 阻断滚动链传播但不屏蔽滚动条；移动端下拉刷新可用 none 彻底关闭。'
    ],
    prompt: '给弹层内的滚动容器加 overscroll-behavior: contain，滚到尽头后不再把滚动传给外层页面；移动端想连下拉刷新也禁用就用 none。',
    breakdown: [
      { at: 'overscroll-behavior: contain', how: '内层滚到边界后拦截继续传播的滚动，外层页面纹丝不动' },
      { at: 'auto / contain / none', how: 'auto 默认会把滚动链传下去；contain 只阻断滚动链；none 同时禁用溢出滚动与下拉刷新' },
      { at: '不解决滚动穿透', how: '它只拦滚动链，不拦点击穿透；弹层遮罩仍需覆盖全屏并阻止触摸事件' },
      { at: '配合 overscroll-behavior-x', how: '横向轮播、图片滑动可以用 overscroll-behavior-x: contain 单独隔离横向滚动' }
    ],
    snippets: [
      {
        label: 'CSS',
        code: `.sheet-body {
  overflow-y: auto;
  overscroll-behavior: contain;    /* 滚到底不再带动背后的页面 */
  -webkit-overflow-scrolling: touch;
}

/* 连移动端下拉刷新一起禁用 */
.drawer {
  overscroll-behavior: none;
}

/* 只隔离横向滑动 */
.carousel {
  overflow-x: auto;
  overscroll-behavior-x: contain;
}`
      },
      {
        label: 'JS',
        code: `// 动态切换以便对比效果
const box = document.querySelector('.list');
box.style.overscrollBehavior = 'contain';   // 或 'auto' / 'none'

// 注意：想要完全锁住背景页面滚动，还得给 body 加 overflow: hidden
// 并配合滚动条占位（scrollbar-gutter: stable）避免页面跳动`
      }
    ],
    params: [],
    load: () => import('../../native/n-overscroll.js')
  },
  {
    id: 'n-smooth',
    kind: 'native',
    title: '平滑锚点滚动',
    desc: 'scroll-behavior 加 scroll-margin，跳转顺滑还留白',
    category: '系统与滚动',
    tags: ['系统与滚动'],
    native: 'scroll-behavior: smooth · scroll-margin-top · scrollIntoView()',
    support: 'Baseline · 所有现代浏览器',
    level: 'wide',
    hint: '点上方目录切换章节，看滚动过程与标题停靠位置',
    useCase: [
      '页面目录、文档侧栏锚点跳转，用 CSS 就能有平滑滚动，用 scroll-margin-top 让标题不被吸顶导航遮住。',
      'scroll-margin-top 只对 scrollIntoView、锚点跳转与滚动吸附生效，手写 scrollTo 需要自己减偏移。'
    ],
    prompt: '给滚动容器加 scroll-behavior: smooth，给每个章节加 scroll-margin-top 等于吸顶导航高度，目录点击时调用 section.scrollIntoView({ block: "start" }) 即可平滑滚动并避开遮挡。',
    breakdown: [
      { at: 'scroll-behavior: smooth', how: 'scrollIntoView 与锚点跳转会自动播放滚动动画，不需要在 JS 里写 scrollTo 动画' },
      { at: 'scroll-margin-top', how: '给滚动目标留出吸顶导航的占位，只在 scrollIntoView、锚点跳转与 snap 时生效' },
      { at: '偏好降级', how: 'prefers-reduced-motion 下把 scroll-behavior 改回 auto，跳转立刻到位更不容易眩晕' },
      { at: 'scroll-padding-top', how: '想在滚动容器上统一留白，可以用 scroll-padding-top 代替逐个子项设置 scroll-margin' }
    ],
    snippets: [
      {
        label: 'CSS',
        code: `.doc {
  overflow-y: auto;
  scroll-behavior: smooth;         /* 跳转自带缓动 */
}

.doc-nav {
  position: sticky;
  top: 0;
  height: 38px;
}

.doc section {
  scroll-margin-top: 44px;         /* 吸顶导航高度 + 间距 */
}

@media (prefers-reduced-motion: reduce) {
  .doc { scroll-behavior: auto; }
}`
      },
      {
        label: 'HTML',
        code: `<div class="doc">
  <nav class="doc-nav">
    <a href="#s1">概览</a>
    <a href="#s2">亮点</a>
  </nav>
  <section id="s1">...</section>
  <section id="s2">...</section>
</div>`
      },
      {
        label: 'JS',
        code: `// 用 JS 触发时同样吃 CSS 的 smooth 与 scroll-margin-top
document.querySelectorAll('.doc-nav a').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({ block: 'start' });
  });
});`
      }
    ],
    params: [],
    load: () => import('../../native/n-smooth.js')
  },
  {
    id: 'n-scrollbar-gutter',
    kind: 'native',
    title: '滚动条防抖',
    desc: '锁弹层滚动时，别让页面因为少了滚动条跳一下',
    category: '系统与滚动',
    tags: ['系统与滚动'],
    native: 'scrollbar-gutter: stable · overflow: hidden 锁滚动',
    support: 'Baseline · Chrome 94+ / Firefox 97+ / Safari 18.2+',
    level: 'modern',
    hint: '点「锁定滚动」看左右两栏对比：左边内容标题偏离虚线参考位，右边 gutter: stable 保持零偏移',
    useCase: [
      '打开弹层 / 抽屉锁页面滚动时，给根元素加 scrollbar-gutter: stable：滚动条消失但槽位还在，居中标题与右对齐按钮不会左右跳一下。',
      'macOS 与移动端是覆盖式滚动条、本来就不占布局，这个属性不会带来变化，也无需处理；要兼容老浏览器时可在锁滚动前量出滚动条宽度补 padding-right。'
    ],
    prompt: '做一个演示滚动条占位抖动的对比组件：左右并排两张迷你页面，每张都有标题、几行文字、右下角百分比徽标、一条模拟的滚动条和一条贯穿页面的蓝色虚线参考线（画在「有滚动条时」内容区的正中心）。顶部有一个「锁定滚动」按钮，点击后两边同时模拟打开弹层、锁定页面滚动：左边是未处理的写法，直接把滚动条占位 --sb 设为 0，滚动条宽度过渡到 0，页面内容宽度变大，居中的标题和右对齐的徽标因此偏移约半个到一个滚动条宽，底部滑出深色弹层提示；右边是正确写法，保留滚动条宽度的占位，只把滑块调淡并去掉交互，内容宽度不变，标题始终压在虚线上。两栏标题栏实时显示实测偏移像素（左边约 6px，右边 0px）。演示自动循环锁定与解锁，用户点过按钮暂停几秒。降低动效偏好时不做过渡，直接切换状态。',
    breakdown: [
      { at: '抖动是怎么来的', how: '页面原本有滚动条时内容区宽度 = 容器宽 - 滚动条宽；锁滚动后滚动条消失，宽度变大，居中或右对齐的元素就会平移' },
      { at: '左边怎么模拟未处理', how: '把 --sb 设为 0，页面宽度写成 calc(100% - var(--sb))，宽度过渡到 100%，模拟滚动条抽走后内容被拉宽' },
      { at: '右边怎么保留占位', how: '滚动条轨道宽度始终保持 var(--gutter)，只降低滑块透明度；效果等价于真实项目里的 overflow-y: scroll 或 scrollbar-gutter: stable' },
      { at: '偏移量真实测量', how: '切换后用 getBoundingClientRect 取标题中心与参考线位置相减，四舍五入写进角标，而不是写死一个数字' },
      { at: '真实页面里的做法', how: '给 html 设 scrollbar-gutter: stable 能一劳永逸；也可以用 JS 在锁滚动前量出 scrollbarWidth 写成 padding-right 补偿，同时注意 iOS 上不要补偿' }
    ],
    snippets: [
      {
        label: 'HTML',
        code: `<button type="button" id="open-drawer">打开筛选抽屉</button>

<div class="drawer" role="dialog" aria-modal="true">筛选内容…</div>`
      },
      {
        label: 'JS',
        code: `const root = document.documentElement;

// 支持 scrollbar-gutter 时只加类；老浏览器再用 padding 补偿滚动条宽度
function lockScroll() {
  if (CSS.supports('scrollbar-gutter', 'stable')) {
    root.classList.add('is-locked');
    return;
  }
  const sbw = innerWidth - root.clientWidth;   // 当前滚动条宽度，覆盖式滚动条时为 0
  root.style.setProperty('--sbw', sbw + 'px');
  root.classList.add('is-locked-fallback');
}`
      },
      {
        label: 'CSS',
        code: `/* 一劳永逸：始终给滚动条留槽位，内容宽度不再随滚动条出现 / 消失而变 */
html {
  scrollbar-gutter: stable;
}

/* 锁滚动：滚动条消失，槽位仍在，页面不跳 */
html.is-locked {
  overflow: hidden;
}

/* 老浏览器兜底：用脚本量出的宽度补回右侧 */
html.is-locked-fallback {
  overflow: hidden;
  padding-right: var(--sbw, 0px);
}`
      }
    ],
    params: [
      { key: 'sb', label: '滚动条宽度', min: 8, max: 20, step: 1, value: 12, unit: 'px' }
    ],
    load: () => import('../../native/n-scrollbar-gutter.js')
  },
  {
    id: 'n-skin',
    kind: 'native',
    title: '原生细节',
    desc: '选中色、滚动条、accent-color：不画新东西也能高级',
    category: '系统与滚动',
    tags: ['系统与滚动'],
    native: '::selection · ::-webkit-scrollbar · scrollbar-color · accent-color',
    support: 'Baseline · 主流浏览器支持（滚动条换皮 Firefox 走 scrollbar-color）',
    level: 'wide',
    hint: '文字会自己换段选中；右侧列表在自动滚动，滚动条与底部控件都是调过色的',
    useCase: [
      '不想引入图标库和自定义组件时，先把原生控件颜色调对：选中文字、滚动条、勾选框、滑块只写几行 CSS 就能统一到品牌色。',
      '用户经常截图分享被选中的文字，::selection 是免费的品牌露出；滚动条换皮请同时写 scrollbar-width / scrollbar-color 兼容 Firefox，并保留可滚动语义。'
    ],
    prompt: '做一个不画新图标、只把浏览器原生控件调好的细节演示：左侧一段说明文字，::selection 的背景改成浅蓝、文字深蓝，并且每 2.4 秒自动换一段被选中的文字（真实调用 Selection API）；右侧一个可滚动的小列表，隐藏默认滚动条、用 ::-webkit-scrollbar 重画成 9px 宽、圆角、浅蓝的细条，同时写 scrollbar-width: thin 与 scrollbar-color 兼容 Firefox；底部一个复选框和一个滑杆，只用 accent-color 直接染成主色，不重写任何外观。降低动效偏好时停留在静态选区，不自动滚动。',
    breakdown: [
      { at: '选中文字的配色', how: '::selection 只能改 color 与 background；演示用 Range + Selection API 真正选中一段文字，看到的就是这条样式' },
      { at: '滚动条换皮', how: 'Chrome 走 ::-webkit-scrollbar 伪元素：轨道透明、滑块 3px 透明边框加 background-clip: content-box 做成细条；Firefox 走 scrollbar-width / scrollbar-color，两条路一起写' },
      { at: '原生控件染色', how: '复选框与滑杆只要一句 accent-color，系统会用这个颜色画选中态、滑块与焦点，不必自己画' },
      { at: '不抢用户的选区', how: '自动选中前先看当前选区在不在容器里，用户在别处选字就跳过；卸载时只清理容器内的选区' }
    ],
    snippets: [
      {
        label: 'HTML',
        code: `<article class="note">
  <p>把说明文字变成浅蓝底深蓝字——这就是 ::selection 的配色效果。</p>
  <ul class="list">
    <li>列表内容（可滚动）</li>
  </ul>
  <label><input type="checkbox" checked> 已读</label>
  <input type="range" min="0" max="100" value="60">
</article>`
      },
      {
        label: 'JS',
        code: `// 用 Range + Selection API 真实选中一段文字，让 ::selection 生效
const p = document.querySelector('.note p');
if (!getSelection().toString()) {          // 用户已经选了别处的字就别抢
  const range = document.createRange();
  range.setStart(p.firstChild, 1);
  range.setEnd(p.firstChild, 9);
  getSelection().removeAllRanges();
  getSelection().addRange(range);
}`
      },
      {
        label: 'CSS',
        code: `/* 1. 选中文字：只能改 color 与 background */
.note ::selection {
  background: #d7e6ff;
  color: #123a8c;
}

/* 2. 滚动条：Chrome / Safari 走伪元素，Firefox 走标准属性 */
.list {
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: #b9cdf5 transparent;
}
.list::-webkit-scrollbar { width: 9px; }
.list::-webkit-scrollbar-track { background: transparent; }
.list::-webkit-scrollbar-thumb {
  border: 3px solid transparent;
  border-radius: 99px;
  background: #b9cdf5;
  background-clip: content-box;   /* 用透明边框把滑块收细 */
}

/* 3. 原生控件染色：复选框、单选框、滑杆、进度条 */
input[type="checkbox"],
input[type="range"] {
  accent-color: #1f5fd6;
}`
      }
    ],
    params: [
      { key: 'sb', label: '滚动条粗细', min: 4, max: 16, step: 1, value: 9, unit: 'px' }
    ],
    load: () => import('../../native/n-skin.js')
  }
];
