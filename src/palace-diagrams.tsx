import './palace-diagrams.css'

const roofForms = [
  {
    name: '庑殿顶',
    building: '太和殿',
    note: '正脊两端各有两条斜脊落向屋角，侧面也是斜坡。',
    outline: <>
      <path className="palace-diagram-wash" d="M155 18l48 32-36 17z" />
      <path d="M70 18h85l48 32-36 17H16z" />
      <path className="palace-diagram-accent" d="M70 18h85l12 49" />
      <path d="M37 67l-9 12-13 8h153l36-17-11-15M166 68l2 19M39 87v15m32-15v15m32-15v15m32-15v15m22-15v15m25-22v17m13-23v17M30 102h133l39-17" />
    </>,
  },
  {
    name: '歇山顶',
    building: '保和殿',
    note: '侧面上段有三角形山花，下段仍有屋坡。',
    outline: <>
      <path d="M66 17h100l24 18 20 15-37 17H14l32-30z" />
      <path d="M46 37h102l25 30M166 17l-18 20 42-2M190 35l20 15" />
      <path className="palace-diagram-wash" d="M166 17l-18 20 42-2z" />
      <path className="palace-diagram-accent" d="M166 17l-18 20 42-2z" />
      <path d="M38 67l-9 12-13 8h158l36-17-11-15M173 68l1 19M40 87v15m32-15v15m32-15v15m32-15v15m26-15v15m26-22v17m13-23v17M31 102h137l40-17" />
    </>,
  },
  {
    name: '攒尖顶',
    building: '中和殿',
    note: '屋脊向上汇到同一个尖顶。四角攒尖顶没有一字正脊。',
    outline: <>
      <path className="palace-diagram-wash" d="M112 14q6 25 44 56l40-19Q162 49 112 14z" />
      <path d="M112 14Q84 54 40 70q59 5 116 0l40-19Q162 49 112 14z" />
      <path className="palace-diagram-accent" d="M112 14q6 25 44 56M112 14V8" />
      <path d="M55 73v25m37-25v25m44-25v25m19-27v26m23-36v25M49 98h108l30-14" />
    </>,
  },
]

const axisStops = [
  {
    zone: '皇城入口',
    name: '午门',
    note: '城台与翼楼围合入口，过门洞后视野打开。',
    plan: <path d="M11 10v26h27V16h10v20h27V10H64v14H22V10z" />,
  },
  {
    zone: '礼仪序列',
    name: '内金水桥 · 太和门',
    note: '河道横贯广场，桥、门与院落引向外朝。',
    plan: <><path d="M9 17q13-7 24-2t23 0 21 2M9 23q13-7 24-2t23 0 21 2M24 13v13m9-16v14m10-15v15m10-15v14m9-11v13" /><path d="M23 33h40v9H23z" /></>,
  },
  {
    zone: '外朝',
    name: '太和殿 · 中和殿 · 保和殿',
    note: '三座殿沿轴递进，共用台基，服务国家礼仪。',
    plan: <><path d="M19 8h48v37H19z" /><path className="palace-diagram-accent" d="M23 13h40v7H23zM37 24h12v6H37zM28 34h30v6H28z" /></>,
  },
  {
    zone: '外朝与内廷交界',
    name: '乾清门',
    note: '通过这道门，从外朝进入内廷。',
    plan: <path d="M9 26h68M27 18h32v15H27zM34 22h18v7H34z" />,
  },
  {
    zone: '内廷',
    name: '乾清宫 · 交泰殿 · 坤宁宫',
    note: '沿轴的后三宫与两侧院落共同组成宫廷生活空间。',
    plan: <><path d="M8 14h12v24H8zM66 14h12v24H66z" /><path className="palace-diagram-accent" d="M25 10h36v8H25zM37 22h12v7H37zM25 33h36v8H25z" /></>,
  },
  {
    zone: '园林与北门',
    name: '御花园 · 神武门',
    note: '从殿堂转入有亭台与古树的园林，再由北门出宫。',
    plan: <><path d="M13 12q3-4 6 0t6 0m36 0q3-4 6 0t6 0M17 22l7-6 7 6-7 6zM55 22l7-6 7 6-7 6z" /><path d="M23 34h40v9H23z" /></>,
  },
]

export function RoofTypesDiagram() {
  return (
    <figure className="palace-diagram palace-roofs">
      <ul className="palace-roof-forms" aria-label="故宫外朝三大殿的屋顶对照">
        {roofForms.map(form => (
          <li key={form.name}>
            <svg viewBox="0 0 224 110" aria-hidden="true" focusable="false">{form.outline}</svg>
            <div>
              <p className="palace-diagram-label">{form.name}<span>{form.building}</span></p>
              <p>{form.note}</p>
            </div>
          </li>
        ))}
      </ul>
      <figcaption>建筑形制示意。单檐有一层檐口，太和殿和保和殿的重檐都有上下两层。</figcaption>
    </figure>
  )
}

export function AxisDiagram() {
  return (
    <figure className="palace-diagram palace-axis">
      <div className="palace-axis-bearing"><span>南</span> 从午门入宫</div>
      <ol className="palace-axis-stops" aria-label="故宫中轴线各空间由南向北的顺序">
        {axisStops.map(stop => (
          <li key={stop.name}>
            <svg viewBox="0 0 86 52" aria-hidden="true" focusable="false">{stop.plan}</svg>
            <div>
              <p className="palace-axis-zone">{stop.zone}</p>
              <p className="palace-diagram-label">{stop.name}</p>
              <p>{stop.note}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="palace-axis-bearing"><span>北</span> 由神武门离开</div>
      <figcaption>示意图按游览顺序排列，只表达建筑次序与功能关系。</figcaption>
    </figure>
  )
}
