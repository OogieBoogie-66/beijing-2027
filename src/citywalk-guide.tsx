import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { useRef, useState } from 'react'
import { citywalkRoutes, institutionComparison, type CitywalkRouteId, type CitywalkRoute, type CitywalkSource, type CitywalkStop } from './citywalk-data'
import { CitywalkTopicFigure } from './citywalk-figures'
import { citywalkCovers, citywalkPhotos } from './citywalk-images'
import { itinerary } from './itinerary-data'
import type { PalacePhoto } from './palace-guide-images'
import { PlaceMapLink } from './places'
import { placeById } from './places-data'
import type { TripState } from './state'
import { timelineTime } from './timeline-time'
import { trains } from './trip-data'
import { Disclosure } from './ui'
import './citywalk-guide.css'

type RouteSelection = { selected: CitywalkRouteId; onSelect: (route: CitywalkRouteId) => void }

const citywalkHref = '#itinerary/day-04/citywalk'
const dayFourHref = '#itinerary/day-04'
const stopPriorities = { core: '核心停留', 'pass-through': '可快速经过', flexible: '按余裕择取' }

function citywalkMinutes(route: CitywalkRoute) {
  return route.stops.reduce((total, stop) => total + stop.minutes, route.bufferMinutes)
}

function dayFourTime(id: string, times: TripState['times']) {
  const entry = itinerary.find(day => day.id === 'day-04')?.timeline.find(item => item.id === id)
  if (!entry) throw new Error(`DAY 04 缺少行程节点 ${id}`)
  return { placeId: entry.placeId, ...timelineTime(entry, times[id]) }
}

function focusContent(destination: string | HTMLElement, block: ScrollLogicalPosition = 'start') {
  window.requestAnimationFrame(() => {
    const target = typeof destination === 'string' ? document.getElementById(destination) : destination
    if (!target?.isConnected) return
    target.focus({ preventScroll: true })
    target.scrollIntoView({ block })
  })
}

function PhotoCredit({ photo }: { photo: PalacePhoto }) {
  return <span className="citywalk-credit">
    <a href={photo.sourceUrl} target="_blank" rel="noreferrer">{photo.author}</a>
    <span aria-hidden="true"> · </span>
    <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a>
  </span>
}

function CitywalkPhoto({ photo }: { photo: PalacePhoto }) {
  return <figure className="citywalk-photo">
    <img src={`${import.meta.env.BASE_URL}${photo.src}`} width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" decoding="async" />
    <figcaption><span>{photo.caption}</span><PhotoCredit photo={photo} /></figcaption>
  </figure>
}

function CitywalkMapLink({ placeId }: { placeId?: string }) {
  const place = placeId ? placeById.get(placeId) : undefined
  return place ? <PlaceMapLink place={place} /> : null
}

function RoutePicker({ selected, onSelect }: RouteSelection) {
  return <div className="citywalk-picker" role="group" aria-label="选择 Citywalk 路线">
    {Object.values(citywalkRoutes).map(route => {
      return <div className={`citywalk-choice choice-${route.id.toLowerCase()} citywalk-choice-text`} key={route.id}>
        <button type="button" aria-pressed={selected === route.id} onClick={() => onSelect(route.id)}>
          <span className="citywalk-choice-copy">
            <span className="citywalk-choice-label">方案 {route.id} <small>{route.preferenceLabel}</small></span>
            <strong>{route.title}</strong>
            <span className="citywalk-choice-area">{route.area}</span>
          </span>
          {selected === route.id && <Check className="citywalk-choice-check" size={16} aria-hidden="true" />}
        </button>
      </div>
    })}
  </div>
}

export function CitywalkEntry({ selected, onSelect }: RouteSelection) {
  const route = citywalkRoutes[selected]
  return <section className="citywalk-entry" aria-labelledby="citywalk-entry-title">
    <header><h3 id="citywalk-entry-title">老北京城市文化导览</h3><p>两条路线择一 · 核心约 {citywalkMinutes(route)} 分钟</p></header>
    <RoutePicker selected={selected} onSelect={onSelect} />

    <p className="walk-route citywalk-entry-route">{route.stops.map(stop => stop.name).join(' → ')}</p>
    <a className="text-link citywalk-entry-link" href={citywalkHref}>进入步行导览 <ArrowUpRight size={17} aria-hidden="true" /></a>
  </section>
}

function Sources({ links }: { links: CitywalkSource[] }) {
  if (!links.length) return null
  return <p className="citywalk-sources"><span>资料</span>{links.map(link =>
    <a href={link.url} key={link.url} target="_blank" rel="noreferrer">{link.title}<ArrowUpRight size={12} aria-hidden="true" /></a>
  )}</p>
}

function ReturnPlan({ times, onClose }: { times: TripState['times']; onClose: () => void }) {
  const returnWindow = dayFourTime('day-four-hotel-return', times)
  const lunch = dayFourTime('made-in-china-lunch', times)
  const deposit = dayFourTime('grand-hyatt-check-out', times)
  const retrieve = dayFourTime('grand-hyatt-luggage-pickup', times)
  const leaveForStation = dayFourTime('taxi-to-beijing-south', times)
  const train = trains.find(item => item.id === 'G1097')
  if (!train) throw new Error('DAY 04 缺少 G1097 车票')

  return <section className="citywalk-return" id="citywalk-return" tabIndex={-1} aria-labelledby="citywalk-return-title">
    <header>
      <div><p>DAY 04 · 返程</p><h2 id="citywalk-return-title">返回东方君悦</h2></div>
      <button className="outline-button" type="button" onClick={onClose}>继续探索</button>
    </header>
    <p>回酒店预留 {returnWindow.label}。12:15 查导航，等车加车程超过 35 分钟就提前走，留 10 分钟进酒店、去餐厅。</p>
    <div className="citywalk-return-address">
      <strong>北京东方君悦大酒店</strong><CitywalkMapLink placeId={returnWindow.placeId} />
    </div>
    <p className="citywalk-return-luggage">{deposit.label} 退房后寄存行李，午餐后记得领取。</p>
    <dl>
      <div><dt>{lunch.label}</dt><dd>长安壹号午餐</dd></div>
      <div><dt>{retrieve.label}</dt><dd>先取行李，14:45 查去北京南的路况。等车加车程超过一小时就提前走。</dd></div>
      <div><dt>{leaveForStation.label}</dt><dd>出发前往北京南站。<CitywalkMapLink placeId={leaveForStation.placeId} /></dd></div>
      <div><dt>{train.id} · {train.departure} 发车</dt><dd>{train.from} → {train.to} · {train.arrival} 抵达</dd></div>
    </dl>
    <a className="text-link" href={dayFourHref}>查看 DAY 04 完整行程 <ArrowUpRight size={16} aria-hidden="true" /></a>
  </section>
}

function RouteSchematic({ route, current, onStop, onReturn }: {
  route: CitywalkRoute; current: number; onStop: (index: number) => void; onReturn: (trigger: HTMLButtonElement) => void
}) {
  return <aside className="citywalk-schematic" id="citywalk-schematic" tabIndex={-1}>
    <h2>路线示意</h2>
    <p>从上至下是游览顺序，图示未按比例。</p>
    <ol>
      {route.stops.map((stop, index) => <li key={stop.id}>
        <button type="button" onClick={() => onStop(index)} aria-current={current === index ? 'step' : undefined}>
          <span className="citywalk-node" aria-hidden="true" />
          <span><strong>{stop.name}</strong><small>{index === 0 ? '起点 · ' : ''}{stopPriorities[stop.priority]}</small></span>
          <span className="citywalk-node-time">{stop.minutes} 分钟</span>
        </button>
      </li>)}
    </ol>
    {route.bufferMinutes > 0 && <p className="citywalk-schematic-buffer">另留 {route.bufferMinutes} 分钟给步行、拍照及弹性停留。</p>}
    <p className="citywalk-schematic-geography">{route.geography}</p>
    <button type="button" className="text-link citywalk-return-link" onClick={event => onReturn(event.currentTarget)}>结束游览，返回东方君悦 <ArrowRight size={15} aria-hidden="true" /></button>
  </aside>
}

function FieldGuide({ route, current, onStop, onReturn }: {
  route: CitywalkRoute; current: number; onStop: (index: number) => void; onReturn: (trigger: HTMLButtonElement) => void
}) {
  const stop = route.stops[current]
  const next = route.stops[current + 1]
  const photo = citywalkPhotos[stop.id]
  return <div className="citywalk-field-guide">
    <article className="citywalk-current" key={stop.id} id="walk-station" tabIndex={-1} aria-labelledby="citywalk-current">
      <div className="citywalk-current-top"><span>{String(current + 1).padStart(2, '0')} / {String(route.stops.length).padStart(2, '0')}　{stopPriorities[stop.priority]}</span><span>参考 {stop.minutes} 分钟</span></div>
      <div className="citywalk-stop-title">
        <h2 id="citywalk-current" tabIndex={-1}>{stop.name}</h2>
        <div className="citywalk-field-links"><CitywalkMapLink placeId={stop.placeId} /><button type="button" className="text-link" onClick={() => focusContent('citywalk-schematic')}>路线示意 <ArrowDown size={15} aria-hidden="true" /></button></div>
      </div>
      {photo && <figure className="walk-view">
        <img src={import.meta.env.BASE_URL + photo.src} width={photo.width} height={photo.height} alt={photo.alt} />
        <figcaption><PhotoCredit photo={photo} /></figcaption>
      </figure>}
      <p className="citywalk-current-summary">{stop.summary}</p>
      <ul className="citywalk-observations">{stop.observations.map(observation => <li key={observation}>{observation}</li>)}</ul>
      <div className="citywalk-stop-controls">
        <button type="button" className="outline-button" disabled={current === 0} onClick={() => onStop(current - 1)}><ArrowLeft size={16} aria-hidden="true" />上一站</button>
        {next
          ? <button type="button" className="solid-button" onClick={() => onStop(current + 1)}><span><small>下一站</small>{next.name}</span><ArrowRight size={17} aria-hidden="true" /></button>
          : <button type="button" className="solid-button" onClick={event => onReturn(event.currentTarget)}>返回酒店 <ArrowRight size={17} aria-hidden="true" /></button>}
      </div>
      <Disclosure key={stop.id} title="现场建议与开放情况">
        <p>{stop.advice}</p><p>{stop.openingStatus}</p><Sources links={stop.sources} />
      </Disclosure>
    </article>
    <RouteSchematic route={route} current={current} onStop={onStop} onReturn={onReturn} />
  </div>
}

const stopDetails: Partial<Record<string, string[]>> = {
  'bell-drum-towers': ['bell-tower'],
  'yaer-hutong': ['courtyard-entrance'],
  'confucius-temple': ['jinshi-steles', 'dacheng-hall'],
  'imperial-college': ['imperial-college-arch', 'biyong'],
}

function ReadingStop({ stop, index, onStop }: { stop: CitywalkStop; index: number; onStop: (index: number) => void }) {
  const photo = citywalkPhotos[stop.id]
  const details = (stopDetails[stop.id] ?? []).flatMap(id => {
    const detail = citywalkPhotos[id]
    return detail && detail.src !== photo?.src ? [detail] : []
  })
  return <article tabIndex={-1} id={`read-${stop.id}`} className={`citywalk-reading-stop${photo ? ' has-photo' : ''}`}>
    <div className="citywalk-reading-copy">
      <p className="citywalk-reading-theme">{stop.theme}</p>
      <h3>{stop.name}</h3>
      {stop.context.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <p className="citywalk-reading-advice">{stop.advice}</p>
      <Sources links={stop.sources} />
      <button type="button" className="text-link" onClick={() => onStop(index)}>在现场探索查看 <ArrowRight size={16} aria-hidden="true" /></button>
    </div>
    {photo && <CitywalkPhoto photo={photo} />}
    {details.length > 0 && <div className="citywalk-reading-details">{details.map(detail => <CitywalkPhoto key={detail.src} photo={detail} />)}</div>}
  </article>
}

function ReadingGuide({ route, onStop }: { route: CitywalkRoute; onStop: (index: number) => void }) {
  const editorialCover = route.id === 'A' ? citywalkPhotos['houhai-north'] : citywalkPhotos['imperial-college-arch']
  const cover = editorialCover ?? citywalkCovers[route.id]
  return <div className="citywalk-reading-guide">
    <div id="walk-intro" tabIndex={-1} className="citywalk-reading-lead">
      <div><p lang="en">{route.englishTitle}</p><h2>{route.title}</h2><p>{route.description}</p></div>
      {cover && <CitywalkPhoto photo={cover} />}
    </div>
    <section className="citywalk-spreads" aria-label="沿途文化">
      {route.stops.map((stop, index) => <ReadingStop stop={stop} index={index} onStop={onStop} key={stop.id} />)}
    </section>
    <section className="citywalk-topics" aria-labelledby="citywalk-topics-heading">
      <h2 id="citywalk-topics-heading">城市观察专题</h2>
      {route.topics.map(topic => <article className="citywalk-topic" key={topic.id}>
        <div>
          <h3>{topic.title}</h3>
          {topic.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          {topic.id === 'central-axis' && <a href="#itinerary/day-03/palace" className="text-link">回看 DAY 03 故宫建筑导览 <ArrowUpRight size={15} aria-hidden="true" /></a>}
          <Sources links={topic.sources} />
        </div>
        <CitywalkTopicFigure topicId={topic.id} />
        {topic.id === 'temple-and-academy' && (
          <table className="citywalk-institutions">
            <caption>孔庙与国子监对照</caption>
            <thead><tr><th scope="col">观察角度</th><th scope="col">孔庙</th><th scope="col">国子监</th></tr></thead>
            <tbody>{institutionComparison.map(row => <tr key={row.dimension}><th scope="row">{row.dimension}</th><td>{row.temple}</td><td>{row.academy}</td></tr>)}</tbody>
          </table>
        )}
      </article>)}
    </section>
  </div>
}

function OptionalExperiences({ route }: { route: CitywalkRoute }) {
  const [considered, setConsidered] = useState<string | null>(null)
  return <section className="citywalk-extras" aria-labelledby="citywalk-extras-heading">
    <header><div><h2 id="citywalk-extras-heading">可选延伸</h2><p>{route.timeStrategy}</p></div></header>
    <ul>{route.experiences.map(experience => {
      const isConsidered = considered === experience.id
      return <li key={experience.id}>
        <div>
          <h3>{experience.name} <small>{experience.kind === 'replacement' ? '替换备选' : experience.kind === 'low-priority' ? '低优先级' : '可选'}</small></h3>
          <p>{experience.description}</p>
          <p className="citywalk-extra-status">{experience.duration} · {experience.status}</p>
          {isConsidered && <p className="citywalk-extra-notice" role="status">{experience.kind === 'replacement'
            ? '这一站用于替换孔庙、国子监，仍按原定时间返回酒店。'
            : '安排这项会占用原有约 90 分钟，请相应减少其他停留。'}</p>}
        </div>
        <div className="citywalk-extra-actions"><CitywalkMapLink placeId={experience.placeId} /><button type="button" className="outline-button" aria-pressed={isConsidered}
          aria-label={`考虑${experience.name}`} onClick={() => setConsidered(isConsidered ? null : experience.id)}>{isConsidered ? '暂定' : '考虑'}</button></div>
      </li>
    })}</ul>
  </section>
}

export default function CitywalkGuide({ selected, onSelect, times }: RouteSelection & { times: TripState['times'] }) {
  const [mode, setMode] = useState<'field' | 'reading'>('field')
  const [stopIndexes, setStopIndexes] = useState({ A: 0, B: 0 })
  const [showReturn, setShowReturn] = useState(false)
  const returnTrigger = useRef<HTMLButtonElement | null>(null)
  const route = citywalkRoutes[selected]
  const hotelReturn = dayFourTime('day-four-hotel-return', times)

  function selectStop(index: number) {
    setStopIndexes(previous => ({ ...previous, [selected]: index }))
    setShowReturn(false)
    setMode('field')
    focusContent('walk-station')
  }

  function openReturn(trigger: HTMLButtonElement) {
    returnTrigger.current = trigger
    setShowReturn(true)
    focusContent('citywalk-return')
  }

  function closeReturn() {
    setShowReturn(false)
    returnTrigger.current?.focus({ preventScroll: true })
    returnTrigger.current?.scrollIntoView({ block: 'nearest' })
  }

  return <div className={`citywalk-guide route-${selected.toLowerCase()}`}>
    <header className="citywalk-header">
      <div className="walk-timing"><a className="text-link citywalk-back" href={dayFourHref}><ArrowLeft size={16} aria-hidden="true" />1 月 3 日行程</a>
        <span>约 {citywalkMinutes(route)} 分钟 · {hotelReturn.start} 返酒店</span>
      </div>
      <h1>老北京城市文化导览</h1>

    </header>
    <RoutePicker selected={selected} onSelect={id => { onSelect(id); setShowReturn(false) }} />
    <div className="citywalk-mode-bar">
      <div className="citywalk-modes" role="group" aria-label="导览模式">
        <button type="button" aria-pressed={mode === 'field'} onClick={() => selectStop(stopIndexes[selected])}>现场探索</button>
        <button type="button" aria-pressed={mode === 'reading'} onClick={() => {
          setMode('reading')
          setShowReturn(false)
          const index = stopIndexes[selected]
          focusContent(index ? `read-${route.stops[index].id}` : 'walk-intro')
        }}>深度阅读</button>
      </div>
      <button id="citywalk-open-return" className="text-link citywalk-return-cta" type="button" aria-label="结束游览，返回酒店" aria-expanded={showReturn} onClick={event => openReturn(event.currentTarget)}>返回酒店 <ArrowUpRight size={15} aria-hidden="true" /></button>
    </div>
    {showReturn && <ReturnPlan times={times} onClose={closeReturn} />}
    {mode === 'field' ? <FieldGuide route={route} current={stopIndexes[selected]} onStop={selectStop} onReturn={openReturn} />
      : <ReadingGuide route={route} onStop={selectStop} />}
    <div className="citywalk-route-preferences">
      <Disclosure key={route.id} title="选线与时间取舍">
        <p>{route.keywords.join(' · ')}</p>
        <ul>{route.preferences.map(preference => <li key={preference}>{preference}</li>)}</ul>
        <p>两条路线都包含户外步行。按天气、体力及实际开放情况取舍。地图导航需联网。</p>
      </Disclosure>
    </div>
    <OptionalExperiences key={route.id} route={route} />
  </div>
}
