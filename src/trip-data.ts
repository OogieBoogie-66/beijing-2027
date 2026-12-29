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
  { id: 'G550', label: '去程', date: '2026-12-31', dateLabel: '12月31日 周四', departure: '14:58', arrival: '19:36', from: '杭州东站', to: '北京南站', duration: '4小时38分钟', seatDetails: __RAIL_DETAILS__.G550, price: 568 },
  { id: 'G1097', label: '返程', date: '2027-01-03', dateLabel: '1月3日 周日', departure: '17:09', arrival: '22:14', from: '北京南站', to: '杭州东站', duration: '5小时05分钟', seatDetails: __RAIL_DETAILS__.G1097, price: 608, note: '预计 23:10 左右到家。两人票款按同价计算。' },
] as const

export const diningCredit = 200

export const featuredMeals = {
  'yaer-li': { name: '鸦儿李记', dayId: 'day-01', date: '2026-12-31', dateLabel: '12.31', timelineId: 'copper-hotpot-dinner', detailId: 'yaer-li-dinner', start: '20:20', end: '21:40', min: 220, max: 300, occasion: '晚餐' },
  kaorouwan: { name: '烤肉宛', dayId: 'day-03', date: '2027-01-02', dateLabel: '01.02', timelineId: 'kaorouwan-lunch', detailId: 'kaorouwan-meal', start: '16:20', end: '17:30', min: 220, max: 300, occasion: '午晚餐' },
  'made-in-china': { name: '长安壹号', dayId: 'day-04', date: '2027-01-03', dateLabel: '01.03', timelineId: 'made-in-china-lunch', detailId: 'made-in-china-meal', start: '', end: '', min: 450, max: 650, occasion: '备选' },
} as const

export type RestaurantId = keyof typeof featuredMeals

export function isFeaturedRestaurant(placeId: string | undefined): placeId is RestaurantId {
  return placeId !== undefined && Object.hasOwn(featuredMeals, placeId)
}

export const hotels = [
  { id: 'nuo', name: '北京环球度假区诺金度假酒店', english: 'NUO Resort Hotel – Universal Beijing Resort', dates: '2026.12.31 — 2027.01.01', nights: 1, inclusion: '不含早餐', benefits: ['含 4 人提前入园权益，两人自用已确认。入住时问清集合时间、入口和核验凭证。', '前一晚备好早餐。退房寄存行李，拍下寄存凭证，离园后取回。'], area: '环球度假区' },
  { id: 'hyatt', name: '北京东方君悦大酒店', english: 'Grand Hyatt Beijing', dates: '2027.01.01 — 2027.01.03', nights: 2, inclusion: '嘉宾轩权益', benefits: ['入住时核对两人嘉宾轩早餐、欢乐时光的时段和地点。', `¥${diningCredit} 餐饮额度，先问长安壹号能否使用、退房后如何结账。`, '1月2日晚留在酒店休息。1月3日退房寄存行李，漫游后回酒店取行李，16:00 前离店。'], area: '北京中心城区' },
] as const

export const diningOverview = [
  { date: featuredMeals['yaer-li'].dateLabel, morning: '杭州', lunch: '杭州', dinner: `${featuredMeals['yaer-li'].name}武圣路店` },
  { date: '01.01', morning: '简单早餐', lunch: '环球影城', dinner: '依游玩情况灵活决定' },
  { date: featuredMeals.kaorouwan.dateLabel, morning: '嘉宾轩', lunch: '烤肉宛 · 午晚餐', dinner: '嘉宾轩随意' },
  { date: featuredMeals['made-in-china'].dateLabel, morning: '嘉宾轩', lunch: '北海北门附近', dinner: '高铁途中' },
]

export const travelPrinciples = [
  '舒适优先，环球影城当天以外尽量自然醒。',
  '以历史文化、建筑、饮食和酒店体验为主，累了就回酒店休息。',
  '避开过度商业化街区，不专门安排咖啡和下午茶。',
  '游览优先，餐厅时间可随当天节奏调整。',
  '优先传统烹饪和地方风味，按两人食量点菜。',
]

export const budgetCategories = [
  { id: 'rail', label: '高铁', color: '#81383c' },
  { id: 'hotel', label: '住宿', color: '#a56f60' },
  { id: 'tickets', label: '景点门票', color: '#bba283' },
  { id: 'food', label: '餐饮', color: '#7e8063' },
  { id: 'local', label: '市内交通', color: '#5c6d65' },
] as const

export type BudgetCategory = typeof budgetCategories[number]['id']
export const money = (value: number) => new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 2 }).format(value)
export const moneyRange = (min: number, max: number) => min === max ? money(min) : `${money(min)}–${money(max)}`

export const checklistGroups = [
  { title: '门票', items: [
    { id: 'universal-booked', label: '环球影城双人门票已确认', done: true },
    { id: 'palace-booked', label: '1 月 2 日故宫大门票已购', done: true, url: 'https://ticket.dpm.org.cn/' },
    { id: 'palace-session', label: '核对故宫票面场次', detail: '计划 11:30 从午门检票。' },
    { id: 'gallery-rules', label: '确认钟表馆、珍宝馆当天补购规则' },
    { id: 'clock-ticket', label: '当天购买钟表馆门票' },
    { id: 'treasure-ticket', label: '当天购买珍宝馆门票' },
  ] },
  { title: '交通', items: [
    { id: 'outbound', label: '去程 G550 已出票', done: true },
    { id: 'inbound', label: '返程 G1097 已出票', done: true },
  ] },
  { title: '酒店', items: [
    { id: 'nuo', label: '诺金度假酒店 1 晚已预订', done: true },
    { id: 'hyatt', label: '东方君悦 2 晚已预订', done: true },
    { id: 'early-confirmed', label: '诺金双人提前入园权益已确认', done: true },
    { id: 'club', label: '核实嘉宾轩早餐及欢乐时光时段' },
    { id: 'credit', label: `确认 ¥${diningCredit} 餐饮额度使用规则`, detail: '入住时了解可用餐厅和有效期。' },
  ] },
  { title: '餐饮', items: [
    { id: 'meals', label: '重点餐厅已确定', done: true },
    { id: 'hotpot-branches', label: '鸦儿李记首选武圣路，备选赵公口', detail: '两店均不接受预订，可提前线上排队。', done: true },
    { id: 'wusheng-last-order', label: '确认武圣路店跨年夜最晚接待与停单时间' },
    { id: 'beef-branches', label: '烤肉宛首选南礼士路，备选北新桥', detail: '均未预订。', done: true },
    { id: 'beef-service', label: '确认南礼士路店 1 月 2 日 16 点左右供应招牌烤牛肉' },
  ] },
  { title: '行李', items: [
    { id: 'packing', label: '准备冬季衣物及旅行装备', detail: '防风外套、保暖中层、帽子、触屏手套、防滑鞋和充电宝。' },
  ] },
  { title: '出发前核实', items: [
    { id: 'palace-transfer', label: '故宫、景山与烤肉宛动线已确定', done: true },
    { id: 'planning', label: '四天整体行程已定稿', done: true },
    { id: 'universal-plan', label: '入住诺金时核对早享时间与开放项目' },
    { id: 'weather', label: '出发前复查天气及开放公告', detail: '两人带好购票所用的证件原件，提前保存车票和酒店地址。' },
  ] },
] satisfies { title: string; items: { id: string; label: string; done?: boolean; detail?: string; url?: string }[] }[]

export const checklistItems = checklistGroups.flatMap(group => group.items as { id: string; label: string; done?: boolean; detail?: string; url?: string }[])
