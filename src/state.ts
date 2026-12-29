import { useEffect, useRef, useState } from 'react'
import { diningExpenseId, isDiningSelection, type DiningSelection } from './dining-selection'
import { experiences, initialPark, preferences, decisions, ranks, landIds, type ParkState, type Land, type Rank } from './universal'
import { isTimelineStart } from './timeline-time'
import { budgetCategories, checklistItems, isFeaturedRestaurant, trip, type BudgetCategory, type RestaurantId } from './trip-data'

export type Expense = {
  id: string
  date: string
  category: BudgetCategory
  label: string
  amount: number
}

export type PalaceProgress = {
  currentId: string
  visited: Record<string, boolean>
  optionalChoices: Record<string, 'selected' | 'skipped' | 'undecided'>
}

export type TripState = {
  completed: Record<string, boolean>
  checklist: Record<string, boolean>
  walk: 'A' | 'B'
  winterWalk: 'A' | 'B'
  expenses: Expense[]
  notes: Record<string, string>
  times: Record<string, string>
  palace: PalaceProgress
  park: ParkState
  dining: Partial<Record<RestaurantId, DiningSelection>>
}

const storageKey = 'beijing-winter-guide-v1'

export function isDiningExpenseId(id: string) {
  const restaurantId = id.slice('dining-'.length)
  return id === 'dining-yuhuatai' || isFeaturedRestaurant(restaurantId) && id === diningExpenseId(restaurantId)
}

function defaultState(): TripState {
  return {
    completed: {},
    checklist: Object.fromEntries(checklistItems.filter(item => item.done).map(item => [item.id, true])),
    walk: 'A',
    winterWalk: 'A',
    expenses: [],
    notes: {},
    times: {},
    palace: { currentId: '', visited: {}, optionalChoices: { 'treasure-gallery': 'selected', 'clock-gallery': 'selected', jingshan: 'selected' } },
    dining: {},
    park: initialPark,
  }
}

type StoredTrip = { state: TripState; error: string; readable: boolean }

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function isExpense(value: unknown): value is Expense {
  return isRecord(value)
    && typeof value.id === 'string' && value.id.length > 0
    && typeof value.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value.date)
    && budgetCategories.some(category => category.id === value.category)
    && typeof value.label === 'string' && value.label.trim().length > 0
    && typeof value.amount === 'number' && Number.isFinite(value.amount)
    && (value.amount > 0 || (value.amount === 0 && isDiningExpenseId(value.id)))
}

function restoreTrip(record: Record<string, unknown>, defaults: TripState): StoredTrip {
  const invalidFields = new Set<string>()

  function readEntries<T>(value: unknown, name: string, isEntry: (entry: unknown) => entry is T): Record<string, T> {
    if (value === undefined) return {}
    if (!isRecord(value)) {
      invalidFields.add(name)
      return {}
    }

    const entries: [string, T][] = []
    for (const [key, entry] of Object.entries(value)) {
      if (isEntry(entry)) entries.push([key, entry])
      else invalidFields.add(name)
    }
    return Object.fromEntries(entries)
  }

  const isChecked = (entry: unknown): entry is boolean => typeof entry === 'boolean'
  const isText = (entry: unknown): entry is string => typeof entry === 'string'
  const isPalaceChoice = (entry: unknown): entry is PalaceProgress['optionalChoices'][string] => entry === 'selected' || entry === 'skipped' || entry === 'undecided'
  const palace = isRecord(record.palace) ? record.palace : {}
  if (record.palace !== undefined && !isRecord(record.palace)) invalidFields.add('故宫导览')
  if (palace.currentId !== undefined && !isText(palace.currentId)) invalidFields.add('当前建筑')

  const expenses = Array.isArray(record.expenses) ? record.expenses.filter(isExpense) : []
  if (record.expenses !== undefined && (!Array.isArray(record.expenses) || expenses.length !== record.expenses.length)) {
    invalidFields.add('消费记录')
  }

  const walk = record.walk === 'A' || record.walk === 'B' ? record.walk : defaults.walk
  if (record.winterWalk !== undefined && record.winterWalk !== 'A' && record.winterWalk !== 'B') invalidFields.add('冬日路线')
  if (record.walk !== undefined && record.walk !== walk) invalidFields.add('Citywalk 方案')

  const park = isRecord(record.park) ? record.park : {}
  if (record.park !== undefined && !isRecord(record.park)) invalidFields.add('环球影城')
  function parkField<T extends string>(key: keyof ParkState, choices: readonly T[], fallback:T):T {
    const value = park[key]
    const choice = choices.find(option => option === value)
    if (value !== undefined && choice === undefined) invalidFields.add('环球影城')
    return choice ?? fallback
  }
  function parkTime(key:'start'|'open'|'close') {
    const value = park[key]
    if (value === undefined || value === '') return ''
    if (isTimelineStart(value)) return value
    invalidFields.add('园区时间')
    return ''
  }
  const times = readEntries(record.times, '行程时间', isTimelineStart)
  const completed = readEntries(record.completed, '行程进度', isChecked)
  // 只继承原时间调整，不把旧餐厅的勾选或菜品套给新门店。
  for (const [oldId, newId] of [['hangzhou-west-arrival', 'hangzhou-east-arrival'], ['taxi-to-yuhuatai', 'taxi-to-kaorouwan'], ['yuhuatai-lunch', 'kaorouwan-lunch']]) {
    if (oldId in times) {
      times[newId] ??= times[oldId]
      delete times[oldId]
    }
  }
  if ('hangzhou-west-arrival' in completed) completed['hangzhou-east-arrival'] ??= completed['hangzhou-west-arrival']
  const state: TripState = {
    ...record,
    park: {
      opening: parkField('opening',['','limited',...experiences.filter(ride=>ride.guide).map(ride=>ride.id)],''),
      indoors: park.indoors === true,
      area: parkField<Land | ''>('area', ['', ...landIds], ''),
      preference: parkField('preference', preferences, initialPark.preference),
      start: parkTime('start'), open: parkTime('open'), close: parkTime('close'),
      waits: readEntries(park.waits, '排队记录', (entry): entry is ParkState['waits'][string] =>
        isRecord(entry) && typeof entry.minutes === 'number' && Number.isInteger(entry.minutes) && entry.minutes >= 0 && entry.minutes <= 1440
        && typeof entry.at === 'number' && Number.isFinite(new Date(entry.at).getTime())),
      flags: readEntries(park.flags, '游玩选择', (entry): entry is ParkState['flags'][string] => decisions.some(flag => flag === entry)),
      priorities: readEntries(park.priorities, '游玩优先级', (entry): entry is Rank => ranks.some(rank => rank === entry)),
    },
    completed,
    checklist: { ...defaults.checklist, ...readEntries(record.checklist, '准备清单', isChecked) },
    walk,
    winterWalk: record.winterWalk === 'B' ? 'B' : 'A',
    expenses,
    notes: readEntries(record.notes, '备注', isText),
    times,
    dining: readEntries(record.dining, '餐饮点菜', isDiningSelection),
    palace: {
      ...palace,
      currentId: isText(palace.currentId) ? palace.currentId : defaults.palace.currentId,
      visited: readEntries(palace.visited, '故宫游览进度', isChecked),
      optionalChoices: { ...defaults.palace.optionalChoices, ...readEntries(palace.optionalChoices, '故宫可选区域', isPalaceChoice) },
    },
  }
  const error = invalidFields.size
    ? `本地记录中的${[...invalidFields].join('、')}格式异常。已保留可读取的内容。`
    : ''
  return { state, error, readable: true }
}

function readState(): StoredTrip {
  const defaults = defaultState()
  let saved: string | null
  try {
    saved = localStorage.getItem(storageKey)
  } catch {
    return { state: defaults, error: '此浏览器无法读取本地旅行记录。', readable: false }
  }
  if (saved === null) return { state: defaults, error: '', readable: true }

  try {
    const record: unknown = JSON.parse(saved)
    if (!isRecord(record)) throw new Error('旅行记录应为对象')
    return restoreTrip(record, defaults)
  } catch {
    return { state: defaults, error: '本地旅行记录格式异常。当前显示默认行程。', readable: true }
  }
}

export function useTripState() {
  const [snapshot, setSnapshot] = useState(readState)
  const currentState = useRef(snapshot.state)
  const unsavedChanges = useRef(false)

  useEffect(() => {
    function syncStorage(event: StorageEvent) {
      if (unsavedChanges.current || (event.key !== storageKey && event.key !== null)) return
      const latest = readState()
      if (!latest.readable) return
      currentState.current = latest.state
      setSnapshot(latest)
    }

    window.addEventListener('storage', syncStorage)
    return () => window.removeEventListener('storage', syncStorage)
  }, [])

  function setState(update: (previous: TripState) => TripState) {
    const latest = readState()
    const previous = unsavedChanges.current || !latest.readable ? currentState.current : latest.state
    const state = update(previous)
    let error = ''
    try {
      if (!latest.readable) throw new Error(latest.error)
      if (latest.error) {
        const original = localStorage.getItem(storageKey)
        if (original !== null) localStorage.setItem(storageKey + '-backup-' + Date.now(), original)
        error = '原始异常记录已在本浏览器备份，本次修改已保存。'
      }
      localStorage.setItem(storageKey, JSON.stringify(state))
      unsavedChanges.current = false
    } catch {
      unsavedChanges.current = true
      error = '此浏览器无法保存本地记录，刷新页面后本次更改可能丢失。'
    }
    currentState.current = state
    setSnapshot({ state, error, readable: latest.readable })
  }

  return { state: snapshot.state, setState, storageError: snapshot.error, reset: () => setState(defaultState) }
}

const shanghaiClock = new Intl.DateTimeFormat('en-CA', {
  timeZone: trip.timezone, year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
})

export function beijingTime(date: Date) {
  const parts = Object.fromEntries(shanghaiClock.formatToParts(date).map(part => [part.type, part.value]))
  return { date: `${parts.year}-${parts.month}-${parts.day}`, time: `${parts.hour}:${parts.minute}` }
}

export function shanghaiTimestamp(date: string, time: string) {
  return Date.parse(`${date}T${time}:00+08:00`)
}
