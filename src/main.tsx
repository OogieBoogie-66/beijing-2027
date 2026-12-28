import { type CSSProperties, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { CalendarDays, CircleAlert, ClipboardList, Compass, MapPin, Utensils } from 'lucide-react'
import Overview from './overview'
import Itinerary from './itinerary'
import UniversalGuide from './universal-guide'
import PalaceGuide from './palace-guide'
import CitywalkGuide from './citywalk-guide'
import DiningGuide from './dining-guide'
import Places from './places'
import Checklist from './checklist'
import { dayForWalk, itinerary, type DayId } from './itinerary-data'
import { beijingTime, useTripState } from './state'
import { featuredMeals, isFeaturedRestaurant } from './trip-data'
import './styles.css'

const navigation = [
  { id: 'overview', text: '首页', icon: Compass },
  { id: 'itinerary', text: '行程', icon: CalendarDays },
  { id: 'dining', text: '餐饮', icon: Utensils },
  { id: 'places', text: '地点', icon: MapPin },
  { id: 'checklist', text: '准备', icon: ClipboardList },
] as const

type PageId = typeof navigation[number]['id']

const siteTitle = 'BEIJING · 2027 | 北京 · 元旦旅行'

function readRoute() {
  const [section, scheduleId, detail] = window.location.hash.slice(1).split('/')
  const day = section === 'itinerary' ? itinerary.find(entry => entry.id === scheduleId) : undefined
  return {
    section: navigation.find(item => item.id === section)?.id ?? 'overview',
    day,
    universal: day?.id === 'day-02' && detail === 'universal',
    palace: day?.id === 'day-03' && detail === 'palace',
    citywalk: day?.id === 'day-04' && detail === 'citywalk',
    detailId: day?.sections.find(entry => entry.id === detail)?.id,
    restaurantId: section === 'dining' && isFeaturedRestaurant(scheduleId) ? scheduleId : undefined,
  }
}

function Nav({ section, mobile }: { section: PageId; mobile?: boolean }) {
  return <nav className={mobile ? 'mobile-nav' : 'desktop-nav'} aria-label={mobile ? '底部导航' : '主导航'}
    style={{ '--active-index': navigation.findIndex(item => item.id === section) } as CSSProperties}>
    {navigation.map(({ id, text, icon: Icon }) => <a key={id} href={`#${id}`} onClick={() => {
      if (location.hash === '#' + id) window.scrollTo(0, 0)
    }} aria-current={section === id ? 'page' : undefined}>
      {mobile && <span className="mobile-nav-icon"><Icon size={22} strokeWidth={section === id ? 1.9 : 1.6} aria-hidden="true" /></span>}
      <span>{text}</span>
    </a>)}
  </nav>
}

function App() {
  const { state, setState, storageError, reset } = useTripState()
  const [route, setRoute] = useState(readRoute)
  const [now, setNow] = useState(() => new Date())
  const local = beijingTime(now)
  const defaultDay = itinerary.find(day => day.date === local.date) ?? itinerary[0]
  const selectedDay = dayForWalk(route.day ?? defaultDay, state.winterWalk)
  const view = route.universal ? 'universal' : route.palace ? 'palace' : route.citywalk ? 'citywalk' : route.section
  const viewTitle = {
    overview: siteTitle,
    itinerary: `${selectedDay.title} · 四日行程`,
    universal: '电影世界的一日冒险',
    palace: '故宫建筑导览',
    citywalk: '从北海走到什刹海',
    dining: route.restaurantId ? `${featuredMeals[route.restaurantId].name} · 北京餐桌` : '北京餐桌',
    places: '地点索引',
    checklist: '出发准备',
  }[view]
  const focusView = route.restaurantId ?? view
  const previousView = useRef(focusView)
  const returnPoint = useRef<{ parent: string; child: string; top: number; index: number } | null>(null)

  useLayoutEffect(() => {
    const point = returnPoint.current
    if (!point || location.hash === point.child) return
    returnPoint.current = null
    if (location.hash !== point.parent) return
    const link = document.links[point.index]
    if (link?.hash === point.child) link.focus({ preventScroll: true })
    window.scrollTo(0, point.top)
    previousView.current = focusView
  }, [route, focusView])

  useEffect(() => {
    document.title = view === 'overview' ? siteTitle : `${viewTitle} | BEIJING · 2027`
    if (previousView.current !== focusView && !route.detailId) {
      document.getElementById('main-content')?.focus({ preventScroll: true })
    }
    previousView.current = focusView
  }, [view, viewTitle, focusView, route.detailId])

  function openDay(day: DayId) {
    window.location.hash = `itinerary/${day}`
  }

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 15000)
    const readHash = () => {
      const next = readRoute()
      const header = document.querySelector('.itinerary-header')
      const switchingDay = header && next.day && !next.universal && !next.palace && !next.citywalk && !next.detailId
      const top = switchingDay ? Math.min(window.scrollY, window.scrollY + header.getBoundingClientRect().bottom) : 0
      setRoute(next)
      window.scrollTo(0, top)
    }
    const refreshTime = () => setNow(new Date())
    window.addEventListener('hashchange', readHash)
    document.addEventListener('visibilitychange', refreshTime)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('hashchange', readHash)
      document.removeEventListener('visibilitychange', refreshTime)
    }
  }, [])

  return <>
    <a className="skip-link" href="#main-content" onClick={event => { event.preventDefault(); document.getElementById('main-content')?.focus() }}>跳到内容</a>
    <header className="masthead" data-level={route.restaurantId || route.universal || route.citywalk || route.palace ? 'detail' : route.section === 'overview' ? 'home' : 'section'}>
      <div className="masthead-inner">
        <a className="wordmark" href="#overview" aria-label="BEIJING · 2027 首页">
          <span className="wordmark-icon">
            <svg width="25" height="25" viewBox="15 18 66 58" fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 45c11 0 22-7 29-16 7 9 18 16 29 16H19Zm8 8h42M19 67h58M31 53v14m34-14v14M43 67V56h10v11M48 25v4" />
            </svg>
          </span>
          <span><b>BEIJING <i>·</i> 2027</b><small>北京 · 元旦旅行</small></span>
        </a>
        <Nav section={route.section} />
        <div className="masthead-date"><span />12.31 — 01.03</div>
      </div>
    </header>
    <main data-view={focusView} onClickCapture={event => {
      const link = event.target instanceof Element && event.target.closest('a')
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || link.target) return
      if (link.hash.startsWith(location.hash + '/') && location.hash) {
        returnPoint.current = { parent: location.hash, child: link.hash, top: window.scrollY, index: Array.from(document.links).indexOf(link) }
      }
    }} onErrorCapture={event => {
      if (event.target instanceof HTMLImageElement) event.target.classList.add('image-unavailable')
    }} id="main-content" className={`site-container ${route.section === 'overview' ? 'overview-page' : ''}`} tabIndex={-1}>
      {storageError && <p className="storage-warning" role="alert"><CircleAlert size={16} aria-hidden="true" />{storageError}</p>}
      {route.section === 'overview' && <Overview now={now} state={state} onDay={openDay} dailyHref="#itinerary" />}
      {route.universal && <UniversalGuide state={state} update={setState} now={now} />}
      {route.palace && <PalaceGuide progress={state.palace} update={change => setState(previous => ({ ...previous, palace: change(previous.palace) }))} />}
      {route.citywalk && <CitywalkGuide selected={state.winterWalk} times={state.times} onSelect={walk => setState(previous => ({ ...previous, winterWalk: walk }))} />}
      {route.section === 'dining' && <DiningGuide key={route.restaurantId ?? 'dining'} restaurantId={route.restaurantId} state={state} update={setState} />}
      {route.section === 'itinerary' && !route.universal && !route.palace && !route.citywalk &&
        <Itinerary day={selectedDay} detailId={route.detailId} onDay={openDay} today={local.date} time={local.time} state={state} update={setState} />}
      {route.section === 'places' && <Places />}
      {route.section === 'checklist' && <Checklist park={state.park} values={state.checklist} onToggle={id => setState(previous => ({
        ...previous, checklist: { ...previous.checklist, [id]: !previous.checklist[id] },
      }))} onReset={reset} />}
    </main>
    <footer className="site-footer site-container">
      <span>BEIJING · 2027</span>
      <span>雪后故宫摄影 <a href="https://commons.wikimedia.org/wiki/File:Forbidden_City_after_snow_(20200106114634).jpg" target="_blank" rel="noreferrer">N509FZ</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a></span>
    </footer>
    <Nav section={route.section} mobile />
  </>
}

createRoot(document.getElementById('root')!).render(<App />)

if (import.meta.env.PROD && import.meta.env.MODE === 'private' && window.location.protocol !== 'file:' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(error => {
      console.warn('离线缓存注册失败', error)
    })
  })
}
