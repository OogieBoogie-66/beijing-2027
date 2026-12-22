import type { TripState } from './state'
import type { ItineraryDay, TimelineEntry } from './itinerary-data'

const minutesPerDay = 24 * 60

export function isTimelineStart(time: unknown): time is string {
  return typeof time === 'string' && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)
}

export function clockMinutes(time: string) {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

function formatEndTime(minutes: number) {
  const clock = minutes % minutesPerDay
  const hours = String(Math.floor(clock / 60)).padStart(2, '0')
  const remainder = String(clock % 60).padStart(2, '0')
  return `${minutes >= minutesPerDay ? '次日 ' : ''}${hours}:${remainder}`
}

export function timelineTime(entry: TimelineEntry, customStart: unknown) {
  const adjusted = entry.type !== 'fixed' && isTimelineStart(customStart)
  const start = adjusted ? customStart : entry.start
  const originalStart = entry.start === undefined ? undefined : clockMinutes(entry.start)
  const originalEnd = entry.end === undefined ? undefined : clockMinutes(entry.end)
  const startMinutes = start === undefined ? undefined : clockMinutes(start)
  const duration = originalStart === undefined || originalEnd === undefined
    ? undefined : (originalEnd - originalStart + minutesPerDay) % minutesPerDay
  const endMinutes = startMinutes === undefined || duration === undefined ? undefined : startMinutes + duration
  return {
    adjusted, start, startMinutes, endMinutes,
    label: adjusted ? (endMinutes === undefined ? customStart : `${customStart}—${formatEndTime(endMinutes)}`) : entry.time,
  }
}

export function currentPlan(day: ItineraryDay, state: TripState, time: string) {
  const currentMinute = clockMinutes(time)
  const schedule = day.timeline.filter(entry => entry.type !== 'optional')
    .map(entry => ({ entry, ...timelineTime(entry, state.times[entry.id]) }))
  const pending = schedule.filter(({ entry }) => !state.completed[entry.id])
  const hasScheduledTime = schedule.some(item => item.startMinutes !== undefined)
  const timed = pending.flatMap(item => item.startMinutes === undefined ? [] : [{ item, startMinutes: item.startMinutes }])
    .sort((left, right) => left.startMinutes - right.startMinutes)
  const active = timed.filter(({ item, startMinutes }) =>
    item.endMinutes !== undefined && startMinutes <= currentMinute && currentMinute < item.endMinutes).at(-1)?.item
  const flex = hasScheduledTime && !active ? pending.find(item => {
    if (item.startMinutes !== undefined) return false
    const following = schedule.slice(schedule.indexOf(item) + 1).find(candidate => candidate.startMinutes !== undefined)
    return following?.startMinutes === undefined || following.startMinutes > currentMinute
  }) : undefined
  const upcoming = timed.find(({ startMinutes }) => active ? startMinutes > currentMinute : startMinutes >= currentMinute)?.item
  const next = flex && (!upcoming || pending.indexOf(flex) < pending.indexOf(upcoming)) ? flex : upcoming
  const target = active ?? next
  const flexibleDay = !active && !hasScheduledTime && pending.length > 0
  return { active, next, target, flexibleDay }
}
