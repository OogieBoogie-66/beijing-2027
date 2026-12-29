import { completionKey, earlyText, parkHref } from './universal'
import { ArrowUpRight, Pencil, X } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import {
  itinerary, palaceVisit, restaurantAlternatives, timelinePlaceId, universalProjectGroups,
  type DayId, type ItineraryDay, type TimelineEntry,
} from './itinerary-data'
import type { CitywalkRouteId } from './citywalk-data'
import { CitywalkEntry } from './citywalk-guide'
import { placeById } from './places-data'
import { mapUrlForPlace, PlaceActions, PlaceMapLink, PlacePhones } from './places'
import type { TripState } from './state'
import { currentPlan, isTimelineStart, timelineTime } from './timeline-time'
import { featuredMeals, isFeaturedRestaurant, moneyRange } from './trip-data'
import { CheckRow, Disclosure, dismissSheet, SectionHeading } from './ui'

type UpdateTrip = (change: (previous: TripState) => TripState) => void

interface ItineraryProps {
  day: ItineraryDay
  detailId?: string
  onDay: (day: DayId) => void
  today: string
  time: string
  state: TripState
  update: UpdateTrip
}

const timingLabels = { fixed: '固定', estimated: '预计', optional: '可选' }

function toggleCompletion(update: UpdateTrip, id: string) {
  update(previous => ({
    ...previous,
    completed: { ...previous.completed, [id]: !previous.completed[id] },
  }))
}

function TimelineRow({ node, current, day, customTime, completed, walk, update }: {
  node: TimelineEntry
  current: boolean
  day: ItineraryDay
  customTime: string | undefined
  completed: boolean
  walk: CitywalkRouteId
  update: UpdateTrip
}) {
  const [editing, setEditing] = useState(false)
  const editor = useRef<HTMLDialogElement>(null)
  const [draft, setDraft] = useState('')
  const editButton = useRef<HTMLButtonElement>(null)
  const placeId = timelinePlaceId(node, walk)
  const place = placeId ? placeById.get(placeId) : undefined
  const { adjusted, label: shownTime, start } = timelineTime(node, customTime)
  const [from, until] = shownTime.split('—')
  const [clock, qualifier] = from.split(' ')
  const rowClass = [
    'timeline-row', `is-${node.type}`, node.key && 'is-key', completed && 'is-complete',
  ].filter(Boolean).join(' ')

  useEffect(() => {
    if (editing) editor.current?.showModal()
  }, [editing])

  function closeEditor() {
    if (editor.current) dismissSheet(editor.current)
  }

  function saveTime(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!isTimelineStart(draft)) {
      event.currentTarget.reportValidity()
      return
    }
    update(previous => ({ ...previous, times: { ...previous.times, [node.id]: draft } }))
    closeEditor()
  }

  function restoreTime() {
    update(previous => {
      const times = { ...previous.times }
      delete times[node.id]
      return { ...previous, times }
    })
    closeEditor()
  }

  return (
    <li className={rowClass} aria-current={current ? 'step' : undefined} tabIndex={-1}>
      <div className="timeline-time">
        {start ? <time dateTime={`${day.date}T${start}:00+08:00`}>{clock}{qualifier && <span className="time-qualifier">{qualifier}</span>}{until && <span className="time-end">—{until}</span>}</time> : <span>{shownTime}</span>}
        <small>{adjusted ? (node.type === 'optional' ? '可选 · 已调整' : '已调整') : timingLabels[node.type]}</small>
      </div>
      <div className="timeline-entry">
        <CheckRow checked={completed} onChange={() => toggleCompletion(update, node.id)}>
          {node.title}
        </CheckRow>
        {placeId && isFeaturedRestaurant(placeId) && featuredMeals[placeId].timelineId === node.id &&
          <a className="text-link" href={`#dining/${placeId}`}>到店与点菜 <ArrowUpRight size={14} /></a>}
        {['queue-check', 'beijing-south-pickup'].includes(node.id) && <a className="text-link" href="#dining/yaer-li">两店电话与导航 <ArrowUpRight size={14} /></a>}
        {node.id === 'jingshan-walk' && <a className="text-link" href="#dining/kaorouwan">查两店与下山方向 <ArrowUpRight size={14} /></a>}
        {node.note && <p className="section-note">{node.note}</p>}
        {editing && <dialog className="time-sheet" ref={editor}
          onCancel={event => { event.preventDefault(); closeEditor() }}
          onClose={() => { setEditing(false); editButton.current?.focus({ preventScroll: true }) }} aria-label={`调整${node.title}的时间`}>
          <header>
            <div><small>原安排 · {node.time}</small><h3>{node.title}</h3></div>
            <button type="button" className="sheet-close" aria-label="取消" onClick={closeEditor}><X size={20} /></button>
          </header>
          <form className="timeline-edit" onSubmit={saveTime}>
            <label>
              <span>开始时间</span>
              <input type="time" required value={draft} onChange={event => setDraft(event.target.value)} />
            </label>
            <div>
              {adjusted && <button className="text-link" type="button" onClick={restoreTime}>恢复原时间</button>}
              <button className="outline-button" type="submit">保存时间</button>
            </div>
          </form>
        </dialog>}
      </div>
      <div className="timeline-actions">
        {place && <PlaceMapLink place={place} />}
        {node.type !== 'fixed' && (
          <button
            ref={editButton}
            className="timeline-edit-button"
            type="button"
            aria-haspopup="dialog"
            aria-label={`调整${node.title}的时间`}
            onClick={() => {
              setDraft(start ?? '')
              setEditing(true)
            }}
          >
            <Pencil size={14} aria-hidden="true" />
          </button>
        )}
      </div>
    </li>
  )
}

function UniversalSection({ state, update }: { state: TripState; update: UpdateTrip }) {
  return (
    <section className="content-section itinerary-feature">
      <SectionHeading title="环球影城项目" />
      <p className="section-note">优先级用于现场取舍，游玩顺序由实时排队及演出情况决定。</p>
      <div className="project-grid">
        {universalProjectGroups.map(group => (
          <section key={group.id}>
            <h3>{group.title}</h3>
            {group.projects.map(project => {
              const completionId = completionKey(project.id)
              return (
                <CheckRow key={project.id} checked={!!state.completed[completionId]} onChange={() => update(old => {
                  const flags = { ...old.park.flags }
                  delete flags[project.id]
                  return { ...old, park: { ...old.park, flags },
                    completed: { ...old.completed, [completionId]: !old.completed[completionId] } }
                })}>
                  {project.title}
                </CheckRow>
              )
            })}
          </section>
        ))}
      </div>
    </section>
  )
}

function PalaceBooking() {
  const [, month, day] = palaceVisit.date.split('-')

  return (
    <section className="content-section itinerary-feature">
      <SectionHeading title="故宫预约" />
      <div className="palace-reservation">
        <strong>{Number(month)} 月 {Number(day)} 日 · {palaceVisit.status}</strong>
        <p>计划 11:30 检票，带好预约证件原件。{palaceVisit.galleryNote}</p><p>{palaceVisit.hours}</p>
        <a className="text-link" href={palaceVisit.ticketUrl} target="_blank" rel="noreferrer">
          故宫官方票务 <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

function DayDetails({ day }: { day: ItineraryDay }) {
  const alternatives = restaurantAlternatives[day.id]

  return (
    <section className="content-section">
      <SectionHeading title="地点与安排" />
      <div className="details-stack">
        {day.sections.map(section => {
          const place = section.placeId ? placeById.get(section.placeId) : undefined
          const restaurantId = isFeaturedRestaurant(section.placeId) ? section.placeId : undefined
          const meal = restaurantId ? featuredMeals[restaurantId] : undefined
          return (
            <Disclosure id={section.id} key={section.id} title={meal && place ? place.name : section.title}
              meta={meal && place?.booking ? `${section.status} · ${place.booking}` : section.status}>
              <div className="day-detail">
                {section.intro && <p>{section.intro}</p>}
                {section.points && <ul>{section.points.map(point => <li key={point}>{point}</li>)}</ul>}
                {meal && place && <p>{place.address} · 两人参考价 ¥{moneyRange(meal.min, meal.max)}</p>}
                {restaurantId && <a className="place-action" href={`#dining/${restaurantId}`}>用餐指南与两人点菜 <ArrowUpRight size={15} aria-hidden="true" /></a>}
                {meal && place && <PlacePhones place={place} />}
                {place && <PlaceActions place={place} />}
                {section.stops && <div className="place-actions">{section.stops.map(id => {
                  const stop = placeById.get(id)
                  if (!stop) throw new Error(`行程导航缺少地点 ${id}`)
                  return <a className="place-action" key={id} href={mapUrlForPlace(stop)} target="_blank" rel="noreferrer">{stop.name}<ArrowUpRight size={15} /></a>
                })}</div>}
              </div>
            </Disclosure>
          )
        })}
        {alternatives && (
          <Disclosure title="餐厅备选" meta="按实际情况调整">
            <p>{alternatives.intro}</p>
            <ul className="alternatives-list">
              {alternatives.restaurants.map(restaurant => {
                const place = restaurant.placeId ? placeById.get(restaurant.placeId) : undefined
                return (
                  <li key={restaurant.name}>
                    <div><strong>{restaurant.name}</strong>{restaurant.priority && <small>{restaurant.priority}</small>}
                      <p>{restaurant.description}</p>{place && <><p>{place.address}</p><PlacePhones place={place} /></>}</div>
                    {place && <PlaceMapLink place={place} />}
                  </li>
                )
              })}
            </ul>
          </Disclosure>
        )}
      </div>
    </section>
  )
}

export default function Itinerary({ day, detailId, onDay, today, time, state, update }: ItineraryProps) {
  const plan = today === day.date ? currentPlan(day, state, time) : undefined
  useEffect(() => {
    if (!detailId) return
    const detail = document.getElementById(detailId)
    if (detail instanceof HTMLDetailsElement) {
      detail.open = true
      detail.querySelector('summary')?.focus({ preventScroll: true })
      detail.scrollIntoView({ block: 'start' })
    }
  }, [detailId])

  return (
    <div className="inner-page itinerary-page">
      <header className="itinerary-header">
        <h1>四日行程</h1><span aria-hidden="true">12.31 — 01.03</span>
      </header>

      <div className="day-selector" role="group" aria-label="行程日期"
        style={{ '--active-index': itinerary.indexOf(day) } as CSSProperties}>
        {itinerary.map(option => (
          <button
            className={`day-tab${option.date === today ? ' is-current' : ''}`}
            type="button"
            key={option.id}
            aria-pressed={day.id === option.id}
            aria-current={option.date === today ? 'date' : undefined}
            onClick={() => onDay(option.id)}
          >
            <time dateTime={option.date}>{option.dateLabel}</time>
            <span>{option.date === today ? '今天' : option.weekday}</span>

          </button>
        ))}
      </div>

      <header className="itinerary-day-heading" key={day.id + "-heading"}>
        <h2>{day.title}</h2>
        <p>{day.goal}</p>
        <a className="day-forecast" href="https://www.weather.com.cn/weather/101010100.shtml" target="_blank" rel="noreferrer">
          {day.forecast} <span>12 月 28 日预报</span><ArrowUpRight size={14} aria-hidden="true" />
        </a>
        {day.id === 'day-02' && <a className="park-entry" href={parkHref}>
          <span>环球影城现场助手<small>{earlyText(state.park)} · 七区攻略</small></span><ArrowUpRight size={20} />
        </a>}
        {day.id === 'day-03' && <a className="palace-entry-link" href="#itinerary/day-03/palace">
          <span><strong>故宫建筑导览</strong><small>中轴线与外东路 · 约 {palaceVisit.duration}</small></span>
          <ArrowUpRight size={20} aria-hidden="true" />
        </a>}
      </header>

      {day.id === 'day-04' && <CitywalkEntry selected={state.winterWalk} onSelect={walk => update(previous => ({ ...previous, winterWalk: walk }))} />}
      <div className="itinerary-grid" key={day.id}>
        <section className="content-section itinerary-timeline">
          <div className="schedule-heading"><h3>时间轴</h3>
            {plan?.target && <button className="text-link" type="button" onClick={() => {
              const row = document.querySelector<HTMLElement>('.timeline [aria-current="step"]')
              row?.focus({ preventScroll: true })
              row?.scrollIntoView({ block: 'center' })
            }}>{plan.active ? '当前' : '下一项'} · {plan.target.label} <ArrowUpRight size={16} /></button>}
          </div>
          <p className="section-note">{day.timelineNote}</p>
          <ol className="timeline">
            {day.timeline.map(node => (
              <TimelineRow current={plan?.target?.entry.id === node.id} key={node.id} node={node.id === 'universal-entry' ? { ...node, note: earlyText(state.park) + '。先看指定项目清单，再决定第一站。' } : node} day={day} customTime={state.times[node.id]}
                completed={!!state.completed[node.id]} walk={state.winterWalk} update={update} />
            ))}
          </ol>
        </section>
        <div className="itinerary-side">
          {day.id === 'day-02' && <UniversalSection state={state} update={update} />}
          {day.id === 'day-03' && <PalaceBooking />}
          <DayDetails day={day} />
          <section className="content-section itinerary-notes">
            <SectionHeading title="当日提醒" />
            <ul>{day.notes.map(note => <li key={note}>{note}</li>)}</ul>
            <label>
              <span>临时备注</span>
              <textarea className="travel-note" rows={3} value={state.notes[day.id] ?? ''} placeholder="记录当天留意的事"
                onChange={event => {
                  const note = event.target.value
                  update(previous => ({ ...previous, notes: { ...previous.notes, [day.id]: note } }))
                }} />
            </label>
          </section>
        </div>
      </div>
    </div>
  )
}
