import { useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Phone } from 'lucide-react'
import { restaurantProfiles, type RestaurantId, type RestaurantProfile } from './dining-content'
import DiningOrder from './dining-order'
import { duckPhoto, hotpotPhoto, arrivalPhoto } from './editorial-food-media'
import { itinerary, restaurantAlternatives } from './itinerary-data'
import { PlaceActions, PlaceMapLink, PlacePhones } from './places'
import { placeById } from './places-data'
import type { TripState } from './state'
import { timelineTime } from './timeline-time'
import { checklistItems, diningCredit, diningOverview, featuredMeals, money, moneyRange } from './trip-data'
import { CheckRow, Disclosure, Kicker } from './ui'
import './dining-guide.css'

type UpdateTrip = (change: (previous: TripState) => TripState) => void
type DiningPhoto = NonNullable<typeof hotpotPhoto>
type DiningMode = 'visit' | 'reading'

const chapterPhotos = { 'yaer-li': hotpotPhoto, 'kaorouwan': arrivalPhoto, 'made-in-china': duckPhoto } satisfies Record<RestaurantId, DiningPhoto | undefined>
const diningChecklistIds = ['wusheng-last-order', 'beef-service', 'credit']

function MealPhoto({ photo, className = '', priority = false }: {
  photo: DiningPhoto | undefined; className?: string; priority?: boolean
}) {
  if (!photo) return null
  return <figure className={`dining-photo ${className}`}>
    <img src={`${import.meta.env.BASE_URL}${photo.src}`} alt={photo.alt} width={photo.width} height={photo.height}
      loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" />
    <figcaption>
      <span>{photo.caption}</span>
      <span><a href={photo.sourceUrl} target="_blank" rel="noreferrer">{photo.author}</a> · <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a></span>
    </figcaption>
  </figure>
}

function ChapterStamp({ restaurant }: { restaurant: RestaurantProfile }) {
  const date = featuredMeals[restaurant.id].date
  return <p className="dining-stamp">
    <span lang="en">Chapter {restaurant.chapter}</span>
    {restaurant.id !== 'made-in-china' && <time dateTime={date}>{date.replaceAll('-', '.')}</time>}
    <span>{restaurant.occasion}</span>
  </p>
}

function DiningChapter({ restaurant }: { restaurant: RestaurantProfile }) {
  return <article className={`dining-chapter dining-chapter-${restaurant.id}`}>
    <div className="dining-chapter-copy">
      <ChapterStamp restaurant={restaurant} />
      <p className="dining-kicker" lang="en">{restaurant.englishTheme}</p>
      <h3>{restaurant.theme}</h3>
      <p className="dining-chapter-name">{restaurant.name} <span>{restaurant.culinaryName}</span></p>
      <p className="dining-chapter-intro">{restaurant.intro}</p>
      <a href={`#dining/${restaurant.id}`} className="dining-text-link" aria-label={`打开${restaurant.name}用餐指南`}>
        用餐指南 <ArrowRight size={17} aria-hidden="true" />
      </a>
    </div>
    <MealPhoto photo={chapterPhotos[restaurant.id]} />
  </article>
}

function DiningSchedule() {
  return <section className="dining-schedule" aria-labelledby="dining-schedule-title">
    <Kicker>Four days</Kicker>
    <h2 id="dining-schedule-title">四日餐桌</h2>
    <table>
      <thead><tr><th scope="col">日期</th><th scope="col">早餐</th><th scope="col">午餐</th><th scope="col">晚餐</th></tr></thead>
      <tbody>{diningOverview.map(row => <tr key={row.date}>
        <th scope="row">{row.date}</th>
        {(['morning', 'lunch', 'dinner'] as const).map(meal => {
          const restaurant = restaurantProfiles.find(profile => {
            const visit = featuredMeals[profile.id]
            return visit.dateLabel === row.date && (meal === 'lunch' && visit.occasion === '午晚餐' || meal === 'dinner' && visit.occasion === '晚餐')
          })
          return <td key={meal}>{restaurant ? <a href={`#dining/${restaurant.id}`}>{row[meal]}</a> : row[meal]}</td>
        })}
      </tr>)}</tbody>
    </table>
  </section>
}

function DiningPreparation({ checked, update }: { checked: TripState['checklist']; update: UpdateTrip }) {
  const items = checklistItems.filter(item => diningChecklistIds.includes(item.id))
  return <section className="dining-preparation" aria-labelledby="dining-preparation-title">
    <Kicker>Before the meal</Kicker>
    <h2 id="dining-preparation-title">用餐准备</h2>
    <div>{items.map(item => <CheckRow key={item.id} checked={Boolean(checked[item.id])} onChange={() => update(previous => ({
      ...previous, checklist: { ...previous.checklist, [item.id]: !previous.checklist[item.id] },
    }))}>
      <span>{item.label}</span>{item.detail && <small>{item.detail}</small>}
    </CheckRow>)}</div>
    <a href="#checklist" className="dining-text-link">查看准备清单 <ArrowRight size={16} aria-hidden="true" /></a>
  </section>
}

function DiningHome({ state, update }: { state: TripState; update: UpdateTrip }) {
  const coverPhoto = restaurantProfiles.find(restaurant => restaurant.id === 'yaer-li')?.techniquePhoto ?? hotpotPhoto
  return <>
    <header className="dining-cover">
      <div className="dining-cover-copy">
        <p className="dining-cover-type" lang="en" aria-hidden="true">AT THE TABLE</p>
        <h1><span className="dining-visually-hidden" lang="en">AT THE TABLE </span>北京餐桌</h1>
        <p>从市井烟火，到百年饭庄，再到精致京味。</p>
        <nav className="meal-index" aria-label="直接查看餐厅">
          {restaurantProfiles.map(({ id, name }) => <a key={id} href={`#dining/${id}`}>
            <time>{id === 'made-in-china' ? '备选' : featuredMeals[id].dateLabel}</time>{name}<ArrowRight size={16} aria-hidden="true" />
          </a>)}
        </nav>
      </div>
      <MealPhoto photo={coverPhoto} className="dining-cover-media" priority />
    </header>
    <section className="dining-chapters" aria-labelledby="dining-chapters">
      <h2 id="dining-chapters" tabIndex={-1}>餐厅手记</h2>
      {restaurantProfiles.map(restaurant => <DiningChapter key={restaurant.id} restaurant={restaurant} />)}
    </section>
    <div className="dining-home-tools">
      <DiningSchedule />
      <DiningPreparation checked={state.checklist} update={update} />
    </div>
  </>
}

function priceLabel(restaurant: RestaurantProfile) {
  const { min, max } = featuredMeals[restaurant.id]
  return `¥${moneyRange(min, max)}`
}

function DiningAlternatives({ restaurant }: { restaurant: RestaurantProfile }) {
  const alternatives = restaurantAlternatives[featuredMeals[restaurant.id].dayId]
  if (!alternatives) return null
  return <Disclosure title="备选餐厅" meta={alternatives.restaurants[0]?.name}>
    <p>{alternatives.intro}</p>
    <ul className="dining-alternatives">
      {alternatives.restaurants.map(alternative => {
        const place = alternative.placeId && placeById.get(alternative.placeId)
        return <li key={alternative.name}>
          <div><strong>{alternative.name}</strong>{alternative.priority && <span>{alternative.priority}</span>}<p>{alternative.description}</p>{place && <><p>{place.address}</p><PlacePhones place={place} /></>}</div>
          {place && <PlaceMapLink place={place} />}
        </li>
      })}
    </ul>
  </Disclosure>
}

function DiningSources({ restaurant }: { restaurant: RestaurantProfile }) {
  if (!restaurant.sources?.length) return null
  return <Disclosure title="资料来源与核验" meta={restaurant.verifiedAt ? `查阅 ${restaurant.verifiedAt}` : undefined}>
    <ul className="dining-source-list">{restaurant.sources.map(source => <li key={source.url}>
      <a className="dining-text-link" href={source.url} target="_blank" rel="noreferrer">{source.label}<ArrowUpRight size={14} aria-hidden="true" /></a>
    </li>)}</ul>
  </Disclosure>
}

function DiningVisit({ restaurant, state, update }: { restaurant: RestaurantProfile; state: TripState; update: UpdateTrip }) {
  const visit = featuredMeals[restaurant.id]
  const day = itinerary.find(day => day.id === visit.dayId)
  const timelineEntry = day?.timeline.find(entry => entry.id === visit.timelineId)
  const schedule = timelineEntry ? timelineTime(timelineEntry, state.times[timelineEntry.id]) : undefined
  const place = placeById.get(restaurant.id)
  const start = schedule?.start ?? visit.start
  const end = schedule?.label.split('—')[1] ?? visit.end
  const defaultDishes = restaurant.plans[0]?.items.slice(0, restaurant.id === 'kaorouwan' ? 4 : 3).map(item => restaurant.dishes.find(dish => dish.id === item.dishId)?.name)
  return <div className="dining-visit">
    <section className="dining-service" aria-label="到店与订位">
      <div className="dining-service-start">
        <div>
          {!timelineEntry ? <><span>用餐安排</span><strong>备选</strong><span>未排入行程</span></> : <>
          <span>{schedule?.adjusted ? '已调整的用餐时间' : '预计用餐'}</span>
          <strong><time dateTime={`${visit.date}T${start}:00+08:00`}>{start}</time></strong>
          <span>预计用餐至 {end}</span></>}
        </div>
        <div>
          <span>两人参考价</span><strong>{priceLabel(restaurant)}</strong>
          {restaurant.id === 'made-in-china' && <span>¥{money(diningCredit)} 额度待确认</span>}
        </div>
      </div>
      <div className="dining-service-address">
        <p>{place?.address?.split(' · ').map((line, index) => (
          <span key={line}>{index > 0 && <span className="address-divider"> · </span>}{line}</span>
        )) ?? '地址待核实，可按店名导航'}</p>
        {place && <PlaceActions place={place} />}
      </div>
      <dl className="dining-service-list">
        <div><dt>{restaurant.phone ? '公开电话' : '门店电话'}</dt><dd>{restaurant.phone ? <a className="dining-text-link dining-phone" href={`tel:${restaurant.phone.replace(/[^+\d]/g, '')}`}><Phone size={15} aria-hidden="true" />{restaurant.phone}</a> : '待核实'}</dd></div>
        <div><dt>订位状态</dt><dd>{restaurant.booking}</dd></div>
        <div><dt>营业时段</dt><dd>{restaurant.hours ?? place?.hours ?? '待核实'}</dd></div>
      </dl>
      <div className="dining-service-urgent"><Kicker>{restaurant.id === 'made-in-china' ? '订位时问' : '用餐提示'}</Kicker><p>{restaurant.urgent}</p></div>
      <dl className="dining-service-list">
        {defaultDishes?.length ? <div><dt>默认组合</dt><dd>{defaultDishes.join('、')}</dd></div> : null}
        {restaurant.id === 'made-in-china' && <div><dt>额度估算</dt><dd>若可全额使用，实付参考 <strong>¥{moneyRange(visit.min - diningCredit, visit.max - diningCredit)}</strong>。</dd></div>}
      </dl>
      <p className="dining-visit-note">{restaurant.visitNote}</p>
      <div className="dining-service-details">
        <DiningAlternatives restaurant={restaurant} />
        <DiningSources restaurant={restaurant} />
      </div>
    </section>
    <DiningOrder restaurant={restaurant} selection={state.dining[restaurant.id]}
      onChange={change => update(previous => ({
        ...previous, dining: { ...previous.dining, [restaurant.id]: change(previous.dining[restaurant.id]) },
      }))} />
  </div>
}

function DiningReading({ restaurant }: { restaurant: RestaurantProfile }) {
  return <div className="dining-reading">
    <section className="dining-reading-hero">
      <div>
        <Kicker>{restaurant.englishTheme}</Kicker>
        <h2>{restaurant.theme}</h2>
        <p>{restaurant.intro}</p>
      </div>
      <MealPhoto photo={chapterPhotos[restaurant.id]} priority />
    </section>
    <section className="dining-topics" aria-label="饮食文化与技法">
      {restaurant.topics.map((topic, index) => <article key={topic.title}>
        <h3>{topic.title}</h3>
        <div>{topic.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
        {index === 0 && restaurant.techniquePhoto && <MealPhoto photo={restaurant.techniquePhoto} className="dining-technique-photo" />}
      </article>)}
    </section>
    <section className="dining-reading-dishes" aria-labelledby="dining-ingredient-title">
      <Kicker>At the table</Kicker>
      <h2 id="dining-ingredient-title">菜品与风味</h2>
      <div>{restaurant.dishes.map(dish => <article key={dish.id}>
        <p className="dining-dish-category">{dish.category} · {dish.priority}</p>
        <h3>{dish.name}</h3>
        <p>{dish.description}</p>
        <dl>
          {dish.technique && <div><dt>技法</dt><dd>{dish.technique}</dd></div>}
          {dish.flavour && <div><dt>风味</dt><dd>{dish.flavour}</dd></div>}
          {dish.texture && <div><dt>口感</dt><dd>{dish.texture}</dd></div>}
          <div><dt>供应</dt><dd>{dish.availability}</dd></div>
          <div><dt>价格</dt><dd>{dish.verifiedPrice === undefined ? '到店确认' : `已核实 ¥${money(dish.verifiedPrice)}`}</dd></div>
        </dl>
      </article>)}</div>
    </section>
    <DiningSources restaurant={restaurant} />
  </div>
}

function DiningDetail({ restaurant, state, update }: { restaurant: RestaurantProfile; state: TripState; update: UpdateTrip }) {
  const [mode, setMode] = useState<DiningMode>('visit')
  const modeChooser = useRef<HTMLDivElement>(null)
  const visit = featuredMeals[restaurant.id]
  const branch = placeById.get(restaurant.id)?.name.match(/（(.+?)）/)?.[1]

  function goToOrder() {
    const order = document.getElementById('dining-order')
    order?.focus({ preventScroll: true })
    order?.scrollIntoView({ block: 'start' })
  }

  function returnToVisit() {
    setMode('visit')
    modeChooser.current?.querySelector('button')?.focus({ preventScroll: true })
    modeChooser.current?.scrollIntoView({ block: 'start' })
  }

  return <div className={`dining-detail dining-detail-${restaurant.id}`}>
    <nav className="dining-breadcrumb" aria-label="餐桌位置">
      <a className="dining-text-link" href="#dining"><ArrowLeft size={16} aria-hidden="true" /> 北京餐桌</a>
      <a className="dining-text-link" href={restaurant.id === 'made-in-china' ? '#itinerary/day-04' : `#itinerary/${visit.dayId}/${visit.detailId}`}>当天行程 <ArrowUpRight size={15} aria-hidden="true" /></a>
    </nav>
    <header className="dining-detail-title">
      <ChapterStamp restaurant={restaurant} />
      <h1>{restaurant.name}</h1>
      <p>{restaurant.englishName && <><span lang="en">{restaurant.englishName}</span> · </>}{branch && <>{branch} · </>}{restaurant.culinaryName}</p>
    </header>
    <div className="dining-mode-select" ref={modeChooser}>
      <div role="group" aria-label="餐厅阅读模式">
        <button type="button" aria-pressed={mode === 'visit'} onClick={() => setMode('visit')}>现场用餐</button>
        <button type="button" aria-pressed={mode === 'reading'} onClick={() => setMode('reading')}>美食阅读</button>
      </div>
      {mode === 'visit' && <button className="dining-text-link" type="button" onClick={goToOrder}>两人点菜 <ArrowDown size={15} aria-hidden="true" /></button>}
    </div>
    {mode === 'visit' ? <DiningVisit restaurant={restaurant} state={state} update={update} /> : <>
      <DiningReading restaurant={restaurant} />
      <button className="dining-text-link dining-back-to-visit" type="button" onClick={returnToVisit}>返回现场用餐 <ArrowRight size={16} aria-hidden="true" /></button>
    </>}
  </div>
}

export default function DiningGuide({ restaurantId, state, update }: { restaurantId?: RestaurantId; state: TripState; update: UpdateTrip }) {
  const restaurant = restaurantProfiles.find(profile => profile.id === restaurantId)
  return <div className="dining-guide">
    {restaurant ? <DiningDetail key={restaurant.id} restaurant={restaurant} state={state} update={update} /> : <DiningHome state={state} update={update} />}
  </div>
}
