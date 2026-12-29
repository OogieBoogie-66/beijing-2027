import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, MapPin } from 'lucide-react'
import { earlyText, parkHref } from './universal'
import { arrivalPhoto, duckPhoto, hotpotPhoto } from './editorial-food-media'
import { hyattPhoto, nuoPhoto, universalPhoto } from './editorial-stay-media'
import { dayForWalk, itinerary, timelinePlaceId, type DayId, type ItineraryDay } from './itinerary-data'
import { palaceDetailPhotos, type PalacePhoto } from './palace-guide-images'
import { placeById } from './places-data'
import { PlaceMapLink } from './places'
import { beijingTime, shanghaiTimestamp, type TripState } from './state'
import { currentPlan, timelineTime } from './timeline-time'
import { checklistItems, featuredMeals, hotels, isFeaturedRestaurant, money, trains, travelPrinciples, trip } from './trip-data'
import { Disclosure, Kicker } from './ui'
import './overview.css'

const mediaRoot = import.meta.env.BASE_URL
type OverviewPhoto = PalacePhoto & { mobileSrc?: string }
const departure = shanghaiTimestamp(trip.startDate, trip.departureTime)
const returnHome = shanghaiTimestamp(trip.endDate, trip.homeTime)

function NextPlan({ day, now, state, onDay }: { day: ItineraryDay; now: Date; state: TripState; onDay: (day: DayId) => void }) {
  const { time } = beijingTime(now)
  const { active, next, target, flexibleDay } = currentPlan(day, state, time)
  const placeId = target ? timelinePlaceId(target.entry, state.winterWalk) : flexibleDay ? day.sections[0]?.placeId : undefined
  const place = placeId ? placeById.get(placeId) : undefined
  const train = trains.find(ticket => ticket.date === day.date)
  const planLabel = active ? '当前计划' : next ? (next.startMinutes === undefined ? '待安排' : '下一项计划') : '今日安排'
  const dateTimeLabel = `${day.dateLabel} ${day.weekday} · 北京时间 ${time}`
  return <section className="next-plan" aria-label="当天行程">
    <div>
      <Kicker>当天行程 <span>{dateTimeLabel}</span></Kicker>
      <h2>{day.title}</h2>
    </div>
    <div className="next-plan-node">
      <span>{planLabel}</span>
      <strong>{target?.entry.title ?? (flexibleDay ? day.overview : '今日暂无后续计划')}</strong>
      {target && <span>{target.label}{target.entry.type === 'fixed' ? ' · 固定时间' : ' · 参考安排'}</span>}
      {target?.entry.note && <p className="next-plan-hint">{target.entry.note}</p>}
      {day.id === 'day-02' && <a className="text-link" href={parkHref}>环球影城现场助手 <ArrowUpRight size={15} /></a>}
      {flexibleDay && <span>按现场进度安排</span>}
      {day.id === 'day-04' && target && (target.entry.id.startsWith('walk-') || ['beijing-citywalk', 'north-gate-break'].includes(target.entry.id)) && <a className="text-link" href="#itinerary/day-04/citywalk">步行导览 · 方案 {state.winterWalk} <ArrowUpRight size={15} /></a>}
      {target?.entry.id === 'palace-walk' && <a className="text-link" href="#itinerary/day-03/palace">故宫建筑导览 <ArrowUpRight size={15} /></a>}
      {target && (target.entry.id.startsWith('queue-') || target.entry.id === 'beijing-south-pickup') && <a className="text-link" href="#dining/yaer-li">两店电话与导航 <ArrowUpRight size={15} /></a>}
      {target?.entry.id === 'jingshan-walk' && <a className="text-link" href="#dining/kaorouwan">查两店与下山方向 <ArrowUpRight size={15} /></a>}
      {isFeaturedRestaurant(placeId) && <a className="text-link" href={`#dining/${placeId}`}>到店与点菜 <ArrowUpRight size={15} /></a>}
      {active && next && <p className="next-plan-following">
        <span>接下来</span> {next.entry.title} <small>{next.label}</small>
      </p>}
    </div>
    <div className="next-plan-actions">
      <div className="next-plan-links">
        {place && <PlaceMapLink place={place} />}
        {train && <button className="text-link" type="button" onClick={() => scrollToOverviewSection(`rail-${train.id}`)}>{train.label}车票 <ArrowDown size={14} aria-hidden="true" /></button>}
      </div>
      <button className="solid-button" type="button" onClick={() => onDay(day.id)}>查看今日 <ArrowRight size={16} aria-hidden="true" /></button>
    </div>
  </section>
}

const chapters = {
  'day-01': {
    summary: '杭州东 → 北京南 · 鸦儿李记武圣路店 · 环球诺金',
    photo: hotpotPhoto,
  },
  'day-02': { summary: '北京环球影城 · 东方君悦', photo: universalPhoto },
  'day-03': { summary: '故宫与两馆 · 景山 · 烤肉宛南礼士路店', photo: palaceDetailPhotos['supreme-harmony-side'] },
  'day-04': {
    summary: '北海公园 · 什刹海 · 钟鼓楼',
    photo: {
      src: 'images/houhai-winter.webp', width: 1120, height: 840, alt: '冬日后海的石桥与沿岸街巷',
      caption: '冬日后海', author: 'EditQ', license: 'CC0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Houhai_Lake_in_winter_3.jpg',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
  },
} satisfies Record<DayId, { summary: string; photo: OverviewPhoto | undefined }>

const meals = [
  { placeId: 'yaer-li', photo: hotpotPhoto, title: '老北京铜锅涮肉', description: '首选武圣路店，鲜切羊肉下铜锅，配麻酱、糖蒜和烧饼。' },
  { placeId: 'kaorouwan', photo: arrivalPhoto, title: '炙子烤牛肉', description: '景山下山后去南礼士路店，趁热把葱香牛肉夹进芝麻烧饼。' },
  { placeId: 'made-in-china', photo: duckPhoto, title: '传统北京烤鸭', description: '酒店餐厅备选，留意鸭皮、鸭肉和片鸭技艺。' },
] as const

const stayEditorial = {
  nuo: { photo: nuoPhoto, dates: '12.31 — 01.01', placeId: 'nuo' },
  hyatt: { photo: hyattPhoto, dates: '01.01 — 01.03', placeId: 'grand-hyatt' },
} as const

function EditorialPhoto({ photo }: { photo: OverviewPhoto }) {
  return <figure className="editorial-photo">
    <picture className="editorial-photo-frame">
      {photo.mobileSrc && <source media="(max-width: 680px)" srcSet={`${mediaRoot}${photo.mobileSrc}`} />}
      <img src={`${mediaRoot}${photo.src}`} width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" decoding="async" />
    </picture>
    <figcaption>
      <span>{photo.caption}</span>
      <span className="editorial-photo-credit">
        <a href={photo.sourceUrl} target="_blank" rel="noreferrer">{photo.author}</a>
        <span> · </span><a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a>
      </span>
    </figcaption>
  </figure>
}

function scrollToOverviewSection(id: string) {
  const section = document.getElementById(id)
  section?.focus({ preventScroll: true })
  section?.scrollIntoView({ block: 'start' })
}

function Cover() {
  return <section className="editorial-cover" aria-labelledby="cover-title">
    <picture className="editorial-cover-image">
      <source media="(max-width: 680px)" srcSet={`${mediaRoot}images/forbidden-city-winter-mobile.webp`} />
      <img src={`${mediaRoot}images/forbidden-city-winter.webp`} width={2240} height={1493} alt="从景山俯瞰雪后的故宫中轴线" fetchPriority="high" />
    </picture>
    <div className="editorial-cover-type">
      <p className="editorial-cover-chinese">{trip.name}</p>
      <h1 id="cover-title" lang="en">BEIJING</h1>
      <div className="editorial-cover-facts">
        <p lang="en">{trip.displayDates}</p>
        <p>{trip.travelers} 人 <span>·</span> {trip.days} 天 {trip.nights} 晚</p>
      </div>
    </div>
    <p className="editorial-cover-caption"><MapPin size={13} aria-hidden="true" />景山视角 · 故宫雪景</p>
  </section>
}

function Prologue({ now, dailyHref }: { now: Date; dailyHref: string }) {
  const travelStarted = now.getTime() >= departure
  const travelEnded = now.getTime() >= returnHome
  const remainingMinutes = Math.max(0, Math.ceil((departure - now.getTime()) / 60000))
  const daysLeft = Math.floor(remainingMinutes / 1440)
  const hoursLeft = Math.floor(remainingMinutes % 1440 / 60)
  return <section className="editorial-prologue site-container" id="editorial-prologue">
    <div className="editorial-prologue-tools">
      <div><span>杭州 <ArrowRight size={13} aria-hidden="true" /> 北京</span><span className="countdown">
        {travelEnded ? '旅程已结束' : travelStarted ? '旅途中' : daysLeft > 0
          ? <>距出发 <strong>{daysLeft}</strong> 天 <strong>{String(hoursLeft).padStart(2, '0')}</strong> 小时</>
          : <>距出发 <strong>{hoursLeft}</strong> 小时 <strong>{remainingMinutes % 60}</strong> 分钟</>}
      </span></div>
      <nav aria-label="首页常用入口">
        <a href={dailyHref}>查看行程 <ArrowUpRight size={15} aria-hidden="true" /></a>
        <button type="button" onClick={() => scrollToOverviewSection('editorial-stays')}>酒店权益 <ArrowDown size={15} aria-hidden="true" /></button>
        <button type="button" onClick={() => scrollToOverviewSection('editorial-rail')}>往返高铁 <ArrowDown size={15} aria-hidden="true" /></button>
      </nav>
    </div>
    <nav className="winter-days" aria-label="按日期查看行程">
      {itinerary.map(day => <a href={`#itinerary/${day.id}`} key={day.id}>
        <time dateTime={day.date}>{day.dateLabel}</time>{day.title}
      </a>)}
    </nav>
  </section>
}

function Chapters() {
  return <section id="editorial-chapters" className="editorial-chapters site-container" aria-labelledby="editorial-chapters-title">
    <div className="editorial-chapters-heading">
      <h2 id="editorial-chapters-title">四日行程</h2>
      <p lang="en">31 DEC — 03 JAN</p>
    </div>
    {itinerary.map((entry, index) => {
      const chapter = chapters[entry.id]
      return <article key={entry.id} className={`editorial-chapter chapter-${entry.id}${chapter.photo ? '' : ' chapter-text-only'}`}>
        {chapter.photo && <EditorialPhoto photo={chapter.photo} />}
        <div className="editorial-chapter-copy">
          <div className="editorial-chapter-meta">
            <span>DAY 0{index + 1}</span>
            <time dateTime={entry.date}>{entry.dateLabel} <small>{entry.weekdayEnglish}</small></time>
          </div>
          <h3>{entry.title}</h3>
          <p>{chapter.summary}</p>
          <a className="editorial-link" href={`#itinerary/${entry.id}`} aria-label={`查看 ${entry.title} 行程`}>
            查看行程 <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          {entry.id === 'day-02' && <a className="editorial-link park-home-link" href={parkHref}>环球影城攻略 <ArrowUpRight size={17} /></a>}
        </div>
      </article>
    })}
  </section>
}

function RailSection() {
  return <section className="editorial-dark" id="editorial-rail" tabIndex={-1} aria-labelledby="editorial-rail-title">
    <div className="site-container editorial-rail-inner">
      <header><h2 id="editorial-rail-title">往返高铁</h2><p>杭州往返北京 <span>·</span> 北京时间</p></header>
      <div className="editorial-tickets">{trains.map(train => <article className="rail-ticket" key={train.id} id={`rail-${train.id}`} tabIndex={-1} aria-label={`${train.label} ${train.id} 车票`}>
        <header>
          <span className="editorial-ticket-service">{train.label} <strong>{train.id}</strong></span>
          <span className="editorial-ticket-issued"><Check size={14} aria-hidden="true" />已出票</span>
        </header>
        <p className="editorial-ticket-date">{train.dateLabel}</p>
        <div className="editorial-ticket-route">
          <div><time dateTime={`${train.date}T${train.departure}+08:00`}>{train.departure}</time><b>{train.from}</b></div>
          <div className="editorial-ticket-duration"><ArrowRight size={22} aria-hidden="true" /><small>{train.duration}</small></div>
          <div><time dateTime={`${train.date}T${train.arrival}+08:00`}>{train.arrival}</time><b>{train.to}</b></div>
        </div>
        <div className="editorial-ticket-details">
          <span>{train.seatDetails ? <>{train.seatDetails[0]} <span>·</span> {train.seatDetails[1]}</> : '车厢和座位请查看铁路 12306'}</span>
          <span>¥{money(train.price * trip.travelers)} <small>¥{money(train.price)}/人</small></span>
        </div>
        {'note' in train && <p className="editorial-ticket-note">{train.note}</p>}
      </article>)}</div>
    </div>
  </section>
}

function Stays({ state }: { state: TripState }) {
  const { times } = state
  return <section id="editorial-stays" tabIndex={-1} className="editorial-stays site-container" aria-labelledby="editorial-stays-title">
    <h2 id="editorial-stays-title">旅居北京</h2>
    <div className="editorial-stay-list">{hotels.map(hotel => {
      const stay = stayEditorial[hotel.id]
      const place = placeById.get(stay.placeId)
      const stayEvents = hotel.id === 'nuo'
        ? ['nuo-check-in', 'nuo-check-out', 'nuo-luggage-pickup']
        : ['grand-hyatt-check-in', 'day-three-breakfast', 'grand-club-evening', 'day-four-breakfast', 'grand-hyatt-check-out', 'grand-hyatt-luggage-pickup']
      const brandStart = hotel.id === 'nuo' ? hotel.name.indexOf('诺金') : -1
      return <article className={`editorial-stay stay-${hotel.id}${stay.photo ? '' : ' stay-text-only'}`} key={hotel.id}>
        {stay.photo ? <EditorialPhoto photo={stay.photo} /> : <p className="editorial-stay-date editorial-stay-folio">
          {stay.dates}<small>{hotel.area} · {hotel.nights} 晚</small>
        </p>}
        <div className="editorial-stay-copy">
          {stay.photo && <p className="editorial-stay-date">{stay.dates}<small>{hotel.area} · {hotel.nights} 晚</small></p>}
          <h3>{brandStart > 0 ? <>{hotel.name.slice(0, brandStart)}<wbr />{hotel.name.slice(brandStart)}</> : hotel.name}</h3>
          <p className="stay-inclusion">{hotel.inclusion}</p>
          {hotel.benefits.map(benefit => <p className="editorial-stay-benefit" key={benefit}>
            {benefit.split(/(?<=[，。])/).map(phrase => <span key={phrase}>{phrase}</span>)}
          </p>)}
          <Disclosure title="入住细节" meta="计划时间与行李寄存">
            <p>{hotel.english}</p>
            {hotel.id === 'nuo' && <a className="editorial-link" href={parkHref}>{earlyText(state.park)} · 查看攻略 <ArrowUpRight size={15} /></a>}
            <ol className="stay-times">{itinerary.flatMap(day => day.timeline.filter(node => stayEvents.includes(node.id)).map(node =>
              <li key={node.id}><time>{day.dateLabel} · {timelineTime(node, times[node.id]).label}</time>{node.title}</li>))}</ol>
            <p>以上为个人安排，设施开放和服务时段请在入住时向前台确认。</p>
          </Disclosure>
          {place && <PlaceMapLink place={place} />}
        </div>
      </article>
    })}</div>
  </section>
}

function MealFeature({ meal, featured = false }: { meal: (typeof meals)[number]; featured?: boolean }) {
  const { dateLabel, occasion, name, dayId, detailId } = featuredMeals[meal.placeId]
  return <article className={`editorial-meal ${featured ? 'editorial-meal-featured' : ''}${meal.photo ? '' : ' meal-text-only'}`}>
    {meal.photo && <EditorialPhoto photo={meal.photo} />}
    <div>
      <p className="editorial-meal-date">{meal.placeId === 'made-in-china' ? '备选餐厅' : dateLabel + ' ' + occasion}</p>
      <h3>{meal.title}</h3>
      <p className="editorial-meal-name">{name}</p>
      <p className="editorial-meal-description">{meal.description}</p>
      <div className="editorial-meal-actions">
        <a className="editorial-link" href={`#dining/${meal.placeId}`} aria-label={`查看${name}用餐指南`}>用餐指南 <ArrowRight size={15} aria-hidden="true" /></a>
        {meal.placeId !== 'made-in-china' && <a className="editorial-link" href={`#itinerary/${dayId}/${detailId}`} aria-label={`查看${name}用餐安排`}>行程安排 <ArrowUpRight size={15} aria-hidden="true" /></a>}
      </div>
    </div>
  </article>
}

function Dining() {
  const [leadMeal, ...otherMeals] = meals
  return <section className="editorial-table" id="editorial-table" aria-labelledby="editorial-table-title">
    <div className="site-container">
      <header><h2 id="editorial-table-title">北京餐桌</h2>
        <a className="editorial-link" href="#dining">进入北京餐桌 <ArrowRight size={16} aria-hidden="true" /></a>
      </header>
      <div className="editorial-meals">
        <MealFeature meal={leadMeal} featured />
        <div className="editorial-meal-sides">{otherMeals.map(meal => <MealFeature meal={meal} key={meal.placeId} />)}</div>
      </div>
    </div>
  </section>
}

function Planning({ done }: { done: number }) {
  return <div className="editorial-planning site-container" id="editorial-planning">
    <div className="editorial-planning-links">
      <a href="#checklist">
        <span>出发准备 <ArrowUpRight size={18} aria-hidden="true" /></span>
        <strong>{done} / {checklistItems.length} <small>项已完成</small></strong>
        <progress value={done} max={checklistItems.length} aria-label="待办事项完成进度" />
      </a>
    </div>
    <div className="editorial-travel-notes">
      <Disclosure title="旅行原则">
        <ul>{travelPrinciples.map(principle => <li key={principle}>{principle}</li>)}</ul>
      </Disclosure>
      <button type="button" className="editorial-link" onClick={() => {
        window.scrollTo(0, 0)
        document.getElementById('main-content')?.focus({ preventScroll: true })
      }}>返回页首 <ChevronDown size={16} aria-hidden="true" /></button>
    </div>
  </div>
}

export default function Overview({ now, state, onDay, dailyHref }: {
  now: Date; state: TripState; onDay: (day: DayId) => void; dailyHref: string
}) {
  const local = beijingTime(now)
  const day = itinerary.find(candidate => candidate.date === local.date)
  const done = checklistItems.filter(item => state.checklist[item.id]).length

  return <>
    {day && now.getTime() < returnHome && <div className="site-container editorial-today"><NextPlan day={dayForWalk(day, state.winterWalk)} now={now} state={state} onDay={onDay} /></div>}
    <Cover />
    <Prologue now={now} dailyHref={dailyHref} />
    <Chapters />
    <RailSection />
    <Stays state={state} />
    <Dining />
    <Planning done={done} />
  </>
}
