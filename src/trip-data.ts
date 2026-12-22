export const trip = {
  name: '北京 · 元旦旅行',
  startDate: '2026-12-31',
  departureTime: '14:58',
  endDate: '2027-01-03',
  homeTime: '23:10',
  displayDates: 'DEC 31, 2026 — JAN 03, 2027',
  travelers: 2,
  days: 4,
  nights: 3,
  origin: '杭州',
  timezone: 'Asia/Shanghai',
} as const

export const trains = [
  { id: 'G550', label: '去程', date: '2026-12-31', dateLabel: '12月31日 周四', departure: '14:58', arrival: '19:36', from: '杭州西站', to: '北京南站', duration: '4小时38分钟', seatDetails: __RAIL_DETAILS__.G550, price: 568 },
  { id: 'G1097', label: '返程', date: '2027-01-03', dateLabel: '1月3日 周日', departure: '17:09', arrival: '22:14', from: '北京南站', to: '杭州东站', duration: '5小时05分钟', seatDetails: __RAIL_DETAILS__.G1097, price: 608, note: '预计 23:10 左右到家。两人票款按同价计算。' },
] as const

export const diningCredit = 200

export const featuredMeals = {
  'yaer-li': { name: '鸦儿李记', dayId: 'day-01', date: '2026-12-31', dateLabel: '12.31', timelineId: 'copper-hotpot-dinner', detailId: 'yaer-li-dinner', start: '20:25', end: '21:40', min: 220, max: 300, occasion: '晚餐' },
  yuhuatai: { name: '玉华台', dayId: 'day-03', date: '2027-01-02', dateLabel: '01.02', timelineId: 'yuhuatai-lunch', detailId: 'yuhuatai-meal', start: '15:30', end: '16:30', min: 250, max: 350, occasion: '午餐' },
  'made-in-china': { name: '长安壹号', dayId: 'day-04', date: '2027-01-03', dateLabel: '01.03', timelineId: 'made-in-china-lunch', detailId: 'made-in-china-meal', start: '13:15', end: '14:30', min: 450, max: 650, occasion: '午餐' },
} as const

export type RestaurantId = keyof typeof featuredMeals

export function isFeaturedRestaurant(placeId: string | undefined): placeId is RestaurantId {
  return placeId !== undefined && Object.hasOwn(featuredMeals, placeId)
}

export const hotels = [
  { id: 'nuo', name: '北京环球度假区诺金度假酒店', english: 'NUO Resort Hotel – Universal Beijing Resort', dates: '2026.12.31 — 2027.01.01', nights: 1, price: 1300, inclusion: '不含早餐', benefits: ['套餐含 4 人提前入园名额，实际使用及转让规则待确认。', '1月1日简单解决早餐，退房后寄存行李，离园后取回。'], area: '环球度假区' },
  { id: 'hyatt', name: '北京东方君悦大酒店', english: 'Grand Hyatt Beijing', dates: '2027.01.01 — 2027.01.03', nights: 2, price: 2379, inclusion: '嘉宾轩权益', benefits: ['两人嘉宾轩早餐及欢乐时光。', `¥${diningCredit} 餐饮额度，适用规则待确认。`, '1月2日晚留在酒店休息。1月3日退房寄存行李，午餐在长安壹号，离京前取回。'], area: '北京中心城区' },
] as const

export const diningOverview = [
  { date: featuredMeals['yaer-li'].dateLabel, morning: '杭州', lunch: '杭州', dinner: `${featuredMeals['yaer-li'].name}天坛店` },
  { date: '01.01', morning: '简单早餐', lunch: '环球影城', dinner: '依游玩情况灵活决定' },
  { date: featuredMeals.yuhuatai.dateLabel, morning: '嘉宾轩', lunch: featuredMeals.yuhuatai.name, dinner: '嘉宾轩欢乐时光' },
  { date: featuredMeals['made-in-china'].dateLabel, morning: '嘉宾轩', lunch: featuredMeals['made-in-china'].name, dinner: '高铁途中' },
]

export const travelPrinciples = [
  '舒适优先，环球影城当天以外尽量自然醒。',
  '以历史文化、建筑、饮食和酒店体验为主，累了就回酒店休息。',
  '避开过度商业化街区，不专门安排咖啡和下午茶。',
  '游览优先，餐厅时间可随当天节奏调整。',
  '优先传统烹饪和地方风味，不吃动物内脏。',
]

export const budgetCategories = [
  { id: 'rail', label: '高铁', color: '#81383c' },
  { id: 'hotel', label: '住宿', color: '#a56f60' },
  { id: 'tickets', label: '景点门票', color: '#bba283' },
  { id: 'food', label: '餐饮', color: '#7e8063' },
  { id: 'local', label: '市内交通', color: '#5c6d65' },
] as const

export type BudgetCategory = typeof budgetCategories[number]['id']
export type CostStatus = '已确认' | '预估' | '待确认' | '可选'
type BudgetLine = { label: string; category: BudgetCategory; min: number; max: number; status: CostStatus; date?: string; note?: string }

function featuredMealBudget(restaurantId: RestaurantId): BudgetLine {
  const { name, date, dateLabel, occasion, min, max } = featuredMeals[restaurantId]
  const basis = restaurantId === 'made-in-china' ? '（抵扣前）' : ''
  return { category: 'food', label: `${dateLabel} ${name}${occasion}${basis}`, date, min, max, status: '预估' }
}

export const budgetLines: BudgetLine[] = [
  ...trains.map(train => ({ category: 'rail' as const, label: train.label + '高铁 ' + train.id, min: train.price * trip.travelers, max: train.price * trip.travelers, status: '已确认' as const })),
  ...hotels.map(hotel => ({ category: 'hotel' as const, label: hotel.name, min: hotel.price, max: hotel.price, status: '已确认' as const })),
  { category: 'tickets', label: '环球影城两人门票', date: '2027-01-01', note: '实际成交价格待填写', min: 1300, max: 1600, status: '待确认' },
  { category: 'tickets', label: '故宫普通门票', date: '2027-01-02', min: 80, max: 80, status: '预估' },
  { category: 'tickets', label: '故宫额外展馆及景山公园', date: '2027-01-02', note: '可选', min: 0, max: 44, status: '可选' },
  { category: 'tickets', label: '最后一天文化景点', date: '2027-01-03', note: '取决于所选路线及项目', min: 0, max: 100, status: '可选' },
  featuredMealBudget('yaer-li'),
  { category: 'food', label: '01.01 早餐', date: '2027-01-01', min: 30, max: 60, status: '预估' },
  { category: 'food', label: '01.01 午餐及零食', date: '2027-01-01', min: 200, max: 350, status: '预估' },
  { category: 'food', label: '01.01 灵活晚餐', date: '2027-01-01', note: '实际灵活', min: 200, max: 500, status: '预估' },
  featuredMealBudget('yuhuatai'),
  { category: 'food', label: '01.02 嘉宾轩欢乐时光（酒店权益）', date: '2027-01-02', min: 0, max: 0, status: '已确认' },
  featuredMealBudget('made-in-china'),
  { category: 'food', label: '01.03 高铁晚餐', date: '2027-01-03', min: 60, max: 100, status: '预估' },
  { category: 'local', label: '杭州往返高铁站', min: 60, max: 120, status: '预估' },
  { category: 'local', label: '12.31 北京市内交通', date: '2026-12-31', min: 105, max: 155, status: '预估' },
  { category: 'local', label: '01.01 诺金至东方君悦', date: '2027-01-01', min: 90, max: 140, status: '预估' },
  { category: 'local', label: '01.02 市内交通', date: '2027-01-02', min: 60, max: 100, status: '预估' },
  { category: 'local', label: '01.03 市内及送站交通', date: '2027-01-03', min: 70, max: 120, status: '预估' },
]

export function sumBudget(lines: BudgetLine[]) {
  return lines.reduce((range, line) => ({ min: range.min + line.min, max: range.max + line.max }), { min: 0, max: 0 })
}

export const totalBudget = sumBudget(budgetLines)
export const confirmedBudget = sumBudget(budgetLines.filter(line => line.status === '已确认')).min
export const money = (value: number) => new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 2 }).format(value)
export const moneyRange = (min: number, max: number) => min === max ? money(min) : `${money(min)}–${money(max)}`

export const checklistGroups = [
  { title: '门票', items: [
    { id: 'palace-alert', label: '故宫门票预约提醒已设置', done: true },
    { id: 'universal', label: '确认环球影城门票', detail: '记录两人的实际购票金额。' },
    { id: 'palace', label: '12月26日预约故宫下午场', detail: '19:50 提醒，预计 20:00 放票。', url: 'https://ticket.dpm.org.cn/' },
  ] },
  { title: '交通', items: [
    { id: 'outbound', label: '去程 G550 已出票', done: true },
    { id: 'inbound', label: '返程 G1097 已出票', done: true },
  ] },
  { title: '酒店', items: [
    { id: 'nuo', label: '诺金度假酒店住宿方案已确定', done: true },
    { id: 'hyatt', label: '东方君悦住宿方案已确定', done: true },
    { id: 'early', label: '核实诺金提前入园权益', detail: '确认可使用名额、使用规则及适用项目。' },
    { id: 'club', label: '核实东方君悦嘉宾轩权益' },
    { id: 'credit', label: `确认 ¥${diningCredit} 餐饮额度使用规则` },
  ] },
  { title: '餐饮', items: [
    { id: 'meals', label: '重点餐厅已确定', done: true },
    { id: 'hotpot', label: '核实鸦儿李记最后点单时间' },
    { id: 'yuhuatai', label: '核实玉华台午后连续点餐情况' },
    { id: 'roast-duck', label: `预约${featuredMeals['made-in-china'].name}`, detail: `确认 ${featuredMeals['made-in-china'].start} 到店是否能正常完成午餐。` },
    { id: 'duck-reserve', label: '确认烤鸭预留规则', detail: '同时确认可否点半只。' },
  ] },
  { title: '行李', items: [
    { id: 'packing', label: '准备冬季衣物及旅行装备' },
  ] },
  { title: '出发前核实', items: [
    { id: 'planning', label: '四天整体行程已定稿', done: true },
    { id: 'universal-plan', label: '临近出发完善环球影城游玩策略' },
    { id: 'weather', label: '核实天气及景点开放情况' },
  ] },
] satisfies { title: string; items: { id: string; label: string; done?: boolean; detail?: string; url?: string }[] }[]

export const checklistItems = checklistGroups.flatMap(group => group.items as { id: string; label: string; done?: boolean; detail?: string; url?: string }[])
