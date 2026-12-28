import { experiences } from './universal'
import { citywalkRoutes, type CitywalkRouteId } from './citywalk-data'
import { featuredMeals, type RestaurantId } from './trip-data'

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
  forecast: string
  goal: string
  overview: string
  dining: string
  stay: string
  timeline: TimelineEntry[]
  timelineNote: string
  sections: DaySection[]
  notes: string[]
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
    forecast: '晴 · −10 至 1°C',
    goal: '抵京后吃一顿铜锅涮肉，早点回诺金休息。下车前把外套、帽子和手套拿出来。',
    overview: '杭州前往北京',
    dining: '鸦儿李记铜锅涮肉',
    stay: '北京环球度假区诺金度假酒店',
    timeline: [
      { id: 'hangzhou-morning', time: '上午', title: '杭州自由安排', type: 'estimated' },
      { id: 'hangzhou-lunch', time: '12:00—13:00', start: '12:00', end: '13:00', title: '午餐', type: 'estimated' },
      { id: 'hangzhou-west-arrival', time: '14:15 前', start: '14:15', title: '抵达杭州西站', type: 'estimated', placeId: 'hangzhou-west', key: true },
      { id: 'g550-departure', time: '14:58', start: '14:58', title: 'G550 出发', type: 'fixed', placeId: 'hangzhou-west', key: true },
      { id: 'g550-arrival', time: '19:36', start: '19:36', title: '抵达北京南站', note: '带齐行李，按站内指引前往网约车上客区。', type: 'fixed', placeId: 'beijing-south', key: true },
      { id: 'beijing-south-pickup', time: '19:36—20:00', start: '19:36', end: '20:00', title: '出站、前往网约车上客区', type: 'estimated', placeId: 'beijing-south' },
      { id: 'taxi-to-yaer-li', time: '20:00—20:25', start: '20:00', end: '20:25', title: '打车前往鸦儿李记天坛店', type: 'estimated', placeId: 'yaer-li' },
      mealTimeline('yaer-li', '铜锅涮肉晚餐'),
      { id: 'taxi-to-nuo', time: '21:40—22:40', start: '21:40', end: '22:40', title: '打车前往诺金度假酒店', type: 'estimated', placeId: 'nuo' },
      { id: 'nuo-check-in', time: '22:40—23:10', start: '22:40', end: '23:10', title: '入住、洗漱', type: 'estimated', placeId: 'nuo', key: true },
      { id: 'day-one-rest', time: '23:10 左右', start: '23:10', title: '休息', type: 'estimated' },
    ],
    timelineNote: '杭州西出发，回程到杭州东。北京南出站留了 24 分钟，若取行李或候车慢，晚餐顺延，别赶路。',
    sections: [
      {
        id: featuredMeals['yaer-li'].detailId, title: '鸦儿李记·天坛店（龙潭湖）', status: '晚餐首选', placeId: 'yaer-li',
        intro: '天坛店营业至 22:30，预计 20:25 到店吃铜锅涮肉。',
        points: ['鲜切羊肉、手切羊肉', '麻酱蘸料、糖蒜、烧饼和适量蔬菜'],
      },
      {
        id: 'day-one-rides', title: '北京南站 → 晚餐 → 诺金',
        points: ['北京南站至餐厅约 15—25 分钟，¥20—35。', '餐厅至诺金度假酒店约 40—60 分钟，¥85—120。', '当天北京交通预算 ¥105—155。'],
      },
      {
        id: 'day-one-hotel', title: '北京环球度假区诺金度假酒店', placeId: 'nuo',
        intro: '到店后先问早享入口和时间，收好次日要寄存的行李。争取 23:10 休息，早上退房后直接寄存。',
      },
    ],
    notes: [
      '若天坛店排队较久，可改去赵公口店。两店都要久等，就在车站附近简餐后直奔诺金。',
      '晚餐后直接回酒店休息，当晚不安排跨年活动、其他景点或前往通州老城区觅食。',
    ],
  },
  {
    id: 'day-02',
    date: '2027-01-01',
    dateLabel: '01.01',
    weekday: '周五',
    weekdayEnglish: 'FRI',
    title: '奇幻与冒险',
    englishTitle: 'A DAY OF WONDER',
    forecast: '晴转多云 · −8 至 0°C',
    goal: '早享先玩一个核心项目，午后留给演出和街景。风大时去功夫熊猫区暖一暖。',
    overview: '北京环球影城全天',
    dining: '根据游玩情况灵活决定',
    stay: '北京东方君悦大酒店',
    timeline: [
      { id: 'universal-breakfast', time: '早晨', title: '起床、简单早餐', note: '从酒店通知的入园时刻往前推 75 分钟，起床后先吃早餐。', type: 'estimated' },
      { id: 'nuo-check-out', time: '入园前', title: '诺金退房、寄存行李', note: '早餐和整理约 30 分钟，退房寄存约 15 分钟，步行、安检和排队留 30 分钟。', type: 'estimated', placeId: 'nuo', key: true },
      { id: 'universal-entry', time: '上午', title: '利用提前入园权益进入环球影城', type: 'estimated', placeId: 'universal', key: true },
      { id: 'universal-lunch', time: '中午', title: '园区内午餐', type: 'estimated', placeId: 'universal' },
      { id: 'universal-afternoon', time: '下午', title: '游乐项目、主题区域、演出及拍照', type: 'estimated', placeId: 'universal' },
      { id: 'universal-exit', time: '晚间', title: '根据实际游玩情况决定离园时间', type: 'estimated', placeId: 'universal' },
      { id: 'nuo-luggage-pickup', time: '离园后', title: '诺金取行李', type: 'estimated', placeId: 'nuo', key: true },
      { id: 'grand-hyatt-check-in', time: '夜间', title: '打车前往东方君悦，办理入住', type: 'estimated', placeId: 'grand-hyatt', key: true },
    ],
    timelineNote: '门票和双人早享均已确认。前一晚问清入园时刻，留约 75 分钟吃早餐、退房、寄存和安检。',
    sections: [
      {
        id: 'universal-visit', title: '北京环球影城', placeId: 'universal', status: '全天游玩',
        intro: '按实时排队调整游玩顺序。优先级用于取舍，完成项目的数量随当天体验决定。',
        points: ['元旦园区 09:00–20:00，城市大道 07:00–22:00。以当天公告为准。', '用官方 App 看实时排队和演出，选一场两个人都想看的，先记下最晚入场时间。'],
      },
      {
        id: 'universal-meals', title: '全天餐饮安排',
        points: ['早餐：外卖或简单早餐。', '午餐：环球影城园区内解决。', '晚餐：可在园区、城市大道或返回酒店后灵活解决。'],
      },
      {
        id: 'day-two-hotel-transfer', title: '诺金 → 东方君悦', placeId: 'grand-hyatt',
        intro: '离园后回诺金取行李，给步行、取件和等车留约 30 分钟。去东方君悦的车程看实时导航，交通预算 ¥90—140。',
      },
    ],
    notes: [
      '暂不购买优速通。',
      '先看早享开放清单，再决定是否直奔霍格沃茨。',
      '连续玩过两个刺激项目就换一场演出。11 点多找室内座位，避开午餐高峰。',
      '离园先回诺金取行李。若抵店较晚，提前告知东方君悦。',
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
    forecast: '多云 · −7 至 1°C',
    goal: '故宫下午场已订。看过三大殿，向东逛钟表馆和珍宝馆，再从神武门出宫。',
    overview: '故宫中轴线、钟表馆、珍宝馆',
    dining: '玉华台、嘉宾轩',
    stay: '北京东方君悦大酒店',
    timeline: [
      { id: 'day-three-wake', time: '09:00', start: '09:00', title: '起床', type: 'estimated', note: '前晚若睡得迟，可压缩早餐后的整理时间。' },
      { id: 'day-three-breakfast', time: '09:20—10:15', start: '09:20', end: '10:15', title: '嘉宾轩早餐', type: 'estimated', placeId: 'grand-hyatt' },
      { id: 'day-three-hotel-morning', time: '10:15—10:45', start: '10:15', end: '10:45', title: '整理随身物品，备好小食和水', type: 'estimated', placeId: 'grand-hyatt' },
      { id: 'meridian-gate-arrival', time: '10:45—11:45', start: '10:45', end: '11:45', title: '前往故宫午门，预留安检时间', type: 'estimated', placeId: 'meridian-gate', key: true },
      { id: 'palace-walk', time: '11:45—15:30', start: '11:45', end: '15:30', title: '故宫游览', type: 'estimated', note: '午门验票后扫码购两馆票。先看三大殿，约 13:00 转东侧，14:40 前后往御花园方向走。', placeId: 'forbidden-city', key: true },
      { id: 'jingshan-walk', time: '出宫后', title: '景山公园', note: '14:45 前已出神武门、体力充足才考虑。15:30 前回到上车点。', type: 'optional', placeId: 'jingshan' },
      { id: 'taxi-to-yuhuatai', time: '15:30—16:00', start: '15:30', end: '16:00', title: '打车前往玉华台', note: '出神武门后按导航走到可上车处，再叫车去裕中西里店。等车久就顺延午餐。', type: 'estimated', placeId: 'yuhuatai' },
      mealTimeline('yuhuatai', '玉华台延迟午餐'),
      { id: 'day-three-hotel-return', time: '17:00—17:40', start: '17:00', end: '17:40', title: '返回东方君悦', type: 'estimated', placeId: 'grand-hyatt' },
      { id: 'day-three-hotel-rest', time: '17:40 以后', start: '17:40', title: '酒店休息', type: 'estimated', placeId: 'grand-hyatt' },
      { id: 'grand-club-evening', time: '傍晚', title: '嘉宾轩欢乐时光', type: 'estimated', placeId: 'grand-hyatt' },
      { id: 'day-three-hotel-evening', time: '晚间', title: '酒店自由活动', type: 'estimated', placeId: 'grand-hyatt' },
    ],
    timelineNote: '两馆优先，景山机动。午餐较晚，中途留 15 分钟在允许用餐处休息、补充体力。',
    sections: [
      {
        id: 'jingshan-visit', title: '景山公园', status: '可选', placeId: 'jingshan',
        intro: '俯瞰故宫建筑群及北京中轴线，根据游览进度和体力决定。',
      },
      {
        id: featuredMeals.yuhuatai.detailId, title: '玉华台饭庄 · 裕中西里店', status: '午餐首选', placeId: 'yuhuatai',
        intro: '传统淮扬菜，营业时间 11:00—21:00。用餐时间随故宫游览进度调整。',
        points: ['若供应，炝虎尾与响油鳝糊二选一。', '清炖狮子头、豆制品和时令蔬菜按当天菜单及份量取舍。'],
      },
      {
        id: 'day-three-evening', title: '东方君悦 · 嘉宾轩', placeId: 'grand-hyatt',
        intro: '傍晚安排嘉宾轩欢乐时光和酒店休息。若午餐较晚，可只享用饮品、小食。',
      },
    ],
    notes: [
      '仅预约故宫，可沿东筒子河经阙左门前往午门，随现场指引通行。',
      '故宫游览优先，午餐及餐厅备选随游览进度调整。',
      '嘉宾轩按到店时间和食量决定。睡前收好行李，次早只留洗漱用品。',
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
    forecast: '晴转多云 · −5 至 3°C',
    goal: '从北海白塔走到什刹海，把午后的光留给院墙、老树和湖边的人。15:05 进地铁，16:00 带行李离店。',
    overview: '北海公园、什刹海、钟鼓楼',
    dining: '北门附近午餐休息',
    stay: '返回杭州',
    timeline: [
      { id: 'day-four-wake', time: '09:00 左右', start: '09:00', title: '自然醒', type: 'estimated' },
      { id: 'day-four-breakfast', time: '09:20—10:15', start: '09:20', end: '10:15', title: '嘉宾轩早餐', type: 'estimated', placeId: 'grand-hyatt' },
      { id: 'grand-hyatt-check-out', time: '10:15—10:30', start: '10:15', end: '10:30', title: '退房、寄存行李', note: '前晚整理好行李，寄存凭证随身带。', type: 'estimated', placeId: 'grand-hyatt', key: true },
      { id: 'citywalk-arrival', time: '10:30—11:00', start: '10:30', end: '11:00', title: '打车到北海公园南门', type: 'estimated' },
      { id: 'beijing-citywalk', time: '11:00—12:30', start: '11:00', end: '12:30', title: '北海公园 · 南进北出', type: 'estimated', note: '永安桥看白塔，沿琼华岛东侧过陟山桥。11:45–12:05 留给濠濮间，再沿东岸向北。' },
      { id: 'north-gate-break', time: '12:30—13:10', start: '12:30', end: '13:10', title: '午餐与休息', note: '北门附近休息，出发前按风力和体力选线。', type: 'estimated', placeId: 'beihai-north' },
      ...afternoonWalk('A'),
      { id: 'day-four-hotel-return', time: '15:05—15:35', start: '15:05', end: '15:35', title: '地铁返回东方君悦', type: 'estimated', note: '什刹海站乘 8 号线往瀛海，王府井下车。含安检、候车和步行约 22–31 分钟。', placeId: 'grand-hyatt' },
      { id: 'grand-hyatt-luggage-pickup', time: '15:35—16:00', start: '15:35', end: '16:00', title: '先取行李，再休息', note: '拿到行李即可出发，遇到客流高峰不等整点。', type: 'estimated', placeId: 'grand-hyatt', key: true },
      { id: 'metro-to-south', time: '16:00', start: '16:00', title: '带行李离店去北京南站', note: '王府井乘 8 号线往瀛海，永定门外换 14 号线往张郭庄，至北京南站。', type: 'estimated', placeId: 'wangfujing-metro', key: true },
      { id: 'south-rail-entry', time: '16:33—16:48', start: '16:33', end: '16:48', title: '预计抵达铁路进站区', note: '距发车约 21–36 分钟，仍需安检、找检票口。时间紧先问站务人员能否走快速进站厅。', type: 'estimated', placeId: 'beijing-south' },
      { id: 'g1097-departure', time: '17:09', start: '17:09', title: 'G1097 出发', type: 'fixed', placeId: 'beijing-south', key: true },
      { id: 'g1097-arrival', time: '22:14', start: '22:14', title: '抵达杭州东站', type: 'fixed', placeId: 'hangzhou-east', key: true },
      { id: 'home-arrival', time: '23:10 左右', start: '23:10', title: '预计到家', type: 'estimated' },
    ],
    timelineNote: '全日步行约 6–7 公里。若 10:45 才离店，压缩北海拍照时间，或在北门改走银锭桥近路。',
    sections: [
      { id: 'park-ticket', title: '北海公园 · 大门票', placeId: 'beihai-south', intro: '淡季每人 ¥5，两人 ¥10。只看白塔外观，不买联票，不环湖。' },
      { id: 'day-four-travel', title: '东方君悦 → 北京南站', placeId: 'beijing-south', intro: '从酒店到铁路进站口预估 33–48 分钟。16:00 是带行李离店的时间。假期客流大，能早走就早走。' },
    ],
    notes: ['13:10 之后才结束午餐或路面湿滑，优先走近路。', '钟鼓楼以广场外观为主，不等 15:00 击鼓。', '步行、换乘和到站时间均为估算，以现场通行和列车信息为准。'],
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
  status: '下午场已预订',
  galleryNote: '入院后扫码购买钟表馆、珍宝馆门票，每馆每人 10 元，两人共 40 元。',
  ticketUrl: 'https://ticket.dpm.org.cn/',
  duration: '3 小时 45 分钟',
}

function afternoonWalk(walk: CitywalkRouteId): TimelineEntry[] {
  return citywalkRoutes[walk].stops.slice(6).map(stop => {
    const time = stop.id === 'yinding' ? '13:10—14:45' : stop.window!
    const [start, end] = time.split('—')
    return { id: 'walk-' + stop.id, time, start, end, title: stop.name, type: 'estimated', placeId: stop.placeId,
      note: stop.id === 'yinding' ? '预留到 14:45，走前海北沿、银锭桥，早到可提前返程。' : stop.summary }
  })
}

export function dayForWalk(day: ItineraryDay, walk: CitywalkRouteId): ItineraryDay {
  if (day.id !== 'day-04' || walk === 'A') return day
  return { ...day, timeline: day.timeline.flatMap(entry => entry.id === 'walk-gongwang' ? afternoonWalk(walk)
    : entry.id.startsWith('walk-') ? [] : [entry]) }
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
