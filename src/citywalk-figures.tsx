import './citywalk-figures.css'

const cityAxisNodes = [
  { name: '钟鼓楼', role: '北端报时地标' },
  { name: '景山', role: '皇家园林' },
  { name: '故宫', role: '宫城与宫殿群' },
  { name: '天安门', role: '皇城门户' },
  { name: '正阳门', role: '内城南门' },
  { name: '永定门', role: '外城南门' },
] as const

function CityAxisFigure() {
  return (
    <figure className="citywalk-figure citywalk-axis-figure">
      <div className="citywalk-figure-bearing"><span>北</span><span>从城市报时地标向南看</span></div>
      <ol className="citywalk-axis-nodes" aria-label="北京中轴线部分地点，按由北向南的次序排列">
        {cityAxisNodes.map(node => (
          <li key={node.name}>
            <strong>{node.name}</strong><span>{node.role}</span>
          </li>
        ))}
      </ol>
      <div className="citywalk-figure-bearing"><span>南</span></div>
      <figcaption>北京中轴线节选。节点间距仅为排版，图中列出用于理解城市尺度的六处地点。</figcaption>
    </figure>
  )
}

function HutongCourtyardFigure() {
  return (
    <figure className="citywalk-figure citywalk-plan-figure">
      <svg viewBox="0 0 360 310" role="img" aria-label="一种四合院组合示意。北面为正房，两侧为厢房，南面为倒座房。由南侧胡同经门楼、影壁和前院，经过垂花门进入内院。门前两侧有门墩。">
        <g className="citywalk-figure-outline">
          <path d="M47 50h246v214h-15m-33 0H47V50" />
          <path d="M47 193h111m38 0h97" />
          <path d="M37 276h266m-266 29h266" />
        </g>
        <g className="citywalk-plan-building">
          <path d="M109 65h123v33H109ZM66 117h36v60H66Zm174 0h36v60h-36Zm-168 99h140v30H72Z" />
          <path d="M158 187h38v12h-38Zm87 68h33v10h-33z" />
        </g>
        <path className="citywalk-figure-walkway" d="M261 291v-57l-25-29h-59v-54" />
        <path className="citywalk-figure-outline" d="M246 215h30" />
        <g className="citywalk-figure-marker">
          <circle cx="248" cy="271" r="3" /><circle cx="275" cy="271" r="3" />
        </g>
        <g className="citywalk-figure-outline">
          <path d="M276 215h31m-27 43h27m-28 13h28" />
          <path d="M141 200l15-7" />
          <path d="M47 37V19m-4 4 4-4 4 4" />
        </g>
        <g className="citywalk-figure-text" textAnchor="middle">
          <text x="170" y="86">正房</text>
          <text x="84" y="145"><tspan x="84">西</tspan><tspan x="84" dy="14">厢房</tspan></text>
          <text x="258" y="145"><tspan x="258">东</tspan><tspan x="258" dy="14">厢房</tspan></text>
          <text x="128" y="235">倒座房</text>
          <text x="181" y="135">内院</text>
          <text x="222" y="209">前院</text>
          <text x="157" y="296">胡同 · 公共街巷</text>
        </g>
        <g className="citywalk-figure-text citywalk-figure-annotation">
          <text x="59" y="28">北</text>
          <text x="111" y="208">垂花门</text>
          <text x="311" y="219">影壁</text>
          <text x="311" y="262">门楼</text>
          <text x="311" y="276">门墩</text>
        </g>
      </svg>
      <figcaption>一种四合院组合示意，虚线表示院内空间序列。门的位置、院落进数与配房会随地块、年代和使用情形变化。现场可从公共胡同观察院墙和入口。</figcaption>
    </figure>
  )
}

function ShichahaiWaterFigure() {
  return (
    <figure className="citywalk-figure citywalk-water-figure">
      <svg viewBox="0 0 358 159" role="img" aria-label="什刹海相邻水域依次为西海、后海、前海。银锭桥在后海和前海之间。">
        <path className="citywalk-water-connector" d="M54 62h250" />
        <g className="citywalk-water-fill">
          <path d="M19 64c0-19 13-34 36-34s43 15 43 35S77 95 54 95 19 83 19 64Z" />
          <path d="M113 58c4-20 23-36 53-34 34 2 63 16 65 36 2 23-28 39-61 39s-62-17-57-41Z" />
          <path d="M253 59c5-18 23-28 45-25 21 4 40 13 40 32s-19 29-44 28c-26-2-47-18-41-35Z" />
        </g>
        <g className="citywalk-water-ripples">
          <path d="M33 76q8-3 16 0t16 0m66 3q8-3 16 0t16 0 16 0m95-2q8-3 16 0t16 0" />
        </g>
        <g className="citywalk-figure-text" textAnchor="middle">
          <text x="58" y="64">西海</text>
          <text x="173" y="64">后海</text>
          <text x="296" y="64">前海</text>
        </g>
        <g className="citywalk-figure-outline">
          <path d="M238 55q4-7 8 0m-8 14q4-7 8 0m-4 2v39" />
        </g>
        <text className="citywalk-figure-text citywalk-figure-annotation" x="242" y="130" textAnchor="middle">银锭桥</text>
      </svg>
      <figcaption>水域关系示意。连线表示相邻关系，沿岸步行以公共道路与现场提示为准。</figcaption>
    </figure>
  )
}

function BiyongFigure() {
  return (
    <figure className="citywalk-figure citywalk-plan-figure">
      <svg viewBox="0 0 360 264" role="img" aria-label="辟雍平面关系示意。方形殿宇位于环形水池中央，四向桥梁跨池连接岸边与中心建筑，南北和东西轴线交于殿宇中心。">
        <path className="citywalk-figure-outline" d="M58 21h220v220H58Z" />
        <circle className="citywalk-water-fill" cx="168" cy="131" r="91" />
        <circle className="citywalk-plan-platform" cx="168" cy="131" r="49" />
        <path className="citywalk-plan-bridge" d="M161 38h14v47h-14zM161 177h14v47h-14zM75 124h47v14H75zM214 124h47v14h-47z" />
        <path className="citywalk-figure-walkway" d="M168 25v212M62 131h212" />
        <path className="citywalk-plan-building" d="M140 103h56v56h-56Z" />
        <path className="citywalk-figure-outline" d="M215 82h76m-54 51h54m-94 18 40 18h54" />
        <text className="citywalk-figure-text" x="168" y="137" textAnchor="middle">辟雍</text>
        <g className="citywalk-figure-text citywalk-figure-annotation">
          <text x="295" y="86">环形水池</text>
          <text x="295" y="137">跨池石桥</text>
          <text x="295" y="174">中心殿宇</text>
        </g>
      </svg>
      <figcaption>辟雍空间关系示意。沿中轴接近时，可对照桥、环池和中心建筑的层次。</figcaption>
    </figure>
  )
}

const topicFigures: Partial<Record<string, () => React.JSX.Element>> = {
  'central-axis': CityAxisFigure,
  'hutong-courtyard': HutongCourtyardFigure,
  'shichahai-waterways': ShichahaiWaterFigure,
  biyong: BiyongFigure,
}

export function CitywalkTopicFigure({ topicId }: { topicId: string }) {
  const Figure = topicFigures[topicId]
  return Figure ? <Figure /> : null
}
