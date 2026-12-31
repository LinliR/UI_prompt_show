/* ============================================================
   效果注册表
   新增一个效果 = 在 effects/ 建文件 + 这里加一条记录
   ============================================================ */

export const manifest = [
  {
    id: 'mouse-spotlight',
    title: '鼠标聚光',
    desc: '暗场手电筒：光束照到哪，哪才亮起来',
    tags: ['指针跟随', '光效'],
    hint: '在卡片上慢慢移动指针，看光斑拖着走',
    prompt: '把一张深色卡片做成手电筒式的聚光：卡片底色是近乎全黑的深墨蓝，只留一层极淡的点阵和几乎看不见的标题轮廓。指针滑过时，指针位置被一束圆形光照亮，露出柔和克制的冰蓝到钢青渐变表面——中心偏上一片柔白高光，不要过曝发白；亮度要像雾一样慢慢散开，用六段渐变的遮罩停靠点代替两段硬切，向外依次淡入浅天蓝、云白、钢蓝，并在 76% 半径处完全透明，整个光斑不能出现任何硬边或物体轮廓。光斑带约 120ms 的缓动拖尾追向指针，遮罩与渐变必须共用同一组 --x / --y 变量，文字被照亮的部分才和光斑完全重合。卡片外层再叠一层更大、更淡的蓝光，让光看起来是发散的；1px 描边只在光斑经过的位置点亮。指针移出后光斑回到卡片中心，450ms 内淡回待机亮度，不要生硬跳变。',
    breakdown: [
      { at: '不能出现任何硬边或物体轮廓', how: '把底色和文字放进同一层，用 mask 的径向渐变在 76% 处收成 transparent，而不是用 border / box-shadow 描边' },
      { at: '亮度像雾一样散开', how: '遮罩写成 18% / 34% / 48% / 60% / 69% 五档不透明度再归零，高光用两层低透明度渐变叠加，避免一坨过曝白斑' },
      { at: '遮罩与渐变共用 --x / --y', how: '两个圆心写同一组变量，光斑和亮起的文字才严丝合缝；每帧向目标插值 0.18，差值小于 0.3px 时停掉 rAF 不空转' },
      { at: '文字被光照亮才显形', how: '同一份内容渲染两遍：底层是只剩轮廓的暗字，上层是深色字 + 渐变表面，整层由遮罩裁出来' },
      { at: '外层再叠一层极淡蓝光', how: '独立一个元素画更大半径的 radial-gradient，与光斑形成强弱两级，光才有发散感' },
      { at: '描边只在经过处点亮', how: 'padding: 1px 加 mask-composite: exclude 挖出 1px 环，环里的径向渐变和光斑同心' }
    ],
    params: [
      { key: 'size', label: '光斑半径', min: 100, max: 320, step: 10, value: 180, unit: 'px' },
      { key: 'trail', label: '拖尾跟随', min: 0.06, max: 0.45, step: 0.01, value: 0.18, unit: '' }
    ],
    load: () => import('../../effects/mouse-spotlight.js')
  },
  {
    id: 'tilt-3d',
    title: '3D 倾斜',
    desc: '指针偏离中心即视角，卡片立体追随',
    tags: ['3D', '指针跟随'],
    prompt: '让卡片跟随鼠标产生 3D 倾斜：以卡片中心为原点，指针偏离中心的位置映射为 rotateX 与 rotateY，最大倾角 12deg；卡片内的标题、说明用不同的 translateZ 分层，形成真实的纵深感；表面再叠一层跟随指针的高光，让卡片看起来是凸的。指针移出后回弹到水平状态，回弹使用 400ms 的 cubic-bezier(.2, .8, .2, 1)。',
    breakdown: [
      { at: '映射为 rotateX 与 rotateY', how: '用 0.5 减去归一化坐标来算偏移量，否则上下左右方向会反' },
      { at: '标题与说明分层', how: '父级 transform-style: preserve-3d、最外层给 perspective，translateZ 才有纵深' },
      { at: '跟随指针的高光', how: '径向渐变的圆心绑定 --gx / --gy，随指针实时更新' }
    ],
    params: [{ key: 'angle', label: '最大倾角', min: 4, max: 24, step: 1, value: 12, unit: '°' }],
    load: () => import('../../effects/tilt-3d.js')
  },
  {
    id: 'hover-lift',
    title: '悬停上浮',
    desc: '抬起、放大、阴影扩散，三件套一次到位',
    tags: ['悬停', '阴影'],
    prompt: '卡片悬停时向上浮起 8px 并轻微放大到 1.02；阴影从贴着地面的薄影变成大范围柔和投影，同时描边变为蓝色；右下角的箭头向右平移 5px 暗示可点击。进入与离开都用 350ms、同一条缓动曲线，保证回弹不抖。',
    breakdown: [
      { at: '浮起 8px 并放大到 1.02', how: '距离做成 --lift 变量，调参时只改变量、不动样式' },
      { at: '阴影从薄影变成大范围', how: '两组 shadow 叠加，负的 spread 让投影更扩散、更自然' },
      { at: '进入与离开用同一条曲线', how: 'transition 只写一次，不在 :hover 里另写，避免去回速度不一致' }
    ],
    params: [{ key: 'lift', label: '上浮距离', min: 2, max: 24, step: 1, value: 8, unit: 'px' }],
    load: () => import('../../effects/hover-lift.js')
  },
  {
    id: 'magnetic-button',
    title: '磁吸按钮',
    desc: '按钮被指针"吸"着走，离开即归位',
    tags: ['磁吸', '指针跟随'],
    prompt: '按钮具备磁吸效果：指针进入卡片区域后，按钮朝指针方向偏移，偏移量等于指针到按钮中心的距离乘以 0.35；指针离开后回到原位。偏移用 transform: translate，配合 350ms 缓动形成跟手的黏性；同时按钮背景与描边在靠近时逐渐变亮。',
    breakdown: [
      { at: '距离乘以 0.35', how: '这个系数就是磁吸强度，滑杆可以直接体验 0.1 到 0.8 的差别' },
      { at: '指针离开后回到原位', how: 'mouseleave 时把变量重置为 0px，交给 transition 收尾，不需要 JS 补间' },
      { at: '偏移用 transform', how: '改 left / top 会触发布局，transform 只走合成层' }
    ],
    params: [{ key: 'strength', label: '磁吸强度', min: 0.1, max: 0.8, step: 0.05, value: 0.35, unit: '' }],
    load: () => import('../../effects/magnetic-button.js')
  },
  {
    id: 'click-ripple',
    title: '点击波纹',
    desc: '波纹从指尖位置扩散，可叠加不打断',
    tags: ['点击', '反馈'],
    prompt: '点击按钮时，从点击位置扩散一圈波纹：直径 240px，从半透明的蓝色在 620ms 内扩散到全尺寸并淡出，波纹被按钮的圆角裁切掉。连续点击可以叠加多条波纹，彼此不打断。',
    breakdown: [
      { at: '从点击位置扩散', how: '取 pointerdown 的坐标减去按钮 rect 的左上角，作为波纹圆心' },
      { at: '被按钮圆角裁切', how: '按钮 overflow: hidden，波纹是绝对定位的子元素' },
      { at: '可叠加不打断', how: '每次点击新建一个节点，animationend 时移除自身，互不干扰' }
    ],
    params: [{ key: 'radius', label: '波纹半径', min: 60, max: 220, step: 10, value: 120, unit: 'px' }],
    load: () => import('../../effects/click-ripple.js')
  },
  {
    id: 'hover-shine',
    title: '悬停扫光',
    desc: '一道斜向高光扫过，悬停只触发一次',
    tags: ['悬停', '光效'],
    prompt: '按钮悬停时有一道斜向高光从左扫到右：光带宽度为按钮宽度的 45%，倾斜 18deg，左右两端透明、中间为白色，900ms 内完成一次扫过；鼠标持续悬停不重复触发，移出再进入才重新扫光。',
    breakdown: [
      { at: '光带宽度为按钮宽度的 45%', how: '伪元素宽度按父级百分比，配合 translateX 位移，不依赖具体尺寸' },
      { at: '悬停只扫一次', how: '动画挂在 :hover 上，进入触发一次；移出后 animation 被移除，再进入即重放' },
      { at: '倾斜 18deg', how: 'skewX 与位移写在同一条 transform 里，避免两条动画互相覆盖' }
    ],
    params: [{ key: 'duration', label: '扫光时长', min: 400, max: 1600, step: 100, value: 900, unit: 'ms' }],
    load: () => import('../../effects/hover-shine.js')
  },
  {
    id: 'scroll-reveal',
    title: '滚动呈现',
    desc: '仿官网迷你落地页，滚到哪一块才浮现',
    tags: ['滚动', '入场'],
    hint: '在演示区里向下滚动，看官网一屏一屏浮上来',
    prompt: '做一个仿官网的迷你落地页，整页像滚动的宣传站：顶部胶囊导航、首屏大标题和双按钮、一张主视觉图、三格数据、四张特性卡片、用户评价、行动横幅和页脚。除了外层容器，每个区块都单独做滚动入场：默认透明并向下偏移 20px，只有从容器底部进入可视区时才过渡回原位——opacity 0→1、translateY 20px→0，时长 600ms，缓动用 cubic-bezier(.2, .9, .25, 1.08)，末尾带一点轻微过冲但不弹跳。同一批同时进入视口的区块（比如四张特性卡）要按顺序错峰 70ms 出现，而不是一起冒出来；已经入场过的区块不再重复触发。容器顶部做一条 3px 的进度条反映滚动位置，底部悬浮一个"向下滚动看官网"的提示胶囊，开始滚动后就淡出，不要遮挡内容。',
    breakdown: [
      { at: '从容器底部进入可视区', how: 'IntersectionObserver 的 root 设成滚动容器自身、底部 rootMargin 收 -6%、阈值 0.12，而不是去监听整页滚动' },
      { at: '四张特性卡依次错峰出现', how: '在回调的 entries 里维护一个递增计数器，把 计数 × 70ms 写进 transition-delay 再加 .is-in，上限 6 档防止晚到的块等太久' },
      { at: '入场过的区块不再重复触发', how: '触发后立刻 unobserve，.is-in 的状态保持住，往回滚不会闪回重播' },
      { at: '迷你官网在小卡片里也能看清', how: '用 container-type: size 建立尺寸容器，字号与间距用 clamp(最小值, cqw, 最大值) 跟着舞台宽度缩放，小卡片和大弹层共用一套结构' },
      { at: '顶部 3px 进度条', how: '滚动进度用 scaleX 改 transform 而不是改 width，scroll 回调里用 rAF 合并，每帧最多算一次' }
    ],
    params: [
      { key: 'distance', label: '位移距离', min: 4, max: 48, step: 2, value: 20, unit: 'px' },
      { key: 'duration', label: '动画时长', min: 300, max: 1000, step: 50, value: 600, unit: 'ms' },
      { key: 'stagger', label: '错峰间隔', min: 0, max: 200, step: 10, value: 70, unit: 'ms' }
    ],
    load: () => import('../../effects/scroll-reveal.js')
  },
  {
    id: 'edge-glow',
    title: '边缘流光',
    desc: '一束光沿着描边循环奔跑，只点亮经过的那一段',
    tags: ['光效', '循环'],
    hint: '光束自动绕描边奔跑，可拖动滑杆改周期、光带长度与光晕',
    prompt: '给一张深墨蓝卡片做边缘流光：演示放在一块带点阵的深色底板上，卡片本身保留一圈很淡的蓝色底光，一束彗星状的光沿着圆角描边顺时针循环奔跑，只点亮它经过的那一段边框，其余部分保持暗着；描边约 2.5px 宽。光带长度约占周长的 1/9，尾部透明、越靠近头部越亮，头部收成一点纯白高光，头部之后再迅速收成透明，形成"头亮尾淡"的彗尾感。光束速度均匀、不缓动、无停顿，周期 3.2 秒一圈，从圆角经过时描边不能被拉直或出现断口。卡片外侧再透出一圈柔和的蓝色光晕，光晕只在卡片边缘外可见，内侧被卡面盖住；卡片底色是带一点顶部冷光和右下暗角的深墨蓝渐变，内容左对齐，标题与说明在暗底上清晰可读。降低动效偏好时停止旋转，把光束固定在一个角度作为静态高光。',
    breakdown: [
      { at: '只点亮描边那一圈', how: '光束层铺满整块 conic 渐变，padding 设成描边粗细，再用 mask-composite: exclude 把 content-box 之外挖成一条环，只有环里的渐变色看得见' },
      { at: '沿圆角顺时针循环奔跑', how: '用 @property 把 --fx-edge-angle 注册成 <angle>，keyframes 里只把它从 0deg 动画到 360deg；conic-gradient 的 from 跟着它转，圆角天然贴合，不用旋转大矩形也就不怕溢出' },
      { at: '头亮尾淡的彗尾', how: 'conic 的色标从透明一路爬到纯白作为头部，头部后再 8deg 内收回透明；光带长度由滑杆改 --w（度数）实现' },
      { at: '光晕只从卡片外侧漏出来', how: '光晕单独一层、不加遮罩，blur 后压 z-index 最低，被不透明的卡面盖住内侧；不能把 drop-shadow 直接加在描边层，因为 filter 会被同层的 mask 一起裁掉' },
      { at: '光要在暗场里才看得清', how: '舞台是浅色的，1px 多的浅蓝细线贴上去几乎看不见，所以整块演示先铺一层深色点阵底板，让描边两侧都是暗的' },
      { at: '降低动效时不停成一条线', how: '把 animation 关掉，同时用 --fx-edge-angle: 18deg 把光束固定在右上角，保留一段静态高光' }
    ],
    params: [
      { key: 'duration', label: '旋转周期', min: 1200, max: 6000, step: 200, value: 3200, unit: 'ms' },
      { key: 'width', label: '光带长度', min: 12, max: 90, step: 2, value: 42, unit: '°' },
      { key: 'thickness', label: '描边粗细', min: 1, max: 4, step: 0.5, value: 2.5, unit: 'px' },
      { key: 'glow', label: '光晕大小', min: 0, max: 24, step: 2, value: 10, unit: 'px' }
    ],
    load: () => import('../../effects/edge-glow.js')
  },
  {
    id: 'scroll-story',
    title: '滚动叙事',
    desc: '滚到哪一句，哪一句才被点亮',
    tags: ['滚动', '文字'],
    hint: '在演示区里慢慢往下滚，看每句话依次被点亮',
    prompt: '做一段滚动叙事：可滚动的文字区里排一段短故事，每句话默认是极淡的灰色并带一点失焦。容器中间偏上留一条看不见的聚焦带，哪句话的中心离聚焦带越近，它就被点得越亮、越清晰——亮度从 10% 平滑升到接近满分，模糊从 1.3px 收回到 0，越远越暗。全部由滚动进度驱动，不要用定时器；左侧配一条竖向进度轨随滚动同步填满，右上角一个滚动阅读提示胶囊，开始滚动后淡出。上下留足空白，保证第一句和最后一句都能滚进聚焦带。',
    breakdown: [
      { at: '滚到哪句亮哪句', how: '每帧算每行中心到聚焦带的距离，映射成 0 到 1 的 --lit，再用 smoothstep 抹平边界，颜色和模糊都跟着它走' },
      { at: '没轮到的句子带一点失焦', how: 'filter: blur(calc((1 - var(--lit)) * 1.3px))，模糊与文字透明度共用同一个变量，不会各亮各的' },
      { at: '聚焦带可以挪', how: '聚焦位置按容器高度百分比算，带宽用 px 传给 JS，滑杆改的就是这两个数' },
      { at: '进度轨与滚动同步', how: 'scroll 回调里用 rAF 合并，进度条只改 transform: scaleY；上下留白用 cqh 撑开，首句末句都能滚到带里' }
    ],
    params: [
      { key: 'band', label: '聚焦带宽', min: 60, max: 220, step: 10, value: 130, unit: 'px' },
      { key: 'focus', label: '聚焦位置', min: 25, max: 70, step: 5, value: 42, unit: '%' }
    ],
    load: () => import('../../effects/scroll-story.js')
  },
  {
    id: 'text-decode',
    title: '文字解码',
    desc: '字符先乱码滚动，再从左到右逐个锁定',
    tags: ['文字', '解码'],
    hint: '点击演示区可以重播解码，右上角状态会从 DECODING 变成 RESOLVED',
    prompt: '做一个终端风的文字解码效果：深墨蓝面板里一行等宽大字，初始是一串不断跳动的随机乱码（字母、数字和符号混合）。从左到右每个字符在自己的时间点被锁定成正文字符，前面的已锁定字符变白并带一点冷光，后面的还在乱码并保持半透明蓝色；整行在约 1.4 秒内锁完，锁完的瞬间右上角状态胶囊从 DECODING 变为 RESOLVED、底部百分比到 100%。停留一会儿后自动清空重来，点击面板立即重播。乱码刷新间隔独立可调，不要每帧都换字符。',
    breakdown: [
      { at: '乱码只刷新在没锁定的字上', how: '每个字符一个 span，记录自己的 resolveAt（按序号在时长 86% 内错开并带少量抖动），到点就替换成正文并加 .is-done' },
      { at: '乱码别闪太快', how: '用一个 tick 参数（默认 60ms）节流随机字符替换，rAF 只负责时间推进与百分比' },
      { at: '状态与百分比', how: '每帧数已完成数量，100% 时切状态胶囊文案；一轮结束后清掉所有标记再从头开始' },
      { at: '点击重播', how: '重置计时起点与每个 span 的状态，不重建 DOM，避免闪烁' }
    ],
    params: [
      { key: 'duration', label: '解码时长', min: 600, max: 2600, step: 100, value: 1400, unit: 'ms' },
      { key: 'tick', label: '乱码刷新', min: 30, max: 140, step: 10, value: 60, unit: 'ms' }
    ],
    load: () => import('../../effects/text-decode.js')
  },
  {
    id: 'shimmer-sweep',
    title: '流光扫过',
    desc: '一道斜向光带周期性扫过卡面，把文字一起擦亮',
    tags: ['光效', '循环'],
    hint: '光带会自动循环扫过，调滑杆改周期、宽度与倾斜角',
    prompt: '做一张蓝色的流光卡片：卡面是深蓝到主蓝的渐变加细网格底纹，一道斜向光带按固定节奏从左上扫到右下，光带中间最亮、两侧渐隐并带轻微模糊，用 screen 混合模式叠在卡面和白色标题之上，扫过时文字被一起擦亮。一个周期里只扫一小半时间，其余时间光带停在画面外，不要来回摆动。光带宽度约卡片宽度的 42%，倾斜约 18 度，周期约 2.8 秒；扫动是对 left 做线性位移，到右边界外立即回到左边界外。降低动效偏好时停止扫动，把光带固定在右上角当静态高光。',
    breakdown: [
      { at: '光带斜着扫', how: '光带 absolute 定位、top/bottom 各超出 34% 防止倾斜露边，transform: skewX(-18deg)，宽度用卡片宽度的百分比' },
      { at: '扫完停一会儿再重来', how: 'keyframes 前 52% 从左侧外移到右侧外，后 48% 原地停在右侧外；回到起点时两端都在画面外，所以看不见跳变' },
      { at: '光带中间亮两侧透明', how: 'linear-gradient 用 7 个色标做对称衰减，中间 0.86 白，再轻微 blur 让边缘柔和，master 层设 mix-blend-mode: screen' },
      { at: '文字被一起擦亮', how: '光带层 z-index 高于正文层，正文标题本身用 background-clip: text 做银白渐变，光扫过时叠加增亮' }
    ],
    params: [
      { key: 'duration', label: '扫过周期', min: 1600, max: 5000, step: 200, value: 2800, unit: 'ms' },
      { key: 'width', label: '光带宽度', min: 20, max: 70, step: 2, value: 42, unit: '%' },
      { key: 'tilt', label: '倾斜角度', min: 8, max: 32, step: 2, value: 18, unit: '°' }
    ],
    load: () => import('../../effects/shimmer-sweep.js')
  },
  {
    id: 'parallax-scroll',
    title: '视差滚动',
    desc: '三层山脊各有各的速度，内容从风景上滑过去',
    tags: ['滚动', '视差'],
    hint: '在演示区里向下滚动，看星点、远山、中景、近山以不同速度上移',
    prompt: '做一个视差滚动的场景：容器里固定着一幅夜空山谷——渐变天幕、星点、月亮和三层山脊剪影（远景最浅、近景最深），文字卡片内容从它上方滚过去。向下滚动时，三层山脊向上移动但速度不同：远景最慢、近景最快，星点几乎不动；位移按滚动进度乘以容器高度再乘各自速度，整段滚完近景大约上移半个多屏。山脊层要超出容器底部留足余量，上移时不能露出天幕缺口。底部放一个向下滚动的提示胶囊，开始滚动就淡出。降低动效偏好时山脊不动、星星不闪。',
    breakdown: [
      { at: '三层不同速度', how: '位移 = 滚动进度 × 容器高度 × 速度系数；默认远景 0.14、近景 0.55，中景取两者平均，进度用 scrollTop / 可滚高度' },
      { at: '内容从风景上滑过去', how: '风景用 position: sticky 钉在滚动容器顶部、高度 100%，内容区用 margin-top: -100cqh 叠上去，滚动高度就只由内容决定' },
      { at: '上移不露底', how: '每层都超出容器底部（top 10–30%、height 115–130%），山脊画在 SVG 的下半部，上移到底也还有山体填满底部' },
      { at: '性能', how: 'scroll 回调里用 rAF 合并，只改各层的 transform: translate3d，不动布局' }
    ],
    params: [
      { key: 'far', label: '远景速度', min: 0, max: 0.4, step: 0.02, value: 0.14, unit: '' },
      { key: 'near', label: '近景速度', min: 0.1, max: 0.9, step: 0.05, value: 0.55, unit: '' }
    ],
    load: () => import('../../effects/parallax-scroll.js')
  },
  {
    id: 'count-up',
    title: '数字递增',
    desc: '数据从 0 滚到目标值，逐项错峰、缓出收尾',
    tags: ['数字', '入场'],
    hint: '进入演示会自动开始计数，点击演示区可重播',
    prompt: '做一组会跳动的数据卡：三个指标（累计用户 128,460+、满意度 98.6%、平均评分 4.9）挂载后从 0 递增到目标值，用 easeOutExpo 缓动让数字开头冲得快、结尾稳稳停住，每项之间错开 140ms 依次开始。数字用等宽数字防止跳动，千分位要有逗号；每项下方一条细进度条跟着数字同步填到对应比例。整组结束后保持最终值不变，点击卡片重新从 0 播放。降低动效偏好时直接显示最终数值。',
    breakdown: [
      { at: '数字开头冲得快、结尾稳', how: 'easeOutExpo：1 - 2^(-10t)，最后 20% 的进度只贡献不到 1% 的数值变化，视觉上像自动刹车' },
      { at: '逐项错峰', how: '第 i 项的本地进度是 (经过时间 - i × 错峰间隔) / 时长，再截断到 0–1；全部跑完的判定也要加上最后一项的延迟' },
      { at: '数字不抖', how: 'font-variant-numeric: tabular-nums 让每个数字等宽；整数走 toLocaleString，小数按固定位数 toFixed' },
      { at: '进度条同步', how: '进度条只改 transform: scaleX(进度 × 该项比例)，和数字在同一帧里更新' }
    ],
    params: [
      { key: 'duration', label: '递增时长', min: 600, max: 3000, step: 100, value: 1600, unit: 'ms' },
      { key: 'stagger', label: '逐项延迟', min: 0, max: 400, step: 20, value: 140, unit: 'ms' }
    ],
    load: () => import('../../effects/count-up.js')
  },
  {
    id: 'typewriter',
    title: '打字机效果',
    desc: '逐字敲出、停留、退格，再换下一句循环',
    tags: ['文字', '循环'],
    hint: '三句文案会自动循环敲出，调滑杆改打字速度与停留时长',
    prompt: '做一个打字机效果：三句文案轮流出现，光标是一个会闪烁的蓝色方块。每次逐字敲出，一个字间隔约 100ms；敲完整句后停顿约 1 秒，再以更快的速度逐字删掉（约打字间隔的 45%），删空后短暂停顿再换下一句，无限循环。文字行要预留固定高度，敲字时布局不能上下跳；光标用 steps 闪烁、常驻在最后一个字符右边。降低动效偏好时直接显示第一句完整文案，光标不闪。',
    breakdown: [
      { at: '敲出与删除节奏不同', how: '一个 setTimeout 链维护 字符下标 / 删除中 / 句子下标，删除间隔取打字间隔的 0.45 倍并保底 22ms' },
      { at: '布局不跳', how: '文字行设固定 min-height 与 line-height，光标是行内元素的兄弟节点而非伪元素' },
      { at: '光标闪烁', how: 'steps(2, jump-none) 配合 50% 透明度关键帧，得到硬切换的闪烁而不是渐变' },
      { at: '卸载即停', how: '清理函数里把 alive 置 false 并 clearTimeout，避免组件卸载后还在后台敲字' }
    ],
    params: [
      { key: 'typeMs', label: '打字间隔', min: 40, max: 160, step: 10, value: 100, unit: 'ms' },
      { key: 'holdMs', label: '停留时长', min: 400, max: 2000, step: 100, value: 1000, unit: 'ms' }
    ],
    load: () => import('../../effects/typewriter.js')
  },
  {
    id: 'stagger',
    title: '错峰动画',
    desc: '同一批元素按顺序延迟浮起，可一键重播',
    tags: ['入场', '错峰'],
    hint: '点右上角「重播」看六项依次浮起，可拖滑杆改错峰间隔',
    prompt: '做一个错峰入场演示：六张步骤小卡片（需求梳理到发布上线）挂载时依次从下方 14px 处上浮、淡入并轻微放大回正，单项时长 480ms，每张之间错开 70ms，缓动带一点回弹但不夸张。初始状态是透明的，进入后逐项触发；右上角放一个重播按钮，点击后所有卡片重新排队进场。窄容器里两列排布、宽容器里三列排布，字号随容器缩放。降低动效偏好时全部直接显示、不做动画。',
    breakdown: [
      { at: '逐项延迟', how: '每张卡带 --i 序号，animation-delay: calc(var(--i) * var(--gap))，再给 animation-fill-mode: both 让延迟期间保持起始透明' },
      { at: '重播', how: '移除 .is-run、读一次 offsetWidth 强制回流、再加回 .is-run，动画就会从头播放，不用重建 DOM' },
      { at: '时间与间距做成变量', how: '单项时长与错峰间隔分别写到 --dur 和 --gap，滑杆只改这两个自定义属性' },
      { at: '小舞台也不挤', how: '网格默认 2 列，容器宽超过 400px 时用 @container 切成 3 列' }
    ],
    params: [
      { key: 'stagger', label: '错峰间隔', min: 20, max: 240, step: 10, value: 70, unit: 'ms' },
      { key: 'duration', label: '动画时长', min: 200, max: 900, step: 50, value: 480, unit: 'ms' }
    ],
    load: () => import('../../effects/stagger.js')
  },
  {
    id: 'marquee',
    title: '跑马灯',
    desc: '两行反向滚动的横幅，无缝循环、悬停即停',
    tags: ['文字', '循环'],
    hint: '横幅自动循环滚动，鼠标悬停会暂停',
    prompt: '做一个跑马灯横幅：上下两行，第一行是蓝底白字的粗体标签带（PROMPT LAB、提示词实验室……），第二行是浅蓝底的细字英文带，两行方向相反、略微倾斜约 -2.5 度，像贴纸一样铺满容器。每行内容复制成两份首尾相接，轨道从 0 匀速平移到 -50% 后瞬间回到 0，做到无缝循环，一个周期约 12 秒。悬停时暂停动画，移开继续。容器两侧不留渐变遮罩，让字直接切在边上。降低动效偏好时停住不动。',
    breakdown: [
      { at: '无缝循环', how: '轨道里放两份完全相同的内容，translateX 从 0 到 -50%（正好一份宽度），动画循环时看不出接缝' },
      { at: '两行反向', how: '第二行的 track 加 animation-direction: reverse，共用同一组 keyframes 和时长' },
      { at: '悬停暂停', how: ':hover 时给 track 设 animation-play-state: paused，移开自动恢复，不重置进度' },
      { at: '倾斜不露边', how: '行宽做到 112% 并左右各负边距 6%，再整体 rotate 倾斜，斜角处不会露底' }
    ],
    params: [
      { key: 'duration', label: '滚动周期', min: 6, max: 24, step: 1, value: 12, unit: 's' },
      { key: 'tilt', label: '倾斜角度', min: -6, max: 6, step: 0.5, value: -2.5, unit: '°' }
    ],
    load: () => import('../../effects/marquee.js')
  },
  {
    id: 'spring-pop',
    title: '弹性动画',
    desc: '用 linear() 采样阻尼弹簧，落点带过冲回弹',
    tags: ['弹性', '反馈'],
    hint: '每隔两秒自动弹一下，点击演示区也能触发；调阻尼比看回弹变化',
    prompt: '做一个弹性按钮：蓝色圆球从上方 30px 处、以 0.8 的缩放落回原位，落下后要越过静止位置再弹回来，回弹次数由阻尼比决定——阻尼 0.45 时大约弹两下就停。不要写一堆手调的 keyframes，而是用阻尼弹簧公式 x(t) = 1 - e^(-ζωt)·(cos(ωd t) + ζω/ωd·sin(ωd t)) 采样 40 多个点，拼成 CSS 的 linear() 缓动函数，赋给 animation-timing-function，球和地面阴影共用同一条曲线，阴影还随起落做水平缩放。每 2.6 秒自动弹一次，点击任意位置也可立即触发；降低动效偏好时不自动弹。',
    breakdown: [
      { at: '回弹是算出来的', how: '按阻尼比 ζ 与固定角频率 ω 解弹簧位移，把 0 到 1 的进度对应的时间采样成 45 个值，输出 linear(0, …, 1)' },
      { at: '过冲自动发生', how: 'linear() 允许关键帧输出大于 1 的值，位移和缩放从起点到终点就会越过静止位再回落，无需写额外关键帧' },
      { at: '球和影子同步', how: '两者动画的 timing-function 都读同一个 --spring 自定义属性，改阻尼时重新生成一次即可' },
      { at: '重播不重建 DOM', how: '移除 .is-pop、强制回流、再加回类，动画从头开始；卸载时清掉自动播放的定时器' }
    ],
    params: [
      { key: 'duration', label: '回弹时长', min: 400, max: 1400, step: 50, value: 850, unit: 'ms' },
      { key: 'damping', label: '阻尼比', min: 0.25, max: 0.85, step: 0.05, value: 0.45, unit: '' }
    ],
    load: () => import('../../effects/spring-pop.js')
  },
  {
    id: 'easing-curves',
    title: '缓动效果',
    desc: '四条一样的赛道四种曲线，一眼看出差别',
    tags: ['缓动', '循环'],
    hint: '四个圆点同时起跑，各用不同缓动曲线到达终点',
    prompt: '做一组缓动对比：四条完全相同的横向赛道，每条左侧标着曲线名（linear、ease-out、ease-in、back），右侧一颗小圆点。四个圆点用同样的时长（1.5 秒）从左端滑到右端，分别使用线性、强缓出 cubic-bezier(.16, 1, .3, 1)、缓入 cubic-bezier(.7, 0, .84, 0) 和带回弹的 cubic-bezier(.34, 1.4, .64, 1)；每个周期里滑行只占前 55%，到终点后停一下再瞬间回到起点，四条错开 60ms 依次出发。终点处画一条细刻度线，方便看出 back 曲线会冲过头再退回来。降低动效偏好时圆点直接停在终点。',
    breakdown: [
      { at: '同一距离、同一时长', how: '四个点共用同一组 keyframes 和同一个 --dur，只有 --ease 不同，差异只能来自曲线本身' },
      { at: '回弹冲过终点', how: 'back 用 cubic-bezier(.34, 1.4, .64, 1)，输出超过 1，圆点会越过终点刻度线再退回' },
      { at: '滑完停一下', how: 'keyframes 前 55% 从起点到终点，后 45% 位置不变；循环重启时两端都是瞬间切换，不来回摆' },
      { at: '错峰出发', how: 'animation-delay 设为序号 × 错峰间隔，只影响第一次起步，之后每个周期保持这个相位差' }
    ],
    params: [
      { key: 'duration', label: '单程时长', min: 800, max: 3000, step: 100, value: 1500, unit: 'ms' },
      { key: 'stagger', label: '错峰间隔', min: 0, max: 300, step: 20, value: 60, unit: 'ms' }
    ],
    load: () => import('../../effects/easing-curves.js')
  },
  {
    id: 'snap-scroll',
    title: '滚动吸附',
    desc: '一屏一格，拖到哪松手都会对齐到最近一张',
    tags: ['滚动', '手感'],
    hint: '拖动 / 横滑推荐卡片，松手自动对齐到最近一张；也可以点底部圆点',
    prompt: '做一个横向推荐卡片列表：卡片宽度占容器 82%，两侧留出滚动内边距让相邻卡片露出一点边；滚动容器开启 scroll-snap-type: x mandatory，每张卡 scroll-snap-align: center，这样不管怎么拖、滚多快，松手后都会自动对齐到最近的卡片，不会停在两张中间。隐藏滚动条但保留滚动能力；指针拖动时临时把吸附关掉（否则拖不动），松手再交还给浏览器吸附。底部三个圆点跟着当前居中的卡片切换，当前圆点变宽变主色；点圆点平滑滚到对应卡片。三张卡片分别用三种蓝色渐变，左上角有 01/02/03 序号，文字白色放在底部。降低动效偏好时不做自动切换，圆点也直接跳。',
    breakdown: [
      { at: '怎么拖都停在正中间', how: 'scroll-snap-type: x mandatory 加每张卡 scroll-snap-align: center，对齐交给浏览器，不用手算滚动位置' },
      { at: '拖动时先关吸附', how: 'pointerdown 时给容器加 .is-drag 并把 scroll-snap-type 设成 none，否则指针拖拽会和吸附互相打架；松手恢复，浏览器再接管吸附' },
      { at: '圆点跟着当前卡片走', how: 'scroll 事件用 rAF 合并，比较每张卡中心与容器中心的距离取最近的，改圆点宽度与颜色' },
      { at: '露出下一张的边', how: '卡片宽 82% 加 scroll-padding-inline，居中时左右各露出一点，暗示还能滑' }
    ],
    params: [
      { key: 'slide', label: '卡片宽度', min: 58, max: 100, step: 2, value: 82, unit: '%' },
      { key: 'gap', label: '卡片间距', min: 6, max: 28, step: 2, value: 12, unit: 'px' }
    ],
    load: () => import('../../effects/snap-scroll.js')
  },
  {
    id: 'skeleton',
    title: '骨架屏',
    desc: '先立骨架，内容到了再交叉淡入',
    tags: ['加载', '入场', '状态'],
    hint: '骨架停留 1.2 秒后内容淡入，循环播放；点「重新加载」或预览区可重播',
    prompt: '做一个列表卡片的加载态：数据还没回来时，先用和真实版式完全一致的灰色骨架占位——圆形头像、两行标题占位、三条正文占位、两个按钮占位——骨架块上有一道亮光扫过，每次 1.15 秒循环。停留 1.2 秒后切换成真实内容：骨架整层淡出、内容层从下方 4px 处上浮并淡入，淡入 240ms；两层叠在同一个位置交叉过渡，不改变容器高度，避免布局跳动。底部一行小字标出「骨架停留 / 淡入」两个时长，右上角给一个「重新加载」按钮。降低动效偏好时骨架不扫光、直接显示最终内容。',
    breakdown: [
      { at: '骨架要和真实版式对齐', how: '骨架与内容用同一套 head / 段落 / 胶囊结构，两层绝对定位叠在同一块区域、尺寸一致，切换时不会挤压跳动' },
      { at: '交叉淡入而不是硬切', how: '骨架层 opacity 1→0、内容层同时 opacity 0→1 并 translateY(4px→0)，两层共用 --fade，transition 同时开始' },
      { at: '骨架上的流光', how: '每个块是 overflow: hidden 的圆角条，::after 一道 linear-gradient 亮带用 translateX(-100%→100%) 无限循环，1.15 秒一次' },
      { at: '状态循环', how: '用一个 phase 在骨架和内容之间往返：骨架停 --dur、内容停 2.4 秒；点重新加载立即回到骨架并重置计时' }
    ],
    params: [
      { key: 'duration', label: '骨架停留', min: 600, max: 2800, step: 100, value: 1200, unit: 'ms' },
      { key: 'fade', label: '淡入时长', min: 120, max: 600, step: 20, value: 240, unit: 'ms' }
    ],
    load: () => import('../../effects/skeleton.js')
  },
  {
    id: 'submit-fsm',
    title: '提交状态机',
    desc: '点完必须说话：idle → loading → success',
    tags: ['反馈', '状态'],
    hint: '自动演示一轮，点按钮可立即触发；上方三个状态标签会同步点亮',
    prompt: '做一个提交按钮的完整状态机：待提交时按钮是主色实底、文字「立即订阅」；点击后进入 loading——按钮不换宽度、不整体变灰，只在文字前出现一个 13px 的旋转小圈并换成「提交中…」，同时上方三个状态标签 idle / loading / success 点亮对应那个；1.4 秒后切到 success，按钮底色换成浅蓝容器色、文字「已提交」，勾号用 stroke-dashoffset 描出来，1.7 秒后自动回到 idle。关键细节是宽度锁定：三种状态的文字叠在同一格里，另有一个不可见的 sizer 撑住最宽的那一项，所以切状态时按钮一像素都不抖。loading 期间重复点击忽略，其余状态点击可复位。降低动效偏好时不自动播放、小圈不转，直接展示 success 的静态样式。',
    breakdown: [
      { at: '宽度为什么不抖', how: '按钮用 display: grid，sizer 与三个 face 全部 grid-area: 1/1 叠在同一格；sizer 里只有最宽文案且 visibility: hidden，按钮宽度就永远等于最宽状态' },
      { at: '状态用 data-state 驱动', how: '按钮写 data-state="idle|loading|success"，CSS 按属性值把对应 face 的 opacity 切到 1，JS 只改一个属性、不碰样式' },
      { at: '勾号描出来', how: 'svg 勾路径 stroke-dasharray: 22 加 stroke-dashoffset: 22，切到 success 时用 .34s ease 动画把 offset 收到 0' },
      { at: '状态标签联动', how: '三个 .fx-fsm__node 带 data-node，切状态时同步 is-on；按钮自身不重建 DOM，输入焦点不丢' }
    ],
    params: [
      { key: 'load', label: '加载时长', min: 600, max: 2600, step: 100, value: 1400, unit: 'ms' }
    ],
    load: () => import('../../effects/submit-fsm.js')
  },
  {
    id: 'clip-reveal',
    title: '圆形揭示',
    desc: '菜单从指尖那一点用 clip-path 长出来',
    tags: ['揭示', '点击', 'clip-path'],
    hint: '菜单自动展开收起；也可以点预览区任意位置，从点击的那点重新长出来',
    prompt: '做一个圆形揭示的菜单：一张浅色卡片，右下角一个主色圆形按钮。点按钮或卡片任意位置时，一整块深墨蓝的菜单面板从点击的那一点用 clip-path: circle() 扩散铺满整个卡片——圆心固定在被点的坐标（--ox / --oy），半径从 0 长到 140%，时长 520ms，缓动 cubic-bezier(.4, 0, .2, 1)；收起时半径缩回 0，时长约为展开的 0.72 倍，并且菜单项先淡出。面板里四个菜单项（新建文档、上传图片、导入提示词、从模板开始）在面板铺开后依次从下方 8px 淡入，每项错开 60ms；右下角按钮在展开时旋转 45 度变成叉号。降低动效偏好时不做扩散动画，直接显示展开后的样子。',
    breakdown: [
      { at: '从点击点长出来', how: 'click 时用 clientX/clientY 减去容器 rect 左上角，写进 --ox / --oy；clip-path: circle(0 at var(--ox) var(--oy)) 的圆心就跟着走' },
      { at: '半径给 140% 而不是 100%', how: '圆心在角落时最远点到圆心的距离超过容器宽度；140% 保证圆能盖过最远的那个角，不露边' },
      { at: '面板铺开后再亮内容', how: '菜单项初始 opacity 0、translateY(8px)，.is-open 下把 transition-delay 设成 时长×0.38 + 序号×--step，等圆铺得差不多再入场' },
      { at: '收起的时长更短', how: '默认过渡时长 --dur-out 写成 --dur×0.72，只有 .is-open 时用完整 --dur；展开慢、收起快才不拖沓' }
    ],
    params: [
      { key: 'duration', label: '扩散时长', min: 280, max: 900, step: 20, value: 520, unit: 'ms' },
      { key: 'step', label: '菜单项错峰', min: 30, max: 140, step: 10, value: 60, unit: 'ms' }
    ],
    load: () => import('../../effects/clip-reveal.js')
  },
  {
    id: 'variable-font',
    title: '变量字体',
    desc: '字重是连续的一根轴，不是几个固定档位',
    tags: ['文字', '字体'],
    hint: '移动指针左右扫，看字重 200→900 连续变化；离开后自动来回呼吸',
    prompt: '做一个变量字体的演示：深墨蓝面板里一个巨大的白色单词 MOTION，用 Bahnschrift 这类自带 wght / wdth 轴的字体，font-variation-settings 里的 wght 从 200 到 900 连续变化、wdth 从 75 到 100 同步变宽。指针在面板内左右移动时，横向位置线性映射成字重；指针离开后，字重以 1.8 秒为周期在 0.5±0.42 之间正弦式来回呼吸。右上角用等宽小字实时显示「wght 620 · wdth 92」，底部一条细轨道跟着当前比例填充，两端标出字重轴的上下限。降低动效偏好时不自动呼吸，停在中间字重。',
    breakdown: [
      { at: '字重可以扫', how: '变量字体的 wght 轴是一个连续数值，写 font-variation-settings: "wght" var(--wght) 就能任意取值，不需要中间档位' },
      { at: '指针位置映射成字重', how: 'pointermove 里算 (clientX - rect.left) / rect.width 得到 0 到 1，再映射到 [min, max] 写进 --wght，同时把比例写进 --ratio 给轨道用' },
      { at: '离开后自动呼吸', how: 'rAF 里用 0.5 + 0.42 × sin(t / 900) 生成比例；pointerleave 后延迟 600ms 把控制权还给自动呼吸' },
      { at: '需要真的变量字体', how: 'font-weight 只是兜底；要看到连续变化，字体得带可变轴（Bahnschrift / Roboto Flex / Inter Variable 都带），缺字体时数值照变、字形只会阶梯式加粗' }
    ],
    params: [
      { key: 'min', label: '最小字重', min: 100, max: 400, step: 10, value: 200, unit: '' },
      { key: 'max', label: '最大字重', min: 500, max: 900, step: 10, value: 900, unit: '' }
    ],
    load: () => import('../../effects/variable-font.js')
  },
  {
    id: 'flip-list',
    title: 'FLIP 列表重排',
    desc: '换了顺序不硬跳，量出前后差值倒放一遍',
    tags: ['列表', '过渡', 'FLIP'],
    hint: '列表会在「热度 / 名称」间自动换序；也可点右上角按钮或列表自己切',
    prompt: '做一个会平滑换序的列表：四行配色条目（极光蓝 92、深湖青 86、靛青夜 78、珊瑚橘 69），每行有排名、名称、一条细比例条和数值。点「热度 / 名称」或列表任意位置时，按新顺序重排 DOM，但行不能瞬间跳——用 FLIP：先量每行换序前的位置，改完 DOM 再量一次，把差值写成 transform: translateY(旧位 - 新位) 并关掉过渡，强制一次回流钉住这一帧，然后恢复过渡、把 transform 清空，行就从旧位置平滑飞到新位置，420ms、cubic-bezier(.2, .82, .25, 1)。排名数字同步更新。降低动效偏好时直接换序、不做位移。',
    breakdown: [
      { at: '四步：量、改、倒放、播', how: 'First 记下每行 top，Last 用 appendChild 重排 DOM，Invert 把每行用 transform 拉回旧位置，Play 去掉 transform 让它自己过渡回去' },
      { at: '为什么一定要强制回流', how: '设完 transform 立刻清空，浏览器会把两次样式合并成一次、看不到动画；中间读一次 offsetHeight 把这一帧钉住' },
      { at: '为什么用 transform 不用 top', how: 'top 每帧触发布局；transform 只走合成层，行还是待在文档流的最终位置' },
      { at: '同一批行元素复用', how: '行元素始终只有四个，换序只是 appendChild 移动节点、不重建 DOM，过渡状态才接得上' }
    ],
    params: [
      { key: 'duration', label: '过渡时长', min: 200, max: 700, step: 20, value: 420, unit: 'ms' }
    ],
    load: () => import('../../effects/flip-list.js')
  },
  {
    id: 'shared-element',
    title: '共享元素过渡',
    desc: '缩略图量出位置差，长成详情页里的大图',
    tags: ['过渡', '导航', 'FLIP'],
    hint: '点任意缩略图，它会从原位长成详情页的大图；弹层里会自动循环演出',
    prompt: '做一个从缩略图到详情页的共享元素过渡：三张渐变色缩略图横排，点击其中一张后，详情层盖上来——同样那块渐变色从缩略图的位置和尺寸出发，用 transform 平移到详情页里大图的最终位置并放大（translate + scale，transform-origin 设在左上角），460ms、cubic-bezier(.2, .82, .24, 1) 收尾；详情页背景淡入，右侧的标题、说明与标签延迟到过渡走过 42% 后再上浮出现。点「返回」时反过来：大图量出当前位置，缩回缩略图的位置和尺寸，背景与文字同时淡出，动画结束后才隐藏详情层。降低动效偏好时直接切换、不做位置补间。大舞台里加一个每 2 秒自动开关的循环，小卡片里只响应点击。',
    breakdown: [
      { at: '共享元素靠的是同一块色块', how: '详情层里的大图是一块空渐变 div，缩放时没有文字被拉伸变形；缩略图里只放一个名字，变形看不出来' },
      { at: '位置差怎么算', how: 'open 时量缩略图 rect 与大图最终 rect（详情层用 visibility: hidden 保留布局），差值是 translate、尺寸比是 scale，一趟 transform 就够' },
      { at: '文字要晚一点来', how: '右侧信息层默认 opacity 0、translateX(10px)，.is-open 下延迟 时长×0.42 再进场，等大图快到位才出现，不跟它抢视线' },
      { at: '返回不闪', how: '关闭时先给容器加 .is-closing 保住详情层可见，同时移除 .is-open 让文字背景淡出；过渡结束（时长 + 60ms）再清 transform 并隐藏' }
    ],
    params: [
      { key: 'duration', label: '过渡时长', min: 240, max: 800, step: 20, value: 460, unit: 'ms' }
    ],
    load: () => import('../../effects/shared-element.js')
  },
  {
    id: 'inertia-drag',
    title: '惯性拖拽',
    desc: '松手不是停，是带着残余速度继续滑',
    tags: ['拖拽', '物理', '手感'],
    hint: '按住卡片往左拖再快速甩出去；阻尼越大越黏，顶部实时显示速度',
    prompt: '做一个可以甩的横向卡片带：六张渐变卡片，按住拖动时卡片跟手移动，同时用指数平滑持续估算速度（新速度 = 旧速度×0.72 + 瞬时速度×0.28）；松手后不让它停，而是带着这个速度继续滑，每帧位移 = 速度×16.67，并且每帧把速度乘一次摩擦系数（默认 0.95，滑杆可调到 0.90–0.99），所以它是指数衰减、越滑越慢，直到速度小于 0.015px/ms 才停下。滑到两端之外时用橡皮筋算法拉住：超出部分只走 35%，同时速度乘 0.55 往回弹。松手前如果已经停住超过 90ms，说明是按住不是甩，就不给惯性。顶部用等宽小字实时显示当前速度。降低动效偏好时松手直接停在原地、不做惯性。',
    breakdown: [
      { at: '速度是估出来的', how: 'pointermove 里按时间差算瞬时速度，再用 0.72 / 0.28 的指数平滑混进 v，单次抖动不会让卡片乱飞' },
      { at: '惯性就是每帧乘摩擦', how: 'rAF 里 x += v × 16.67、v *= friction；默认 0.95 时每秒大约只剩 5% 的速度，滑得远而不飘' },
      { at: '越界橡皮筋', how: 'x 超出 [min, 0] 的部分只按 35% 计入，同时 v *= 0.55，看起来像被一根皮筋拽回来' },
      { at: '按住和甩要区分', how: '记录最后一次移动的时间，松手时与当前相差超过 90ms 就把速度清零，避免「按住不动再松手也飞出去」' }
    ],
    params: [
      { key: 'friction', label: '摩擦系数', min: 0.9, max: 0.99, step: 0.005, value: 0.95, unit: '' }
    ],
    load: () => import('../../effects/inertia-drag.js')
  },
  {
    id: 'velocity-scroll',
    title: '滚动速度驱动',
    desc: '滚得快，画面被带歪；慢下来就回正',
    tags: ['滚动', '速度', '模糊'],
    hint: '列表在自动来回滚；速度越快倾斜与模糊越明显，停下来就归零',
    prompt: '做一个滚动速度驱动的效果：一个可滚动的高度列表，八行粗体英文单词（MOMENTUM、VELOCITY、FRICTION…），奇数行浅蓝底、偶数行空心描边字。每一帧量出滚动位置的增量，再用 0.2 的系数平滑成当前速度，把速度归一化到 -1 到 1 后同时驱动三件事：skewY（最大 7 度，方向跟着速度方向反着歪）、轻微 scaleY 拉伸（最多 6%）、以及一个高斯模糊（最多 2px）；速度越快歪得越多、越糊，停下来就回正、恢复清晰。顶部等宽小字实时显示速度，底部一条细进度条宽度跟着速度的绝对值走。演示自己会来回滚，用户用滚轮或拖动时先让给用户，停手 3.6 秒后再自动接管。降低动效偏好时不做任何倾斜与模糊。',
    breakdown: [
      { at: '速度怎么来的', how: 'rAF 里 dv = 这次 scrollTop - 上次 scrollTop，vel += (dv - vel) × 0.2；滚动位置本身由浏览器负责，所以用户滚和自动滚走的是同一套计算' },
      { at: '为什么用 skewY', how: 'skewY 不改变布局、只在合成层里把元素斜切，配合 transform-origin: 50% 50% 看起来像整页被速度带歪' },
      { at: '模糊要给上限', how: '归一化后 clamp 到 -1 到 1，再乘最大倾斜角与最大模糊像素；不加限制时快速滚动会糊成一片' },
      { at: '用户优先', how: 'wheel / pointerdown / touchstart 时把自动滚动的恢复时间往后推 3.6 秒，用户停手才交还控制权' }
    ],
    params: [
      { key: 'tilt', label: '最大倾斜', min: 2, max: 12, step: 1, value: 7, unit: '°' },
      { key: 'blur', label: '最大模糊', min: 0, max: 6, step: 0.5, value: 2, unit: 'px' }
    ],
    load: () => import('../../effects/velocity-scroll.js')
  },
  {
    id: 'drag-sort',
    title: '拖拽排序',
    desc: '按住一行上下拖，其余行自动让位',
    tags: ['拖拽', '列表', '手势'],
    hint: '按住任意一行上下拖动，看其他行让位；松手落到新位置，也可聚焦行后按上下方向键',
    prompt: '做一个拖拽排序的列表：四行待办条目，每行有拖拽手柄、序号、标题和时间。按住任意一行上下拖动时，这一行直接跟着指针走（translateY），同时其他行按照「它要跨过哪些行」整体向上或向下平移一个行距，用 200ms 的 cubic-bezier(.2, .8, .2, 1) 做出让位动画；松手时被拖的行先平滑落到目标槽位，再把节点真正插入 DOM 新位置并清空所有 transform，清空时务必关掉过渡，否则会往回弹一次。用 pointer 事件和 setPointerCapture 保证指针划出列表也跟得上；每行还要支持键盘上下方向键换位，复用同一套让位与落位过渡，序号实时重排。降低动效偏好时直接换位，不做位移。',
    breakdown: [
      { at: '被拖的行跟着指针走', how: 'pointerdown 记下起点，pointermove 里写 transform: translateY(差值)；行本身用 position: relative + z-index 浮起来' },
      { at: '其余行自动让位', how: '按 (起始 top + 位移 - 首行 top) / 行距 四舍五入算出目标槽位；跨过的行整体平移 ±一个行距，进度条式的过渡交给 CSS transition' },
      { at: '松手落到新位置', how: '被拖行先过渡到目标槽位的偏移，动画结束后 insertBefore 到真实 DOM 位置，并把所有行的 transition 关掉再清 transform，避免二次回弹' },
      { at: '指针划出去也不能丢', how: 'setPointerCapture 把后续 move / up 事件锁定在这一行上，pointercancel 走同一套收尾逻辑' },
      { at: '键盘也能换位', how: '方向键按下后测算相邻行距离，先给中间行设置让位偏移，再给当前行加位移，结束后同样重排 DOM' }
    ],
    params: [
      { key: 'duration', label: '回位时长', min: 100, max: 500, step: 20, value: 200, unit: 'ms' }
    ],
    load: () => import('../../effects/drag-sort.js')
  },
  {
    id: 'swipe-actions',
    title: '滑动操作',
    desc: '左滑删除、右滑置顶，过半才吸附',
    tags: ['手势', '触屏', '列表'],
    hint: '在任意一行上左右拖动：滑过阈值松手吸附并露出按钮，没到阈值弹回；露出后可以点删除或置顶',
    prompt: '做一个移动端列表的滑动操作：三行文件条目，每一行前层是白色卡片，后面左右各藏一个操作按钮——左边是蓝色的置顶，右边是红色的删除。手指按住前层左右拖动时，前层用 translateX 跟手移动；拖过可露出宽度后不要硬停，多出来的部分只走 28%，形成橡皮筋阻尼。松手时按两个条件决定吸附到哪：位移超过露出宽度的 42%，或者甩动速度超过 0.55px/ms，就翻到对应一侧，否则弹回 0；同一时间只允许一行展开，打开新的自动收起旧的。露出后按钮可点击，点删除给这行加删除线并提示已删除，点置顶提示已置顶，然后收起。降低动效偏好时直接吸附不做过渡。',
    breakdown: [
      { at: '跟手但不硬停', how: '原始位移超出 ±露出宽度后，超出部分乘以 0.28 再叠加回上限，看起来像被橡皮筋拉住' },
      { at: '过半吸附还是翻面', how: '松手时综合位移比例与最近的滑动速度：位移过阈值或速度够快都翻到该侧，否则回弹到 0' },
      { at: '一次只开一行', how: '开始拖动某一行时先把其他行的 --x 归零，由 CSS 过渡负责收回' },
      { at: '按钮什么时候点得到', how: '按钮在前层后面，前层平移露出面积后按钮才可见；拖动交给前层用 setPointerCapture 绑定，不干扰按钮的 click' }
    ],
    params: [
      { key: 'threshold', label: '触发阈值', min: 20, max: 80, step: 1, value: 42, unit: '%' }
    ],
    load: () => import('../../effects/swipe-actions.js')
  },
  {
    id: 'bottom-sheet',
    title: '底部抽屉',
    desc: '拖拽把手，在收起 / 半开 / 全开间吸附',
    tags: ['手势', '弹层', '触屏'],
    hint: '拖住顶部把手或标题上下拉，松手吸附到最近一档；点 × 或底部完成直接收起，点遮罩回到半开',
    prompt: '做一个底部抽屉（Bottom Sheet）：底层是一张浅色的迷你页面，上面浮着遮罩与白色抽屉面板，面板高度约为容器的 88%，顶部有拖拽把手、标题和关闭按钮，内部是分享与导出的三个操作项和完成按钮。面板有三个停靠点：收起（translateY 等于面板高度）、半开（露出 46% 面板高度）、全开（translateY 为 0）。按住把手或标题拖动时去掉过渡、直接写 translateY 跟手，往上允许多拖一点点并做阻尼；松手后根据当前位置最接近哪一档，或甩动速度超过 0.5px/ms 就翻到相邻一档，用 380ms 的 cubic-bezier(.2, 0, 0, 1) 吸附。遮罩透明度随状态变化（半开 0.28、全开 0.5），未打开时页面左下角的打开按钮可见。演示会自动在半开与全开之间循环，用户一碰就暂停几秒。降低动效偏好时不做过渡与自动循环。',
    breakdown: [
      { at: '三个停靠点怎么算', how: '面板高度用 offsetHeight 实时量；收起 = H，半开 = H × (1 - 露出比例)，全开 = 0，写进一个 CSS 变量 --ty 由 transform 消费' },
      { at: '松手吸附到哪一档', how: '先看指针在最后 1 帧的速度，超过 0.5px/ms 就翻向下一档，否则取距离当前 translateY 最近的那一档' },
      { at: '拖动跟手与惯性', how: 'pointerdown 时去掉过渡，pointermove 直接把像素写进 --ty；往上的超出部分乘 0.32 做阻尼，避免一把拽出屏幕' },
      { at: '背景别抢戏', how: '遮罩单独一层，只改 opacity，全开时才允许点击；面板用 border-top 和向上投影与背景分离' }
    ],
    params: [
      { key: 'peek', label: '半开露出', min: 28, max: 70, step: 1, value: 46, unit: '%' },
      { key: 'duration', label: '吸附时长', min: 180, max: 700, step: 20, value: 380, unit: 'ms' }
    ],
    load: () => import('../../effects/bottom-sheet.js')
  },
  {
    id: 'slide-confirm',
    title: '滑动确认',
    desc: '拖满阈值才生效，不到就自动弹回',
    tags: ['手势', '反馈', '触屏'],
    hint: '按住圆钮一直拖到最右再松手；没拖满会自动弹回去，也可聚焦圆钮用方向键或 End',
    prompt: '做一个滑动确认控件：一条胶囊形轨道，里面是白色圆形手柄和淡蓝色进度填充，中间文案是「滑动确认删除」。按住手柄向右拖时，手柄 1:1 跟手、填充条跟着手柄宽度增长；拖过 92% 的阈值时，填充变红、文案切换成「松手即可删除」、手柄图标区域也变色，给出明确的「现在松手就执行」的信号。松手时如果没到阈值，用带一点过冲的 420ms 曲线弹回起点；到了阈值则进入已确认状态：填充变绿、文案变成「已确认 · 即将重置」、手柄换成对勾，锁定交互并在 1.9 秒后自动复位。空闲时手柄轻轻向右蹭一小段再回来，暗示可以拖。支持键盘：右方向键逐步推进、End 或 Enter 直接拉满。降低动效偏好时不做提示动画，状态切换不做过渡。',
    breakdown: [
      { at: '手柄与填充一起走', how: '每次移动把像素值写进 --x 给手柄，填充宽度写成 手柄位移 + 手柄宽度，两者总是一起变化' },
      { at: '阈值就绪要给信号', how: '比例超过阈值时给根节点加 is-armed 类，CSS 同时把填充变红、文案交叉淡入切换、手柄文字色变深' },
      { at: '未过半要弹回', how: '非拖动状态下手柄和填充都带 transition，用 cubic-bezier(.2, .8, .2, 1) 自然回弹' },
      { at: '确认后防重复', how: '进入 is-confirmed 后忽略指针事件，1.9 秒后定时复位，并清掉旧定时器' }
    ],
    params: [
      { key: 'threshold', label: '确认阈值', min: 60, max: 100, step: 1, value: 92, unit: '%' }
    ],
    load: () => import('../../effects/slide-confirm.js')
  },
  {
    id: 'view-transition',
    title: '视图转场',
    desc: 'startViewTransition 原生补间，圆形揭开新主题',
    tags: ['过渡', '原生', 'clip-path'],
    hint: '点预览区任意位置（或用键盘聚焦后按 Enter），深浅色主题会从你点的地方圆形揭开',
    prompt: '做一个用 View Transitions API 实现的深浅色主题切换：一张浅色面板里有太阳图形、标题「浅色模式」、说明和右上角的主题标签，点击面板任意位置后切换成深色主题（深墨蓝底、月亮、标题变「深色模式」）。切换时调用 document.startViewTransition，把 DOM 更新交给浏览器拍下新旧两帧并自动补间；为了让转场只发生在面板内部而不是整页，给面板设置一个唯一的 view-transition-name（每次挂载生成不同名字，避免同页重复导致转场被跳过），并在实例级样式里把根元素 root 的旧/新快照动画设为 none。新快照用 clip-path: circle() 从点击坐标开始揭开：圆心是点击点相对面板的坐标，半径从 0 长到「点击点到面板最远角的距离」，520ms、cubic-bezier(.2, .8, .2, 1)；旧快照静止留在底层。两次点击之间加锁防止打断；浏览器不支持或降低动效偏好时直接切换，不做圆形揭示。',
    breakdown: [
      { at: '名字必须唯一', how: '给每个实例生成 fx-vt-序号 作为 view-transition-name，并把对应伪元素规则写进一份独立的 <style> 里，卸载时一起移除，否则同页多个实例同名会让转场失效' },
      { at: '别让整页跟着闪', how: '把 ::view-transition-old(root) 与 new(root) 的动画设为 none，只保留具名面板自己那一组快照在动' },
      { at: '圆形揭开怎么算', how: '点击时取 clientX / clientY 减去面板 rect，得到圆心；半径取点击点到面板四个角里最远的距离，保证圆能盖满整个面板；坐标通过 CSS 变量传给伪元素的 clip-path' },
      { at: '新旧快照怎么叠', how: '旧快照 animation: none 且 opacity: 1 留在下面；新快照跑 circle(0) → circle(半径) 的关键帧，混合模式设回 normal，避免发灰' },
      { at: '优雅降级', how: '先判断 typeof document.startViewTransition === "function" 且未开启减弱动态效果，否则直接切换 data-theme' }
    ],
    params: [
      { key: 'duration', label: '转场时长', min: 220, max: 1000, step: 20, value: 520, unit: 'ms' }
    ],
    load: () => import('../../effects/view-transition.js')
  },
  {
    id: 'scroll-timeline',
    title: '滚动驱动动画',
    desc: 'animation-timeline 纯 CSS，滚动即进度',
    tags: ['滚动', '原生', 'CSS'],
    hint: '在演示区里滚动（也支持自动滚动）；卡片入场和顶部进度条全靠 CSS 滚动时间线，没有 scroll 监听',
    prompt: '做一个纯 CSS 的滚动驱动动画演示：一个可纵向滚动的容器，顶部是一条 3px 进度条，下面五张内容卡片。进度条绑定 animation-timeline: scroll(nearest block)，transform: scaleX(0) 到 1 跟着整个滚动进度线性走；每张卡片绑定 animation-timeline: view(block)，动画范围 animation-range: entry 0% cover 44%，让卡片从刚露头时就开始淡入并从下往上浮（默认 24px 偏移、轻微缩小），滚到大约覆盖四成时完全到位；关键帧里用 CSS 变量控制位移距离，方便外部调参。注意 animation 简写会把 animation-timeline 重置回 auto，必须把时间线声明写在简写之后。演示自带缓慢自动滚动用于预览，用户一旦滚轮、按住或触摸就暂停几秒还控制权；用 CSS.supports 检测浏览器是否支持 animation-timeline，不支持时改用 scroll 事件计算进度写 opacity 与 transform；降低动效偏好时卡片直接全部显示、进度条拉满、不自动滚动。',
    breakdown: [
      { at: '进度条怎么跟滚动走', how: '给元素写 animation-timeline: scroll(nearest block)，它就会用最近一层滚动容器的滚动位置当时间轴，从 0 到 1 均匀映射到整个滚动过程' },
      { at: '卡片按露头比例入场', how: 'animation-timeline: view(block) 以元素自身在滚动容器中的可见进度为时间轴；animation-range: entry 0% cover 44% 表示从进入视口到覆盖 44% 期间完成动画' },
      { at: '顺序不能写反', how: 'animation: 简写会重置 animation-timeline 为 auto，所以先写 animation 简写，再单独声明 animation-timeline 与 animation-range' },
      { at: '不写监听的兜底', how: 'CSS.supports("animation-timeline", "scroll()") 为假时给根节点加 is-fallback，用 rAF 里读 scrollTop 与 getBoundingClientRect 手算进度写到 style 上' },
      { at: '自动滚动别抢用户', how: '滚轮、pointerdown、touchstart 时把恢复自动滚动的时间往后推 3.2 秒；到底部后停一下再平滑回顶循环' }
    ],
    params: [
      { key: 'distance', label: '入场位移', min: 4, max: 60, step: 2, value: 24, unit: 'px' }
    ],
    load: () => import('../../effects/scroll-timeline.js')
  },
  {
    id: 'sticky-stack',
    title: '粘性堆叠',
    desc: 'position: sticky 逐张叠起来，不用 JS',
    tags: ['滚动', '原生', '布局'],
    hint: '在演示区里滚动，看四张卡片一张压一张叠上去；每一张的吸顶位置依次下移',
    prompt: '做一个纯 CSS 的粘性堆叠卡片：一个可纵向滚动的容器里放四张流程卡片（收集需求、动手做原型、找人试用、迭代上线），每张卡片高度约为容器的 60%，四边圆角带渐变底色与编号。每张卡片用 position: sticky 吸附，top 值写成「基础留白 + 序号 × 间距变量」，所以第一张吸在顶部后，第二张滚上来会把它压住，只露出上一张的一条标题边，第三、第四张依次往下叠，间距由参数控制（默认 12px）。容器底部留出足够的内边距，保证最后一张也能滚到它的吸附位置。演示自动按节奏滚到下一张的吸附点并循环，用户滚轮或按住时暂停几秒。降低动效偏好时关闭自动滚动，手动滚动仍然可用。',
    breakdown: [
      { at: '一张压一张的原理', how: '每张卡片 position: sticky 且 top 依次增大，后一张滚到自己的 top 时会盖住前一张，前面的卡片仍然吸附在略高的位置露出一条边' },
      { at: 'top 写成公式', how: 'top: calc(基础留白 + var(--i) × var(--off))，每张卡片只需要写一个序号变量，间距由根节点统一控制' },
      { at: '最后一张也要能吸住', how: '滚动容器底部留 26cqh 的内边距，否则最后一张没滚到 top 值滚动就到底了，叠不起来' },
      { at: '自动演示的落点', how: '用卡片 offsetTop 减去「基础 top + 序号 × 间距」作为 scrollTo 的目标，刚好让目标卡片吸住，不会多滚' }
    ],
    params: [
      { key: 'offset', label: '堆叠间距', min: 6, max: 20, step: 1, value: 12, unit: 'px' }
    ],
    load: () => import('../../effects/sticky-stack.js')
  },
  {
    id: 'blur-up',
    title: '模糊占位加载',
    desc: '先糊后清，先给预判图再淡入清晰的',
    tags: ['加载', '图片', '状态'],
    hint: '会自动循环模拟加载；点画面任意位置可立刻重播，看占位图如何变清晰',
    prompt: '做一个图片渐进加载（LQIP / BlurHash 思路）的效果：一张横向风景图（内联 SVG 生成山湖与星空，不用外部图片），底层是一块放大后的模糊色块占位，颜色取自画面主色（深蓝天空、暖黄太阳、深色山体），模拟 20px 级的低清缩略图放大；上层是清晰大图，初始 opacity 0、filter: blur(22px) saturate(1.2)、transform: scale(1.08)。模拟加载开始后，底部 3px 进度条从 0 匀速走到 100%，右上角状态胶囊显示「加载中 n%」；到 100% 后给清晰图加 is-loaded：模糊从 22px 过渡到 0、缩放回到 1、透明度淡入为 1，同时进度条淡出、状态变成绿色的「已就绪」。加载过程用 requestAnimationFrame 按时间推进，不用一堆 setTimeout；完成后停 2.8 秒自动重播一轮，点击画面也重播。降低动效偏好时直接显示清晰图，不跑进度与模糊过渡。',
    breakdown: [
      { at: '占位层怎么来', how: '不下载真实缩略图，直接用多层径向渐变画出色块并放大 1.12 倍、blur(12px)，得到一张「糊掉的预判图」' },
      { at: '清晰图怎么进场', how: '初始 blur(var(--blur))、scale(1.08)、opacity 0；加载完成加 is-loaded 后过渡到 blur(0)、scale(1)、opacity 1，模糊与缩放同时收束' },
      { at: '进度按时间推进', how: 'rAF 里用 (now - startAt) / delay 得到 0 到 1 的进度，写进 --p 控制进度条 scaleX 与文案，进度用 transform 不触发布局' },
      { at: '状态要分开显示', how: '右上角胶囊的等待/就绪两种状态用类切换背景色与圆点颜色，加载中圆点做呼吸脉冲，完成后停止动画' },
      { at: '零外链', how: '清晰图是运行时拼出的 SVG data URI，不依赖网络资源，离线也能演示' }
    ],
    params: [
      { key: 'blur', label: '最大模糊', min: 6, max: 36, step: 1, value: 22, unit: 'px' },
      { key: 'delay', label: '模拟加载时长', min: 600, max: 2800, step: 100, value: 1500, unit: 'ms' }
    ],
    load: () => import('../../effects/blur-up.js')
  },
  {
    id: 'undo-toast',
    title: '撤销 Toast',
    desc: '删了先给一条带倒计时的撤销',
    tags: ['反馈', '状态', '可访问性'],
    hint: '点「删除」看底部 Toast 与倒计时条；在倒计时结束前点「撤销」能把条目还原',
    prompt: '做一个带撤销的删除反馈（Undo Toast）：卡片里是两条文档记录和一个「删除《设计评审纪要》」按钮。点击删除时不要弹确认框，而是立刻把第一行条目高度收起并淡出，同时在底部滑入一条深色 Toast：「已删除《设计评审纪要》」，右侧一个「撤销」按钮，Toast 底边有一条 3px 的倒计时进度条在 5 秒内从满到空。5 秒内点撤销，条目重新展开、Toast 滑走、条目计数恢复；倒计时结束或什么都没做，则提交删除、Toast 淡出、计数保持减一。Toast 使用 role="status" 与 aria-live="polite"，让读屏也能听到结果。演示会自动循环「删除 → 停留 1.5 秒 → 自动撤销」；用户点过任何按钮就暂停自动演示 3 秒。降低动效偏好时不做滑入滑出与收起过渡，静态展示一条可撤销的提示后收起。',
    breakdown: [
      { at: '为什么不用确认框', how: '「先执行 + 可撤销」比「每次都问确定吗」更快也更少打断，删除用倒计时条把剩余时间可视化' },
      { at: '条目怎么收起', how: '每一行外面包一层固定高度（clamp + cqh）的槽位，加 is-gone 后 height 过渡到 0 并淡出，overflow: hidden 负责裁切，内容行高度写 100% 不参与收缩' },
      { at: '倒计时条怎么重置', how: '显示 Toast 前先移除 is-on、强制读一次 offsetWidth，再加回 is-on，CSS 动画就会从头播放；时长用 --dur 变量控制' },
      { at: '超时提交与撤销的竞态', how: '删除时存下一个提交定时器；点撤销、再次删除、卸载时都先 clearTimeout，防止旧定时器把已撤销的 Toast 又关掉' },
      { at: '自动演示让位给用户', how: '每次点击按钮写入 holdUntil = 当前时间 + 3.2 秒，循环逻辑发现还没到时间就只续期不执行' }
    ],
    params: [
      { key: 'duration', label: '撤销倒计时', min: 2000, max: 9000, step: 500, value: 5000, unit: 'ms' }
    ],
    load: () => import('../../effects/undo-toast.js')
  },
  {
    id: 'auto-height',
    title: '展开全文',
    desc: 'grid-template-rows 0fr→1fr 撑开自然高度',
    tags: ['过渡', '文字', '细节'],
    hint: '点「展开全文 / 收起」；不测量内容高度也能平滑展开，大舞台里还会多出一段延伸阅读',
    prompt: '做一个展开全文的高度过渡：一张文字卡片，先显示一段导语和「展开全文」按钮，按钮带一个向下的小箭头。点击后在下面平滑展开一段额外文字，再点收起时同样平滑地合拢；箭头随之旋转 180 度。关键是不能写死像素高度也不能测量内容高度：外层用 display: grid 且 grid-template-rows: 0fr，展开时改成 1fr，内层写 min-height: 0 与 overflow: hidden，这样行轨道会从 0 过渡到内容的自然高度，配合 420ms 的 cubic-bezier(.2, .8, .2, 1)。展开后的文字初始透明并略微上移，延迟到过渡走到大约 35% 时再淡入。按钮要同步 aria-expanded 与文案。卡片在大尺寸时额外显示一段拓展阅读，小尺寸时只留一段，避免溢出。演示会自动循环展开收起，用户点过按钮后暂停几秒。降低动效偏好时不做高度与文字过渡。',
    breakdown: [
      { at: '为什么不能用 height', how: 'height: auto 不是可插值的长度，直接写 transition 不会生效；写死像素又会在换行或字体变化时被裁掉' },
      { at: 'grid 行轨道解法', how: '父级 display: grid 且 template-rows: 0fr，内层 overflow: hidden + min-height: 0，0fr 到 1fr 过渡时会自动按内容自然高度计算终点' },
      { at: '文字晚一点亮', how: '展开后额外段落的 opacity 与 transform 过渡延迟写 calc(var(--dur) * .35)，等高度撑得差不多再出现' },
      { at: '大尺寸与小卡片的取舍', how: '用 @container (min-height: 300px) 在详情大舞台显示第二段，卡片里隐藏，字号与间距用 clamp + cqw 控制行数不溢出' },
      { at: '新的原生写法', how: '新版 Chrome 也可以对根节点设 interpolate-size: allow-keywords，再直接过渡 height: auto；这里用 grid 方案兼容面更广' }
    ],
    params: [
      { key: 'duration', label: '过渡时长', min: 180, max: 900, step: 20, value: 420, unit: 'ms' }
    ],
    load: () => import('../../effects/auto-height.js')
  },
  {
    id: 'svg-draw',
    title: '线稿绘制',
    desc: 'pathLength=1，路径自己一笔笔画出来',
    tags: ['SVG', '入场', '循环'],
    hint: '点击画面可重绘；线条会按顺序把火箭一笔笔勾出来',
    prompt: '做一个 SVG 线稿绘制动画：深墨蓝的点阵面板里，一个线框风格的火箭（机身、舷窗、左右尾翼、两层火焰、周围星点）。每个图形都加上 pathLength="1"，CSS 里把 stroke-dasharray 设为 1、stroke-dashoffset 设为 1，让它一开始完全「藏」在虚线上；播放时用关键帧把 dashoffset 过渡到 0，线段就会像笔一样沿着路径自己画出来。每个元素通过内联变量 --d 设置不同的延迟，按 序号 × 80ms 依次错开，单笔时长 1300ms、缓动 cubic-bezier(.3, .1, .2, 1)，不同部件用不同描边色（机身浅蓝、舷窗白色、尾翼亮蓝、火焰暖黄）。页面加载后自动画一遍，每隔约两秒自动重播，点击画面立刻重画。重播前要先移除动画类并强制回流，才会从头开始。降低动效偏好时不播放动画，所有线条直接完整显示。',
    breakdown: [
      { at: '为什么写 pathLength="1"', how: '它把任意长度的路径归一化成长度 1，dasharray 写 1 就刚好是一整条虚线，不同形状不需要分别测量真实长度' },
      { at: '线条怎么被一笔画出来', how: 'dashoffset 从 1 变到 0：偏移从整段变成 0 的过程就是虚线从起点往终点抹过去的过程；fill: none 保证只画线' },
      { at: '笔画怎么错峰', how: 'JS 按 DOM 顺序给每个元素写 --d = 序号 × 错峰间隔，CSS 里 animation-delay: var(--d)；每个元素同时开始但延迟不同' },
      { at: '怎么重播', how: '移除 is-draw、读一次 offsetWidth 强制回流、再加回 is-draw，动画从头开始；点击与定时循环共用这个函数' },
      { at: '纯 CSS 就够了', how: '所有元素都是普通 path / circle，统一用 .fx-draw__el 类控制 dash 与动画，SVG 本身没有 SMIL 或 JS 逐帧计算' }
    ],
    params: [
      { key: 'duration', label: '单笔时长', min: 500, max: 2600, step: 100, value: 1300, unit: 'ms' },
      { key: 'gap', label: '笔画错峰', min: 0, max: 200, step: 10, value: 80, unit: 'ms' }
    ],
    load: () => import('../../effects/svg-draw.js')
  },
  {
    id: 'compare-slider',
    title: '图片对比滑块',
    desc: '拖动手柄改 clip-path，前后两版一秒对照',
    tags: ['手势', 'clip-path', '图片'],
    hint: '按住左右拖动画面（或聚焦圆柄按方向键），左边是线框稿、右边是渲染成品',
    prompt: '做一个前后对比滑块：同一块区域叠放两层画面，底层 BEFORE 是浅灰蓝的低饱和线框稿（虚线方框与网格纸底），上层 AFTER 是渲染完成的蓝色主视觉（深蓝渐变大背景、暖黄太阳、带高光的球体、底部暗角）。上层用 clip-path: inset(0 0 0 var(--pos)) 裁切，只露出右侧；一根 2px 白色分割线固定在 left: var(--pos) 的位置，中间压一个带左右箭头的圆形手柄。指针在任意位置按下并左右拖动时，把指针横坐标换算成容器百分比写进 --pos，两层画面随手移动；空闲时手柄在 52% 附近做 ±10% 的缓慢正弦摆动，用户一碰就暂停 2.8 秒。手柄是 role="slider" 的按钮，可聚焦并用左右方向键、Shift 加速、Home / End 调整位置。降低动效偏好时不做自动摆动，但拖动与键盘仍可用。',
    breakdown: [
      { at: '对比效果只靠一行裁切', how: '上层图层写 clip-path: inset(0 0 0 var(--pos))，左边被裁掉、右边露出；--pos 同时驱动分割线的 left，两者必然对齐' },
      { at: '指针位置换算', how: 'pointerdown / pointermove 时用 (clientX - 容器 left) / 容器宽度 得到 0 到 1，乘 100 写进 --pos，夹在 0 到 100 之间' },
      { at: '指针捕获与触摸', how: '根节点 setPointerCapture，pointermove / up 都绑在根上；容器设 touch-action: none，避免移动端横向拖动被浏览器当成滚动' },
      { at: '自动摆动', how: 'rAF 里用 基准位置 + sin(时间 / 1100) × 摆动幅度 更新 --pos；用户按下、键盘调整时写 holdUntil 暂停' },
      { at: '可访问性', how: '圆形手柄是可聚焦 button，带 role="slider"、aria-valuenow 与 aria-valuetext，方向键每次 4%、Shift 为 10%' }
    ],
    params: [
      { key: 'split', label: '初始位置', min: 20, max: 80, step: 1, value: 52, unit: '%' },
      { key: 'range', label: '自动摆动幅度', min: 0, max: 24, step: 1, value: 10, unit: '%' }
    ],
    load: () => import('../../effects/compare-slider.js')
  },
  {
    id: 'command-palette',
    title: '命令面板',
    desc: '⌘K 唤起，输入即筛，方向键回车执行',
    tags: ['键盘', '可访问性', '反馈'],
    hint: '鼠标移到预览区按 Ctrl / ⌘ + K，或直接点右上角的「⌘K 命令面板」按钮',
    prompt: '做一个命令面板（Command Palette）：底层是一张模拟工作台的小卡片，右上角有一个显示「⌘K 命令面板」的按钮；遮罩之上居中弹出白色圆角面板，顶部是搜索输入框与 Esc 提示，中间是五条命令（新建提示词、切换主题、导出 CSS 代码、打开最近文件、打开设置）带图标与快捷键，底部是键盘操作提示。鼠标移到卡片上或焦点在卡片内时按 Ctrl / ⌘ + K 打开面板并聚焦输入框；输入文字即时按名称筛选，没有匹配时显示空提示；方向键在可见命令间循环高亮并滚动到可见，鼠标悬停也同步高亮；回车或点击执行当前命令，关闭面板并在底部显示「已执行：xxx」两秒；Esc 或点遮罩关闭。打开时把输入清空、列表恢复全部。全局键盘监听只在悬停、聚焦或面板已打开时响应，避免抢走整个页面的快捷键。演示会自动开合循环，用户一操作就暂停几秒。降低动效偏好时面板直接显示隐藏，不做缩放过渡。',
    breakdown: [
      { at: '筛选怎么做', how: 'input 事件里拿小写关键词匹配每条命令的 label，不匹配的直接给 hidden 属性隐藏；列表容器里放一条空状态提示，按可见数量切换 hidden' },
      { at: '高亮项怎么循环', how: '维护只在可见项之间的 active 下标，ArrowUp / ArrowDown 对可见数量取模，给当前项加 is-active 并 scrollIntoView({ block: "nearest" })' },
      { at: '快捷键别抢全局', how: 'document 的 keydown 里先判断 wrap.matches(":hover")、wrap.contains(activeElement) 或面板已打开，三者都不满足就放行，页面其它地方的快捷键不受影响' },
      { at: '打开前要重置', how: 'show 里清空输入值、调用一次 filter("") 恢复全部命令并把高亮归零，再用 requestAnimationFrame 等面板出来后再 focus，避免滚动位置跳动' },
      { at: '自动演示与用户让位', how: '循环每 3.2 秒切换一次开合；输入、点击、快捷键都会写入 holdUntil 延后自动操作，避免打断用户输入' }
    ],
    params: [],
    load: () => import('../../effects/command-palette.js')
  },
  {
    id: 'scrollspy',
    title: '滚动监听目录',
    desc: '滚动位置驱动目录高亮，点章节平滑跳转',
    tags: ['滚动', '导航', '细节'],
    hint: '拖动右侧内容滚动，左侧目录的高亮与竖条会跟着走；点左侧章节可以直接跳过去',
    prompt: '做一个滚动监听目录（Scrollspy）：左边是四个章节按钮（概览、动效、交互、交付）和一条会滑动的蓝色竖条，右边是可滚动的四段内容，每一段约占一屏高。滚动右侧内容时，用 scrollTop 加上容器高度的 35% 作为激活线，从上往下找出最后一个顶部越过这条线的章节，给它加高亮并把竖条平移到对应按钮的位置，高亮变化和竖条移动都带 300ms 左右的过渡。滚到底部时强制高亮最后一节，避免最后一节永远差一点。点击目录按钮时用 scrollTo 滚到该章节的 offsetTop 减去顶部留白的位置——效果等价于给锚点加 scroll-margin-top，防止被吸顶栏挡住。滚动事件用 requestAnimationFrame 合并，一帧最多算一次；用 ResizeObserver 在尺寸变化时重新计算。演示会自动按节奏逐节往下滚并循环，用户滚轮或按住时暂停几秒。降低动效偏好时跳转不用平滑滚动也不做自动演示。',
    breakdown: [
      { at: '当前章节怎么算', how: '不用 IntersectionObserver 也能算准：激活线 = scrollTop + clientHeight × 0.35，遍历各段 offsetTop，取最后一个小于等于激活线的序号' },
      { at: '滚到底为什么特判', how: '最后一段的顶部可能永远到不了激活线，滚动到底时直接高亮最后一节，否则底部会一直亮着倒数第二节' },
      { at: '竖条怎么滑', how: '竖条绝对定位在目录容器左侧，只改 transform: translateY，目标 y 由目标按钮的 offsetTop 与高度算出，交给 transition 过渡' },
      { at: '锚点跳转的吸顶问题', how: '点击目录时用 scrollTo({ top: 章节 offsetTop - 留白, behavior: "smooth" })；相当于 CSS 的 scroll-margin-top，不用手动补偿吸顶栏高度' },
      { at: '滚动回调节流', how: 'scroll 事件里只做一次 rAF 调度，帧内重复触发直接返回，避免每帧多次读取布局属性' }
    ],
    params: [
      { key: 'ratio', label: '激活线位置', min: 15, max: 65, step: 1, value: 35, unit: '%' }
    ],
    load: () => import('../../effects/scrollspy.js')
  },
  {
    id: 'range-dual',
    title: '双向范围滑块',
    desc: '一个轨道两个手柄，带最小间隔和直方图联动',
    tags: ['表单', '手势', '键盘'],
    hint: '拖动两个圆钮改价格区间，或者聚焦圆钮后用方向键微调（Shift 加速）',
    prompt: '做一个双向范围滑块选价格区间：顶部左侧是等宽小字标签，右侧显示「¥最低 – ¥最高」；中间是一排 14 根柱子的迷你直方图，再下面是轨道、填充条与两个圆形手柄。两个手柄各自跟手：最低价手柄限制在 0 到 最高价 - 最小间隔 之间，最高价手柄限制在 最低价 + 最小间隔 到 1000 之间，拖动时实时更新填充条的 left / width 与价格文案，同时把 14 根柱子按柱子中心值是否落在区间内切换高亮，区间外的变灰。数值按步长 10 取整。两个手柄都是 role="slider" 的按钮，Tab 可聚焦，左右方向键每次走一个步长、按住 Shift 走 5 倍，Home / End 跳到可达边界，并同步 aria-valuemin / aria-valuemax / aria-valuenow。演示会自动让区间缓慢呼吸变化，用户一拖或一按键就暂停 3.2 秒。降低动效偏好时不自动变化、不加过渡。',
    breakdown: [
      { at: '两个手柄如何不打架', how: '拖动时分别 clamp：min 手柄最大只能到 hi - gap，max 手柄最小只能到 lo + gap；键盘操作同理，改完立刻重新计算对方的 aria 边界' },
      { at: '一条轨道两个位置', how: '手柄用 left: 百分比绝对定位；填充条 left 取最低百分比、width 取两者之差；百分比直接用 值 / 1000' },
      { at: '直方图怎么跟着亮', how: '每根柱子的中心值 = (序号 + 0.5) / 柱数 × 最大值；在区间内就给 is-in 类，CSS 切换渐变色与 scaleY' },
      { at: '拖动跟手', how: 'pointerdown 时 setPointerCapture，pointermove 里用 (clientX - 轨道 left) / 轨道宽度 换算成 0 到 1000 的数值，再按步长取整' },
      { at: '自动演示与用户优先', how: 'rAF 里用两条不同频率的正弦分别驱动最低与最高价，并保证间隔不小于 gap；任何 pointerdown 或 keydown 都写 holdUntil 暂停自动值' }
    ],
    params: [
      { key: 'gap', label: '最小间隔', min: 0, max: 300, step: 10, value: 80, unit: '' }
    ],
    load: () => import('../../effects/range-dual.js')
  }
];
