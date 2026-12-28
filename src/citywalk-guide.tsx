import { ChevronDown, Map as MapIcon, X, ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { useRef, useState } from 'react'
import { earlierWalks, citywalkRoutes, institutionComparison, type CitywalkRouteId, type CitywalkRoute, type CitywalkSource, type CitywalkStop } from './citywalk-data'
import { CitywalkTopicFigure } from './citywalk-figures'
import { citywalkPhotos } from './citywalk-images'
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
          <strong>{route.title}</strong>
          <span>{route.id} {route.preferenceLabel} · {route.area}</span>
          {selected === route.id && <Check className="citywalk-choice-check" size={15} aria-hidden="true" />}
        </button>
      </div>
    })}
  </div>
}

export function CitywalkEntry({ selected, onSelect }: RouteSelection) {
  const route = citywalkRoutes[selected]
  return <section className="citywalk-entry" aria-labelledby="citywalk-entry-title">
    <header><h3 id="citywalk-entry-title">从北海走到什刹海</h3><p>北海南进北出 · 以下为北门至地铁口里程</p></header>
    <RoutePicker selected={selected} onSelect={onSelect} />

    <p className="walk-route citywalk-entry-route">北海公园 → {route.id === 'A' ? '柳荫街 → 后海西岸 → 甘露胡同' : '银锭桥'} → 钟鼓楼 → 什刹海站</p>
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
  const deposit = dayFourTime('grand-hyatt-check-out', times)
  const retrieve = dayFourTime('grand-hyatt-luggage-pickup', times)
  const leaveForStation = dayFourTime('metro-to-south', times)
  const train = trains.find(item => item.id === 'G1097')
  if (!train) throw new Error('DAY 04 缺少 G1097 车票')

  return <section className="citywalk-return" id="citywalk-return" tabIndex={-1} aria-labelledby="citywalk-return-title">
    <header>
      <div><p>DAY 04 · 返程</p><h2 id="citywalk-return-title">返回东方君悦</h2></div>
      <button className="outline-button" type="button" onClick={onClose}>继续探索</button>
    </header>
    <p>回酒店预留 {returnWindow.label}。什刹海站 A2 口进站，乘 8 号线往瀛海。经南锣鼓巷、中国美术馆、金鱼胡同，到王府井。含步行约 22–31 分钟。</p>
    <div className="citywalk-return-address">
      <strong>北京东方君悦大酒店</strong><CitywalkMapLink placeId={returnWindow.placeId} />
    </div>
    <p className="citywalk-return-luggage">{deposit.label} 退房后寄存行李，回酒店先领取。</p>
    <dl>
      <div><dt>{retrieve.label}</dt><dd>取行李、休息。假期客流大，拿到行李可以直接走。</dd></div>
      <div><dt>{leaveForStation.label}</dt><dd>带行李离店。王府井乘 8 号线往瀛海，到永定门外换 14 号线往张郭庄，至北京南站。<CitywalkMapLink placeId={leaveForStation.placeId} /></dd></div>
      <div><dt>约 33–48 分钟</dt><dd>若 16:00 出门，约 16:33–16:48 到铁路进站区，距发车仅 21–36 分钟，仍需安检、检票。时间紧先问站务人员。<a className="text-link" href="https://www.beijing.gov.cn/fuwu/bmfw/sy/jrts/202610/t20261028_4921970.html" target="_blank" rel="noreferrer">快速进站说明</a></dd></div>
      <div><dt>{train.id} · {train.departure} 发车</dt><dd>{train.from} → {train.to} · {train.arrival} 抵达</dd></div>
    </dl>
    <a className="text-link" href={dayFourHref}>查看 DAY 04 完整行程 <ArrowUpRight size={16} aria-hidden="true" /></a>
  </section>
}

function WinterMap({ current }: { current: number }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [large, setLarge] = useState(false)
  const viewport = useRef<HTMLDivElement>(null)
  function toggleMap() {
    setLarge(!large)
    requestAnimationFrame(() => {
      const box = viewport.current
      if (!box) return
      box.scrollTo(large ? 0 : box.scrollWidth * (current < 6 ? .59 : .5) - box.clientWidth / 2,
        large ? 0 : box.scrollHeight * (current < 6 ? .76 : .34) - box.clientHeight / 2)
    })
  }
  return <>
    <button type="button" className="text-link" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}><MapIcon size={16} aria-hidden="true" />路线图</button>
    <dialog ref={dialog} className="winter-map" aria-label="北海至什刹海步行图" onClose={() => { setLarge(false); viewport.current?.scrollTo(0, 0) }}>
      <header>
        <strong>步行路线图</strong>
        <button type="button" className="text-link" aria-pressed={large} onClick={toggleMap}>{large ? '恢复全图' : '放大步行图'}</button>
        <button type="button" aria-label="关闭路线图" onClick={() => dialog.current?.close()}><X size={20} /></button>
      </header>
      <div ref={viewport} className="winter-map-scroll" tabIndex={0} aria-label="北海至什刹海步行图">
        <div className="winter-map-paper">
          <img width="2088" height="3690" loading="lazy" src={import.meta.env.BASE_URL + 'images/citywalk/winter-walk.png'} alt="从下方北海南门出发。绿线经后海西岸，橙色虚线经银锭桥，两线经钟鼓楼到什刹海站。" />
          <div className="winter-map-times">
            <strong>当天时间参考</strong>
            {['10:30　君悦出发','11:00　南门入园','12:30　北门午休','13:10　继续步行','14:45　钟鼓楼','15:05　什刹海站','15:35　回酒店','16:00　带行李离店'].map(line => <span key={line}>{line}</span>)}
          </div>
        </div>
      </div>
      <p>从图下方出发，绿线走西岸，橙色虚线走近路。时间与里程均为估算。</p>
    </dialog>
  </>
}

function RouteSchematic({ route, current, onStop, onReturn }: {
  route: CitywalkRoute; current: number; onStop: (index: number) => void; onReturn: (trigger: HTMLButtonElement) => void
}) {
  return <aside className="citywalk-schematic" id="citywalk-schematic" tabIndex={-1}>
    <h2>沿途站点</h2>
    <p>{route.geography}</p>
    <ol>
      {route.stops.map((stop, index) => <li key={stop.id}>
        <button type="button" onClick={() => onStop(index)} aria-current={current === index ? 'step' : undefined}>
          <span className="citywalk-node" aria-hidden="true" />
          <span>{stop.name}{stop.id === 'beihai-north' && <small>12:30–13:10 午餐休息</small>}</span>
          <span className="citywalk-node-time">{stop.window}</span>
        </button>
      </li>)}
    </ol>
    {route.bufferMinutes > 0 && <p className="citywalk-schematic-buffer">另留 {route.bufferMinutes} 分钟给步行、拍照及弹性停留。</p>}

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
      <div className="citywalk-current-top">
        <button type="button" aria-label={`第 ${current + 1} 站，共 ${route.stops.length} 站，查看沿途站点`} onClick={() => focusContent('citywalk-schematic')}>第 {current + 1} / {route.stops.length} 站 <ChevronDown size={15} /></button>
        <span>{stopPriorities[stop.priority]}</span>
        <span>{stop.window}</span>
      </div>
      <div className="citywalk-stop-title">
        <h2 id="citywalk-current" tabIndex={-1}>{stop.name}</h2>
        <div className="citywalk-field-links"><CitywalkMapLink placeId={stop.placeId} /><WinterMap current={current} /></div>
      </div>
      {stop.id === 'beihai-south' && <img className="beihai-print" src={import.meta.env.BASE_URL + 'images/citywalk/beihai-winter.svg'} width="720" height="260" alt="北海冬日插画，永安桥通往红墙与白塔" />}
      {photo && <figure className="walk-view">
        <img src={import.meta.env.BASE_URL + photo.src} width={photo.width} height={photo.height} alt={photo.alt} />
        <figcaption><PhotoCredit photo={photo} /></figcaption>
      </figure>}
      {stop.id === 'beihai-north' && <p className="winter-fork">丁字路口 · 左转走后海西岸，赶时间沿前海北沿去银锭桥。</p>}
      <p className="citywalk-current-summary">{stop.summary}</p>
      <ul className="citywalk-observations">{stop.observations.map(observation => <li key={observation}>{observation}</li>)}</ul>
      <Disclosure key={stop.id} title="现场建议与开放情况">
        <p>{stop.advice}</p><p>{stop.openingStatus}</p><Sources links={stop.sources} />
      </Disclosure>
      <div className="citywalk-stop-controls">
        <button type="button" className="outline-button" disabled={current === 0} onClick={() => onStop(current - 1)}><ArrowLeft size={16} aria-hidden="true" />上一站</button>
        {next
          ? <button type="button" className="solid-button" onClick={() => onStop(current + 1)}><span><small>下一站</small>{next.name}</span><ArrowRight size={17} aria-hidden="true" /></button>
          : <button type="button" className="solid-button" onClick={event => onReturn(event.currentTarget)}>返回酒店 <ArrowRight size={17} aria-hidden="true" /></button>}
      </div>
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

function ReadingStop({ stop }: { stop: CitywalkStop }) {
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
    </div>
    {photo && <CitywalkPhoto photo={photo} />}
    {details.length > 0 && <div className="citywalk-reading-details">{details.map(detail => <CitywalkPhoto key={detail.src} photo={detail} />)}</div>}
  </article>
}

function ReadingGuide({ route, onStop }: { route: CitywalkRoute; onStop: (index: number) => void }) {
  const chapters = [
    { title: '白塔的远与近', area: '北海公园', stops: route.stops.slice(0, 6) },
    { title: route.id === 'A' ? '水边的街坊' : '两片水的交界', area: '什刹海', stops: route.stops.slice(6, -2),
      photo: citywalkPhotos[route.id === 'A' ? 'houhai-north' : 'yinding'] },
    { title: '钟声里的中轴线', area: '钟鼓楼', stops: route.stops.slice(-2), photo: citywalkPhotos['bell-drum-towers'] },
  ]
  return <div className="citywalk-reading-guide">
    <p id="walk-intro" tabIndex={-1}>{route.description}</p>
    {chapters.map((chapter, chapterIndex) => {
      const sources = chapter.stops.flatMap(stop => stop.sources)
      const uniqueSources = [...new Map(sources.map(source => [source.url, source])).values()]
      return <section className="walk-chapter" key={chapter.area}>
        <header>
          <span>0{chapterIndex + 1}　{chapter.area}</span>
          <h2>{chapter.title}</h2>
          {chapterIndex === 0 && <img className="beihai-print" src={import.meta.env.BASE_URL + 'images/citywalk/beihai-winter.svg'} width="720" height="260" alt="永安桥与白塔" />}
          {chapter.photo && <CitywalkPhoto photo={chapter.photo} />}
        </header>
        <div>
          {chapter.stops.map(stop => <article key={stop.id} id={`read-${stop.id}`} tabIndex={-1} className="walk-passage">
            <button type="button" className="text-link" aria-label={`在现场探索查看${stop.name}`} onClick={() => onStop(route.stops.indexOf(stop))}>{stop.name} <ArrowRight size={14} aria-hidden="true" /></button>
            <h3>{stop.theme}</h3>
            {stop.context.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            {stop.id === 'bell-drum-towers' && citywalkPhotos['bell-tower'] && <CitywalkPhoto photo={citywalkPhotos['bell-tower']} />}
          </article>)}
          <Disclosure title="本章现场建议与资料">
            {chapter.stops.map(stop => <p key={stop.id}><strong>{stop.name}　</strong>{stop.advice}</p>)}
            <Sources links={uniqueSources} />
          </Disclosure>
        </div>
      </section>
    })}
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
          {isConsidered && <p className="citywalk-extra-notice" role="status">仅用提前走完的时间，不推迟进站。</p>}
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
  const returnScroll = useRef(0)
  const returnTrigger = useRef<HTMLButtonElement | null>(null)
  const route = citywalkRoutes[selected]
  const hotelReturn = dayFourTime('day-four-hotel-return', times)

  function switchRoute(id: CitywalkRouteId) {
    const current = route.stops[stopIndexes[selected]]
    const index = citywalkRoutes[id].stops.findIndex(stop => stop.id === current.id)
    setStopIndexes(previous => ({ ...previous, [id]: index < 0 ? 6 : index }))
    onSelect(id)
    setShowReturn(false)
  }

  function selectStop(index: number) {
    setStopIndexes(previous => ({ ...previous, [selected]: index }))
    setShowReturn(false)
    setMode('field')
    focusContent('walk-station')
  }

  function openReturn(trigger: HTMLButtonElement) {
    returnScroll.current = window.scrollY
    returnTrigger.current = trigger
    setShowReturn(true)
    focusContent('citywalk-return')
  }

  function closeReturn() {
    setShowReturn(false)
    returnTrigger.current?.focus({ preventScroll: true })
    requestAnimationFrame(() => window.scrollTo({ top: returnScroll.current, behavior: 'instant' }))
  }

  return <div className={`citywalk-guide route-${selected.toLowerCase()}`}>
    <header className="citywalk-header">
      <div className="walk-timing"><a className="text-link citywalk-back" href={dayFourHref}><ArrowLeft size={16} aria-hidden="true" />1 月 3 日行程</a>
        <span>11:00 入园 · {hotelReturn.start} 进站</span>
      </div>
      <h1>从北海走到什刹海</h1>
      <p>北海游览 90 分钟 · 午休后从北门出发</p>

    </header>
    <RoutePicker selected={selected} onSelect={switchRoute} />
    <div className="citywalk-mode-bar">
      <div className="citywalk-modes" role="group" aria-label="导览模式">
        <button type="button" aria-pressed={mode === 'field'} onClick={() => { if (mode !== 'field' || showReturn) selectStop(stopIndexes[selected]) }}>现场探索</button>
        <button type="button" aria-pressed={mode === 'reading'} onClick={() => {
          if (mode === 'reading' && !showReturn) return
          setMode('reading')
          setShowReturn(false)
          const index = stopIndexes[selected]
          focusContent(index ? `read-${route.stops[index].id}` : 'walk-intro')
        }}>深度阅读</button>
      </div>
      <button id="citywalk-open-return" className="text-link citywalk-return-cta" type="button" aria-label="结束游览，返回酒店" aria-expanded={showReturn} onClick={event => showReturn ? closeReturn() : openReturn(event.currentTarget)}>返回酒店 <ChevronDown size={15} aria-hidden="true" /></button>
    </div>
    {showReturn && <ReturnPlan times={times} onClose={closeReturn} />}
    {mode === 'field' ? <FieldGuide route={route} current={stopIndexes[selected]} onStop={selectStop} onReturn={openReturn} />
      : <ReadingGuide route={route} onStop={selectStop} />}
    {mode === 'field' && <div className="citywalk-route-preferences">
      <Disclosure key={route.id} title="选线与时间取舍">
        <p>{route.keywords.join(' · ')}</p>
        <ul>{route.preferences.map(preference => <li key={preference}>{preference}</li>)}</ul>
        <p>两条路线都包含户外步行。按天气、体力及实际开放情况取舍。地图导航需联网。</p>
      </Disclosure>
    </div>}
    <div hidden={mode !== 'field'}><OptionalExperiences key={route.id} route={route} /></div>
    {mode === 'reading' && <Disclosure title="延伸阅读 · 孔庙与国子监" meta="不在当天步行路线内">
      {earlierWalks.B.stops.map(stop => <ReadingStop key={stop.id} stop={stop} />)}
          <table className="citywalk-institutions">
            <caption>孔庙与国子监对照</caption>
            <thead><tr><th scope="col">观察角度</th><th scope="col">孔庙</th><th scope="col">国子监</th></tr></thead>
            <tbody>{institutionComparison.map(row => <tr key={row.dimension}><th scope="row">{row.dimension}</th><td>{row.temple}</td><td>{row.academy}</td></tr>)}</tbody>
          </table>
      {earlierWalks.B.topics.map(topic => <article key={topic.id}><h3>{topic.title}</h3>{topic.paragraphs.map(text => <p key={text}>{text}</p>)}<CitywalkTopicFigure topicId={topic.id} /><Sources links={topic.sources} /></article>)}
    </Disclosure>}
  </div>
}
