import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { palaceVisit } from './itinerary-data'
import { AxisDiagram, RoofTypesDiagram } from './palace-diagrams'
import { architectureTopics, hallComparison, optionalAreas, palaceBuildings, palaceChapters, type PalaceBuilding, type PalaceSource } from './palace-guide-data'
import { palaceDetailPhotos, palacePhotos, type PalacePhoto } from './palace-guide-images'
import { PlaceMapLink } from './places'
import { placeById } from './places-data'
import type { PalaceProgress } from './state'
import { Disclosure, Kicker } from './ui'
import './palace-guide.css'

type UpdateProgress = (change: (previous: PalaceProgress) => PalaceProgress) => void

const shortcuts = [
  { id: 'meridian-gate', label: '午门' },
  { id: 'hall-of-supreme-harmony', label: '外朝三大殿' },
  { id: 'palace-of-heavenly-purity', label: '内廷后三宫' },
  { id: 'imperial-garden', label: '御花园' },
  { id: 'gate-of-divine-prowess', label: '神武门' },
]

const buildingDetailPhotoIds: Record<string, string[]> = {
  'hall-of-supreme-harmony': ['supreme-harmony-side', 'supreme-harmony-roof', 'supreme-harmony-platform'],
  'hall-of-preserving-harmony': ['preserving-harmony-carving'],
  'gate-of-heavenly-purity': ['heavenly-purity-gate-painting'],
  'palace-of-heavenly-purity': ['heavenly-purity-plaque'],
}

function buildingDetailPhotos(id: string) {
  return (buildingDetailPhotoIds[id] ?? []).map(photoId => palaceDetailPhotos[photoId]).filter(Boolean)
}

function Photo({ photo }: { photo: PalacePhoto }) {
  return <figure className="palace-photo">
    <img src={`${import.meta.env.BASE_URL}${photo.src}`} width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" />
    <figcaption>
      <span>{photo.caption}</span>
      <span><a href={photo.sourceUrl} target="_blank" rel="noreferrer">{photo.author}</a> · <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a></span>
    </figcaption>
  </figure>
}

function Sources({ references }: { references: readonly PalaceSource[] }) {
  if (!references.length) return null
  return <p className="palace-sources"><span>资料</span>{references.map(source =>
    <a href={source.url} key={source.url} target="_blank" rel="noreferrer">{source.label}<ArrowUpRight size={12} aria-hidden="true" /></a>
  )}</p>
}

function StopDetail({ building }: { building: PalaceBuilding }) {
  return <>
    <p>{building.historicalFunction}</p>
    <ul>{building.architectureFeatures.map(feature => <li key={feature}>{feature}</li>)}</ul>
    <Sources references={building.sourceReferences} />
  </>
}

function RouteGuide({ progress, onSelect, onOpen }: {
  progress: PalaceProgress; onSelect: (id: string) => void; onOpen: (element: HTMLDetailsElement | null) => void
}) {
  return <aside className="palace-route-panel">
    <nav aria-label="故宫路线索引">
      <Kicker>南往北</Kicker>
      <h2>路线索引</h2>
      <div className="palace-shortcuts">
        {shortcuts.map(stop => <button key={stop.id} type="button" onClick={() => onSelect(stop.id)} aria-current={progress.currentId === stop.id ? 'step' : undefined}>
          {stop.label}<ChevronRight size={15} aria-hidden="true" />
        </button>)}
      </div>
      <details ref={onOpen} className="palace-all-stops">
        <summary>完整中轴线 <ChevronDown size={17} aria-hidden="true" /></summary>
        <ol>
          {palaceBuildings.map(building => <li key={building.id}>
            <button type="button" onClick={() => onSelect(building.id)} aria-current={progress.currentId === building.id ? 'step' : undefined}>
              <span>{String(building.order).padStart(2, '0')}</span>
              {building.name}
              {progress.visited[building.id] && <span className="palace-route-visited" aria-label="已游览"><Check size={15} aria-hidden="true" /></span>}
            </button>
          </li>)}
        </ol>
      </details>
    </nav>
    <p className="palace-route-note">当前位置随手动选站更新，游览记录保存在当前浏览器。</p>
  </aside>
}

function ExitPlans() {
  const lunch = placeById.get('yuhuatai')
  const park = placeById.get('jingshan')
  return <div className="palace-exit-plans">
    <h3>离开神武门后</h3>
    <dl>
      <div><dt>直接去玉华台</dt><dd>神武门出宫后打车去裕中西里店，预计 16:00 到。{lunch && <PlaceMapLink place={lunch} />}</dd></div>
      <div><dt>景山公园 <small>可选</small></dt><dd>14:45 前出宫、体力充足再去。风大或上车点较远就跳过。{park && <PlaceMapLink place={park} />}</dd></div>
      <div><dt>按体力调整</dt><dd>需要休息时，缩减后续游览，按实际情况调整午餐与休息节奏。</dd></div>
    </dl>
  </div>
}

function LiveStop({ building, progress, onSelect, update, jumpToExtensions }: {
  building: PalaceBuilding; progress: PalaceProgress; onSelect: (id: string) => void; update: UpdateProgress
  jumpToExtensions: () => void
}) {
  const chapter = palaceChapters.find(chapter => chapter.id === building.chapterId)
  const previous = palaceBuildings[palaceBuildings.indexOf(building) - 1]
  const next = palaceBuildings.find(stop => stop.id === building.nextBuildingId)
  const remaining = palaceBuildings.filter(stop => !progress.visited[stop.id]).length
  const visited = !!progress.visited[building.id]
  const galleries = building.id === 'hall-of-preserving-harmony' ? optionalAreas.filter(area =>
    (area.id === 'clock-gallery' || area.id === 'treasure-gallery') && progress.optionalChoices[area.id] === 'selected'
  ) : []
  const photo = palacePhotos[building.id]

  return <article className="palace-live-stop">
    <header className="palace-scene" key={`scene-${building.id}`}>
      {photo && <img src={import.meta.env.BASE_URL + photo.src} width={photo.width} height={photo.height} alt={photo.alt} />}
      <div className="palace-scene-caption">
        <p>{String(building.order).padStart(2, '0')} / {palaceBuildings.length}　{chapter?.title}</p>
        <h2 id="palace-current" tabIndex={-1}>{building.name}</h2>
        <span>{building.suggestedDuration}</span>
      </div>
    </header>
    <div className="palace-scene-meta">
      <span aria-live="polite">{building.priority} · 已游览 {palaceBuildings.length - remaining} 站</span>
      {photo && <span><a href={photo.sourceUrl} target="_blank" rel="noreferrer">{photo.author}</a> · <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a></span>}
    </div>
    <p className="palace-stop-summary">{building.summary}</p>
    <div className="palace-look">
      <h3>现场看什么</h3>
      <ul>{building.observationPoints.map(point => <li key={point}>{point}</li>)}</ul>
    </div>
    {galleries.length > 0 && <div className="palace-detour">
      <strong>向东走 · {galleries.map(area => area.name).join(' → ')}</strong>
      <p>约 13:00 离开保和殿，按现场标识向东。争取 14:40 结束看展，沿开放路线去御花园，15:30 从神武门出宫。</p>
      <button type="button" className="text-link" onClick={() => onSelect('imperial-garden')}>看完展去御花园 <ArrowRight size={15} /></button>
      <button type="button" className="text-link" onClick={jumpToExtensions}>查看展馆安排 <ArrowDown size={15} /></button>
    </div>}
    {next ? <div className="palace-next-stop">
      <span>{galleries.length ? '有余力再去' : '下一站'}</span><div><strong>{next.name}</strong><p>{galleries.length ? '若看展后时间充裕，可回乾清门看内廷。' : building.nextRelation}</p></div>
    </div> : <ExitPlans />}
    <div className="palace-stop-actions">
      <button className="outline-button" type="button" disabled={!previous} onClick={() => onSelect(previous.id)}>
        <ArrowLeft size={16} aria-hidden="true" />上一站
      </button>
      <button className="outline-button palace-visited-button" type="button" aria-pressed={visited} onClick={() => update(old => ({
        ...old, visited: { ...old.visited, [building.id]: !old.visited[building.id] },
      }))}>
        <Check size={16} aria-hidden="true" />{visited ? '已游览' : '标记已游览'}
      </button>
      {next ? <button className="solid-button" type="button" onClick={() => onSelect(next.id)}>
        下一站<ArrowRight size={16} aria-hidden="true" />
      </button> : <a className="solid-button" href="#itinerary/day-03">返回行程<ArrowRight size={16} aria-hidden="true" /></a>}
    </div>
    {!galleries.length && <div className="palace-quick-actions">
      <button className="text-link" type="button" onClick={jumpToExtensions}>两馆与延伸 <ArrowDown size={15} aria-hidden="true" /></button>
    </div>}
    <Disclosure key={building.id} title="历史、建筑与开放情况">
      <p>{building.openingStatus}</p>
      <StopDetail building={building} />
      {photo && <p>{photo.caption}</p>}
      {buildingDetailPhotos(building.id).map(detail => <Photo key={detail.src} photo={detail} />)}
    </Disclosure>
  </article>
}

function HallComparison() {
  return <table className="palace-hall-table">
    <caption>三大殿对照</caption>
    <thead><tr><th scope="col">建筑</th><th scope="col">主要功能</th><th scope="col">屋顶</th></tr></thead>
    <tbody>{hallComparison.map(hall => <tr key={hall.name}><th scope="row">{hall.name}</th><td>{hall.function}</td><td>{hall.roof}</td></tr>)}</tbody>
  </table>
}

function focusSection(id: string) {
  const section = document.getElementById(id)
  section?.focus({ preventScroll: true })
  section?.scrollIntoView()
}

function ReadingGuide({ onSelect }: { onSelect: (id: string) => void }) {
  const cover = palacePhotos['hall-of-supreme-harmony'] ?? palacePhotos['meridian-gate']
  const topicPhotos: Record<string, PalacePhoto | undefined> = {
    'ridge-figures': palaceDetailPhotos['supreme-harmony-roof'],
    timber: palaceDetailPhotos['supreme-harmony-platform'],
  }

  return <div className="palace-reading">
    <section id="palace-reading-intro" tabIndex={-1} className="palace-reading-intro" aria-labelledby="palace-reading-title">
      <div>
        <Kicker>From the Gate to the Garden</Kicker>
        <h2 id="palace-reading-title">沿中轴线，<br />读懂一座宫城</h2>
        <p>先看门、桥与广场怎样组织视线。穿过外朝三大殿，比较礼仪建筑和内廷院落的尺度，最后在御花园看木构、植物与山石如何相遇。</p>
        <a className="text-link" href="https://www.dpm.org.cn/explore/buildings.html" target="_blank" rel="noreferrer">故宫博物院 · 故宫建筑 <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
      {cover && <Photo photo={cover} />}
    </section>
    <nav className="palace-reading-index" aria-label="深度阅读索引">
      {palaceChapters.map(chapter => <button type="button" key={chapter.id} onClick={() => focusSection(`palace-chapter-${chapter.id}`)}>
        <span>{chapter.number}</span>{chapter.title}
      </button>)}
      <button type="button" onClick={() => focusSection('palace-architecture')}>建筑观察手册<ArrowDown size={15} aria-hidden="true" /></button>
    </nav>
    <p className="palace-reading-note">章节停留时间为参考，另需预留步行、排队和休息时间。各建筑内部、展览和现场通行情况请看当天开放信息。</p>
    {palaceChapters.map(chapter => <section key={chapter.id} id={`palace-chapter-${chapter.id}`} className="palace-chapter" tabIndex={-1}>
      <header>
        <div className="palace-chapter-no" aria-hidden="true">{chapter.number}</div>
        <div>
          <Kicker><span lang="en">{chapter.english}</span></Kicker>
          <h2>{chapter.title}</h2>
          <p>{chapter.theme}<span>{chapter.optional ? '可选 · ' : ''}{chapter.duration}</span></p>
        </div>
      </header>
      {chapter.optional && <p className="palace-chapter-optional">有余裕时，可考虑养心殿、东西六宫，或选择实际开放的其他内廷院落。侧院的尺度与日常陈设，能补足中轴线上的礼仪视角。</p>}
      {palaceBuildings.filter(building => building.chapterId === chapter.id).map(building => {
        const photo = palacePhotos[building.id]
        const detailPhotos = buildingDetailPhotos(building.id)
        return <article key={building.id} tabIndex={-1} id={`read-${building.id}`} className={`palace-reading-stop${photo ? ' has-photo' : ''}`}>
          <div>
            <h3>{building.name}</h3>
            <p className="palace-reading-stop-summary">{building.summary}</p>
            <StopDetail building={building} />
            <button className="text-link palace-read-to-stop" type="button" onClick={() => onSelect(building.id)}>在现场导览中查看 <ArrowRight size={16} aria-hidden="true" /></button>
          </div>
          {photo && <Photo photo={photo} />}
          {detailPhotos.map(detail => <Photo key={detail.src} photo={detail} />)}
        </article>
      })}
      {chapter.id === 'ceremonial' && <HallComparison />}
    </section>)}

    <section id="palace-architecture" className="palace-architecture" tabIndex={-1}>
      <header><Kicker>Looking at Architecture</Kicker><h2>建筑观察手册</h2></header>
      {architectureTopics.map(topic => {
        const photo = topicPhotos[topic.id]
        return <article key={topic.id} className="palace-architecture-topic">
          <div>
            <h3>{topic.title}</h3>
            <p>{topic.summary}</p>
            <dl>{topic.points.map(point => <div key={point.title}><dt>{point.title}</dt><dd>{point.text}</dd></div>)}</dl>
            <Sources references={topic.sourceReferences} />
          </div>
          {topic.id === 'roofs' && <RoofTypesDiagram />}
          {topic.id === 'axis' && <AxisDiagram />}
          {photo && <Photo photo={photo} />}
        </article>
      })}
    </section>
  </div>
}

function Extensions({ progress, update }: { progress: PalaceProgress; update: UpdateProgress }) {
  const time = optionalAreas.reduce((total, area) => progress.optionalChoices[area.id] === 'selected'
    ? { min: total.min + area.durationMin, max: total.max + area.durationMax } : total, { min: 0, max: 0 })

  return <section className="palace-extensions" aria-labelledby="palace-extension-title">
    <header>
      <Kicker>Beyond the Axis</Kicker>
      <h2 id="palace-extension-title" tabIndex={-1}>两馆与延伸</h2>
      <p>{palaceVisit.galleryNote} 淡季两馆 15:40 停止入馆，故宫 16:30 闭馆。</p>
      <p className="palace-extra-time" aria-live="polite">{time.max ? `已选项目约 ${time.min}–${time.max} 分钟，两馆已计入原计划，其他项目另加。` : '备选时间在中轴线游览之外，视当天开放与体力取舍。'}</p>
    </header>
    <ul>{optionalAreas.map(area => {
      const choice = progress.optionalChoices[area.id]
      const place = area.placeId ? placeById.get(area.placeId) : undefined
      function chooseArea(nextChoice: 'selected' | 'skipped') {
        update(previous => {
          const optionalChoices = { ...previous.optionalChoices }
          optionalChoices[area.id] = optionalChoices[area.id] === nextChoice ? 'undecided' : nextChoice
          return { ...previous, optionalChoices }
        })
      }

      return <li key={area.id}>
        <div>
          <h3>{area.name} <small>{area.duration}</small></h3>
          <p>{area.description}</p>
          <p className="palace-area-status">{area.openingStatus}{place && <PlaceMapLink place={place} />}</p>
          <Sources references={area.sourceReferences} />
        </div>
        <div className="palace-area-actions">
          <button className="outline-button" type="button" aria-label={`考虑游览${area.name}`} aria-pressed={choice === 'selected'} onClick={() => chooseArea('selected')}>{choice === 'selected' ? '已选' : '考虑游览'}</button>
          <button className="outline-button" type="button" aria-label={`跳过${area.name}`} aria-pressed={choice === 'skipped'} onClick={() => chooseArea('skipped')}>{choice === 'skipped' ? '已跳过' : '跳过'}</button>
        </div>
      </li>
    })}</ul>
  </section>
}

export default function PalaceGuide({ progress, update }: { progress: PalaceProgress; update: UpdateProgress }) {
  const [mode, setMode] = useState<'live' | 'reading'>('live')
  const routeRef = useRef<HTMLDetailsElement | null>(null)
  const building = palaceBuildings.find(stop => stop.id === progress.currentId) ?? palaceBuildings[0]

  function showStop(id: string) {
    update(previous => ({ ...previous, currentId: id }))
    setMode('live')
    window.requestAnimationFrame(() => {
      const heading = document.getElementById('palace-current')
      heading?.focus({ preventScroll: true })
      heading?.closest('article')?.scrollIntoView({ block: 'start' })
    })
  }

  function showCompleteRoute() {
    const route = routeRef.current
    if (!route) return
    route.open = true
    route.querySelector('summary')?.focus({ preventScroll: true })
    route.scrollIntoView()
  }

  return <div className="palace-guide">
    <header className="palace-guide-header">
      <div className="palace-tools"><a className="palace-back text-link" href="#itinerary/day-03"><ArrowLeft size={16} aria-hidden="true" />1 月 2 日行程</a>
        {mode === 'live' && <button className="text-link" type="button" onClick={showCompleteRoute}>查看完整路线 <ArrowDown size={15} aria-hidden="true" /></button>}
      </div>
      <div className="palace-guide-title">
        <div>

          <h1>故宫建筑导览</h1>
        </div>
        <p>{palaceVisit.status} <span>含两馆约 {palaceVisit.duration}</span></p>
      </div>
    </header>
      <div className="palace-mode" role="group" aria-label="导览模式">
        <button type="button" aria-pressed={mode === 'live'} onClick={() => showStop(building.id)}>现场导览</button>
        <button type="button" aria-pressed={mode === 'reading'} onClick={() => {
          setMode('reading')
          requestAnimationFrame(() => focusSection(building.order === 1 ? 'palace-reading-intro' : `read-${building.id}`))
        }}>深度阅读</button>
      </div>
    {mode === 'live' ? <div className="palace-live-layout">
      <LiveStop building={building} progress={progress} onSelect={showStop} update={update}
        jumpToExtensions={() => focusSection('palace-extension-title')} />
      <RouteGuide progress={{ ...progress, currentId: building.id }} onSelect={showStop} onOpen={route => { routeRef.current = route }} />
    </div> : <ReadingGuide onSelect={showStop} />}
    <Extensions progress={progress} update={update} />
  </div>
}
