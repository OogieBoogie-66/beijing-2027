import { experiences } from './universal'
import { citywalkRoutes, type CitywalkRouteId } from './citywalk-data'
import { diningCredit, featuredMeals, type RestaurantId } from './trip-data'

export type DayId = 'day-01' | 'day-02' | 'day-03' | 'day-04'
export type TimelineType = 'fixed' | 'estimated' | 'optional'

export interface TimelineEntry {
  id: string
  time: string
  start?: string
  end?: string
  title: string
  type: TimelineType
  note?: string
  placeId?: string
  key?: true
}

export interface DaySection {
  id: string
  title: string
  intro?: string
  status?: string
  points?: string[]
  placeId?: string
}

export interface ItineraryDay {
  id: DayId
  date: string
  dateLabel: string
  weekday: string
  weekdayEnglish: string
  title: string
  englishTitle: string
  goal: string
  overview: string
  dining: string
  stay: string
  timeline: TimelineEntry[]
  timelineNote: string
  sections: DaySection[]
  notes: string[]
  budgetNote?: string
}

function mealTimeline(restaurantId: RestaurantId, title: string): TimelineEntry {
  const { timelineId, start, end } = featuredMeals[restaurantId]
  return { id: timelineId, time: `${start}—${end}`, start, end, title, type: 'estimated', placeId: restaurantId }
}

export const itinerary: ItineraryDay[] = [
  {
    id: 'day-01',
    date: featuredMeals['yaer-li'].date,
    dateLabel: featuredMeals['yaer-li'].dateLabel,
    weekday: '周四',
    weekdayEnglish: 'THU',
    title: '抵达与烟火',
    englishTitle: 'ARRIVAL & LOCAL FLAVOURS',
    goal: '舒适抵达北京，体验老北京铜锅涮肉，入住诺金度假酒店，为次日环球影城做好准备。',
    overview: '杭州前往北京',
    dining: '鸦儿李记铜锅涮肉',
    stay: '北京环球度假区诺金度假酒店',
    timeline: [
      { id: 'hangzhou-morning', time: '上午', title: '杭州自由安排', type: 'estimated' },
      { id: 'hangzhou-lunch', time: '12:00—13:00', start: '12:00', end: '13:00', title: '午餐', type: 'estimated' },
      { id: 'hangzhou-west-arrival', time: '14:15 前', start: '14:15', title: '抵达杭州西站', type: 'estimated', placeId: 'hangzhou-west', key: true },
      { id: 'g550-departure', time: '14:58', start: '14:58', title: 'G550 出发', type: 'fixed', placeId: 'hangzhou-west', key: true },
      { id: 'g550-arrival', time: '19:36', start: '19:36', title: '抵达北京南站', type: 'fixed', placeId: 'beijing-south', key: true },
      { id: 'beijing-south-pickup', time: '19:36—20:00', start: '19:36', end: '20:00', title: '出站、前往网约车上客区', type: 'estimated', placeId: 'beijing-south' },
      { id: 'taxi-to-yaer-li', time: '20:00—20:25', start: '20:00', end: '20:25', title: '打车前往鸦儿李记天坛店', type: 'estimated', placeId: 'yaer-li' },
      mealTimeline('yaer-li', '铜锅涮肉晚餐'),
      { id: 'taxi-to-nuo', time: '21:40—22:40', start: '21:40', end: '22:40', title: '打车前往诺金度假酒店', type: 'estimated', placeId: 'nuo' },
      { id: 'nuo-check-in', time: '22:40—23:10', start: '22:40', end: '23:10', title: '入住、洗漱', type: 'estimated', placeId: 'nuo', key: true },
      { id: 'day-one-rest', time: '23:10 左右', start: '23:10', title: '休息', type: 'estimated' },
    ],
    timelineNote: '除高铁时间外，其余均为预计时间。',
    sections: [
      {
        id: featuredMeals['yaer-li'].detailId, title: '鸦儿李记·天坛店（龙潭湖）', status: '晚餐首选', placeId: 'yaer-li',
        intro: '老北京铜锅涮肉。确认晚间接待与最后点单时间后再出发。',
        points: ['鲜切羊肉、手切羊肉', '麻酱蘸料、糖蒜、烧饼和适量蔬菜'],
      },
      {
        id: 'day-one-rides', title: '北京南站 → 晚餐 → 诺金',
        points: ['北京南站至餐厅约 15—25 分钟，¥20—35。', '餐厅至诺金度假酒店约 40—60 分钟，¥85—120。', '当天北京交通预算 ¥105—155。'],
      },
      {
        id: 'day-one-hotel', title: '北京环球度假区诺金度假酒店', placeId: 'nuo',
        intro: '入住一晚，方便次日利用提前入园权益。简单解决早餐，退房后寄存行李，离园后取回。',
      },
    ],
    notes: [
      '核实鸦儿李记最后点单时间。',
      '根据列车实际到站时间及餐厅排队情况决定是否切换备选。',
      '晚餐后直接回酒店休息，当晚不安排跨年活动、其他景点或前往通州老城区觅食。',
    ],
    budgetNote: '两人当日餐饮与北京市内交通预算。高铁和酒店见总预算。',
  },
  {
    id: 'day-02',
    date: '2027-01-01',
    dateLabel: '01.01',
    weekday: '周五',
    weekdayEnglish: 'FRI',
    title: '奇幻与冒险',
    englishTitle: 'A DAY OF WONDER',
    goal: '把一整天留给北京环球影城，按排队和游玩体验决定项目及用餐。',
    overview: '北京环球影城全天',
    dining: '根据游玩情况灵活决定',
    stay: '北京东方君悦大酒店',
    timeline: [
      { id: 'universal-breakfast', time: '早晨', title: '起床、简单早餐', type: 'estimated' },
      { id: 'nuo-check-out', time: '入园前', title: '诺金退房、寄存行李', type: 'estimated', placeId: 'nuo', key: true },
      { id: 'universal-entry', time: '上午', title: '利用提前入园权益进入环球影城', type: 'estimated', placeId: 'universal', key: true },
      { id: 'universal-lunch', time: '中午', title: '园区内午餐', type: 'estimated', placeId: 'universal' },
      { id: 'universal-afternoon', time: '下午', title: '游乐项目、主题区域、演出及拍照', type: 'estimated', placeId: 'universal' },
      { id: 'universal-exit', time: '晚间', title: '根据实际游玩情况决定离园时间', type: 'estimated', placeId: 'universal' },
      { id: 'nuo-luggage-pickup', time: '离园后', title: '诺金取行李', type: 'estimated', placeId: 'nuo', key: true },
      { id: 'grand-hyatt-check-in', time: '夜间', title: '打车前往东方君悦，办理入住', type: 'estimated', placeId: 'grand-hyatt', key: true },
    ],
    timelineNote: '起床时间、提前入园时间、项目顺序和演出安排临近出发后更新。',
    sections: [
      {
        id: 'universal-visit', title: '北京环球影城', placeId: 'universal', status: '全天游玩',
        intro: '按实时排队调整游玩顺序。优先级用于取舍，完成项目的数量随当天体验决定。',
        points: ['实际园区营业时间、提前入园权益与适用项目待核实。', '两人门票预算 ¥1,300—1,600，实际成交价格待填写。'],
      },
      {
        id: 'universal-meals', title: '全天餐饮安排',
        points: ['早餐：外卖或简单早餐。', '午餐：环球影城园区内解决。', '晚餐：可在园区、城市大道或返回酒店后灵活解决。北京烤鸭安排在 1 月 3 日午餐。'],
      },
      {
        id: 'day-two-hotel-transfer', title: '诺金 → 东方君悦', placeId: 'grand-hyatt',
        intro: '离园后回诺金取行李，再打车前往东方君悦入住。交通预算 ¥90—140。',
      },
    ],
    notes: [
      '暂不购买优速通。',
      '确认提前入园权益、适用项目及实际园区营业时间。',
      '根据实时排队调整顺序，以游玩体验为优先。',
      '离园后返回诺金取行李。',
    ],
  },
  {
    id: 'day-03',
    date: featuredMeals.yuhuatai.date,
    dateLabel: featuredMeals.yuhuatai.dateLabel,
    weekday: '周六',
    weekdayEnglish: 'SAT',
    title: '宫阙与人文',
    englishTitle: 'THE IMPERIAL CITY',
    goal: '感受故宫的皇家建筑与历史文化，体验北京传统饭庄，晚上充分休息。',
    overview: '故宫、景山公园（可选）',
    dining: '玉华台、嘉宾轩',
    stay: '北京东方君悦大酒店',
    timeline: [
      { id: 'day-three-wake', time: '09:00', start: '09:00', title: '起床', type: 'fixed', note: '是否改为自然醒待确认。' },
      { id: 'day-three-breakfast', time: '09:20—10:15', start: '09:20', end: '10:15', title: '嘉宾轩早餐', type: 'estimated', placeId: 'grand-hyatt' },
      { id: 'day-three-hotel-morning', time: '10:15—11:00', start: '10:15', end: '11:00', title: '酒店休息、整理', type: 'estimated', placeId: 'grand-hyatt' },
      { id: 'meridian-gate-arrival', time: '11:00—11:45', start: '11:00', end: '11:45', title: '前往故宫午门，预留安检时间', type: 'estimated', placeId: 'meridian-gate', key: true },
      { id: 'palace-walk', time: '11:45—14:15', start: '11:45', end: '14:15', title: '故宫游览', type: 'estimated', note: '下午场待预约。', placeId: 'forbidden-city', key: true },
      { id: 'jingshan-walk', time: '14:15—15:00', start: '14:15', end: '15:00', title: '景山公园', type: 'optional', placeId: 'jingshan' },
      { id: 'taxi-to-yuhuatai', time: '15:00—15:30', start: '15:00', end: '15:30', title: '打车前往玉华台', type: 'estimated', placeId: 'yuhuatai' },
      mealTimeline('yuhuatai', '玉华台午餐'),
      { id: 'day-three-hotel-return', time: '16:30—17:10', start: '16:30', end: '17:10', title: '返回东方君悦', type: 'estimated', placeId: 'grand-hyatt' },
      { id: 'day-three-hotel-rest', time: '17:10 以后', start: '17:10', title: '酒店休息', type: 'estimated', placeId: 'grand-hyatt' },
      { id: 'grand-club-evening', time: '傍晚', title: '嘉宾轩欢乐时光', type: 'estimated', placeId: 'grand-hyatt' },
      { id: 'day-three-hotel-evening', time: '晚间', title: '酒店自由活动', type: 'estimated', placeId: 'grand-hyatt' },
    ],
    timelineNote: '故宫可以适当延长，跳过景山时可提前午餐。',
    sections: [
      {
        id: 'jingshan-visit', title: '景山公园', status: '可选', placeId: 'jingshan',
        intro: '俯瞰故宫建筑群及北京中轴线，根据游览进度和体力决定。',
      },
      {
        id: featuredMeals.yuhuatai.detailId, title: '玉华台饭庄 · 裕中西里店', status: '午餐首选', placeId: 'yuhuatai',
        intro: '传统淮扬菜，午后连续点单待确认。用餐时间随故宫游览进度调整。',
        points: ['若供应，炝虎尾与响油鳝糊二选一。', '清炖狮子头、豆制品和时令蔬菜按当天菜单及份量取舍。'],
      },
      {
        id: 'day-three-evening', title: '东方君悦 · 嘉宾轩', placeId: 'grand-hyatt',
        intro: '傍晚安排嘉宾轩欢乐时光和酒店休息。若午餐较晚，可只享用饮品、小食。',
      },
    ],
    notes: [
      '预约 1 月 2 日故宫下午场，提醒为 2026 年 12 月 26 日 19:50。',
      '故宫游览优先，午餐及餐厅备选随游览进度调整。',
      '核实玉华台午后连续点餐情况。',
      '返回东方君悦后安排酒店休息。',
    ],
  },
  {
    id: 'day-04',
    date: featuredMeals['made-in-china'].date,
    dateLabel: featuredMeals['made-in-china'].dateLabel,
    weekday: '周日',
    weekdayEnglish: 'SUN',
    title: '胡同与告别',
    englishTitle: 'OLD BEIJING, ONE LAST TIME',
    goal: '自然醒，体验老北京城市文化，享用北京烤鸭，从容返回杭州。',
    overview: '老北京文化 Citywalk',
    dining: '长安壹号北京烤鸭',
    stay: '返回杭州',
    timeline: [
      { id: 'day-four-wake', time: '09:00 左右', start: '09:00', title: '自然醒', type: 'estimated' },
      { id: 'day-four-breakfast', time: '09:20—10:15', start: '09:20', end: '10:15', title: '嘉宾轩早餐', type: 'estimated', placeId: 'grand-hyatt' },
      { id: 'grand-hyatt-check-out', time: '10:15—10:45', start: '10:15', end: '10:45', title: '整理行李、退房寄存', type: 'estimated', placeId: 'grand-hyatt', key: true },
      { id: 'citywalk-arrival', time: '10:45—11:15', start: '10:45', end: '11:15', title: '前往文化游览区域', type: 'estimated' },
      { id: 'beijing-citywalk', time: '11:15—12:45', start: '11:15', end: '12:45', title: '北京文化 Citywalk', type: 'estimated', note: '根据天气、体力和兴趣在两套方案中择一。' },
      { id: 'day-four-hotel-return', time: '12:45—13:15', start: '12:45', end: '13:15', title: '返回东方君悦', type: 'estimated', placeId: 'grand-hyatt' },
      mealTimeline('made-in-china', '长安壹号午餐'),
      { id: 'grand-hyatt-luggage-pickup', time: '14:30—15:15', start: '14:30', end: '15:15', title: '酒店休息、领取行李', type: 'estimated', placeId: 'grand-hyatt', key: true },
      { id: 'taxi-to-beijing-south', time: '15:15', start: '15:15', title: '出发前往北京南站', type: 'estimated', placeId: 'beijing-south', key: true },
      { id: 'beijing-south-return-arrival', time: '16:15 左右', start: '16:15', title: '抵达北京南站', type: 'estimated', placeId: 'beijing-south' },
      { id: 'g1097-departure', time: '17:09', start: '17:09', title: 'G1097 出发', type: 'fixed', placeId: 'beijing-south', key: true },
      { id: 'g1097-arrival', time: '22:14', start: '22:14', title: '抵达杭州东站', type: 'fixed', placeId: 'hangzhou-east', key: true },
      { id: 'home-arrival', time: '23:10 左右', start: '23:10', title: '预计到家', type: 'estimated' },
    ],
    timelineNote: '当天选择一条 Citywalk 路线。15:15 左右从酒店出发，返程车次 G1097 于 17:09 发车。',
    sections: [
      {
        id: featuredMeals['made-in-china'].detailId, title: '长安壹号 · Made in China', status: '午餐首选', placeId: 'made-in-china',
        intro: '午餐以北京烤鸭为核心。到店时段、半只供应与烤鸭预留一并确认。',
        points: ['优先看半只烤鸭、一道京菜和一道蔬菜，面点或甜品按食量决定。'],
      },
      {
        id: 'day-four-travel', title: '东方君悦 → 北京南站', placeId: 'beijing-south',
        intro: '午餐后在酒店领取行李，15:15 左右出发，预计 16:15 抵达北京南站。晚餐在高铁途中解决。',
      },
    ],
    notes: [
      '确认半只烤鸭是否供应及是否需要预留。',
      `确认 ${featuredMeals['made-in-china'].start} 到店是否能够正常完成用餐，并核实 ¥${diningCredit} 餐饮额度适用规则。`,
      '用餐后取行李，15:15 左右出发前往北京南站。',
      '游览以预留足够返程时间为准。',
    ],
    budgetNote: `如可使用 ¥${diningCredit} 餐饮额度，实际支出相应减少。`,
  },
]

export const universalProjectGroups = [
  ...(['S','A'] as const).map(rank => ({
    id: rank, title: rank === 'S' ? '核心项目' : '次优先项目',
    projects: experiences.filter(ride => ride.rank === rank && !ride.show).map(ride => ({id:ride.id, title:ride.name})),
  })),
  {
    id: 'flexible',
    title: '灵活项目',
    projects: [
      { id: 'themed-lands', title: '主题区域探索' },
      { id: 'park-shows', title: '园区演出' },
      { id: 'photos', title: '拍照' },
      { id: 'other-rides', title: '其他感兴趣的项目' },
    ],
  },
]

export const palaceVisit = {
  date: '2027-01-02',
  session: '下午场',
  status: '待预约',
  reminder: '2026 年 12 月 26 日 19:50',
  releaseNote: '预计 20:00 放票，以官方规则为准。',
  ticketUrl: 'https://ticket.dpm.org.cn/',
  duration: '2.5—3 小时',
}

export function timelinePlaceId(entry: TimelineEntry, walk: CitywalkRouteId) {
  if (entry.id === 'citywalk-arrival' || entry.id === 'beijing-citywalk') {
    return citywalkRoutes[walk].stops[0]?.placeId
  }
  return entry.placeId
}

interface RestaurantAlternatives {
  intro: string
  restaurants: { name: string; priority?: string; description: string; placeId?: string }[]
}

export const restaurantAlternatives: Partial<Record<DayId, RestaurantAlternatives>> = {
  'day-01': {
    intro: '根据列车实际到站时间及天坛店排队情况决定是否切换。',
    restaurants: [
      { name: '鸦儿李记赵公口店', description: '老北京铜锅涮肉。', placeId: 'yaer-li-zhaogongkou' },
    ],
  },
  'day-03': {
    intro: '在玉华台无法正常接待、排队过长或交通不便时使用备选。用餐时间随故宫游览进度调整。',
    restaurants: [
      { name: '同和居什刹海店', priority: 'A+', description: '传统鲁菜、糟熘鱼片、三不沾。', placeId: 'tongheju' },
      { name: '丰泽园珠市口店', priority: 'A+', description: '传统京鲁饭庄菜、葱烧海参。', placeId: 'fengzeyuan' },
      { name: '鸿宾楼朝阳门店', priority: 'A', description: '传统清真宴席菜。', placeId: 'hongbinlou' },
      { name: '砂锅居西四店', priority: 'A-', description: '老北京砂锅菜。', placeId: 'shaguoju' },
      { name: '晋阳饭庄', priority: 'B+', description: '山西风味。', placeId: 'jinyang' },
    ],
  },
}
