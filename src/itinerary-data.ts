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
  stops?: string[]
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
    title: '抵京与铜锅涮肉',
    englishTitle: 'ARRIVAL & LOCAL FLAVOURS',
    forecast: '晴 · −10 至 1°C',
    goal: '高铁上看小桌排队，叫车前选好门店。吃过涮肉就去环球诺金。',
    overview: '杭州东 → 北京南 → 鸦儿李记武圣路店 → 环球诺金',
    dining: '鸦儿李记武圣路店',
    stay: '北京环球度假区诺金度假酒店',
    timeline: [
      { id: 'hangzhou-east-arrival', time: '14:15—14:25', start: '14:15', end: '14:25', title: '抵达杭州东站，候车', type: 'estimated', placeId: 'hangzhou-east', key: true },
      { id: 'g550-departure', time: '14:58', start: '14:58', title: 'G550 出发', type: 'fixed', placeId: 'hangzhou-east', key: true },
      { id: 'queue-check', time: '18:30', start: '18:30', title: '查看两店小桌排队', type: 'estimated', note: '对比武圣路和赵公口，先看叫号速度。' },
      { id: 'queue-estimate', time: '19:00', start: '19:00', title: '估算取号时机', type: 'estimated', note: '结合前面桌数、叫号速度和列车预计到站时间。' },
      { id: 'queue-number', time: '19:15—19:30', start: '19:15', end: '19:30', title: '视进度线上取号', type: 'estimated', note: '只是参考窗口，叫号快就晚些取，避免过号。' },
      { id: 'g550-arrival', time: '19:36', start: '19:36', title: '抵达北京南站', type: 'fixed', placeId: 'beijing-south', note: '带齐行李，按站内指引前往网约车上客区。', key: true },
      { id: 'beijing-south-pickup', time: '19:50 左右', start: '19:50', title: '选定门店再叫车', type: 'estimated', placeId: 'beijing-south', note: '武圣路能在 20:30 前入座且用餐时间充裕就优先去。晚点时选能正常接待且更早入座的一家。' },
      { id: 'taxi-to-yaer-li', time: '20:15—20:30', start: '20:15', end: '20:30', title: '预计抵达鸦儿李记武圣路店', type: 'estimated', placeId: 'yaer-li', note: '若已改去赵公口，按备选门店导航。' },
      mealTimeline('yaer-li', '铜锅涮肉 · 随入座时间调整'),
      { id: 'taxi-to-nuo', time: '21:40 左右', start: '21:40', title: '打车前往环球诺金', type: 'estimated', placeId: 'nuo' },
      { id: 'nuo-check-in', time: '22:15—22:40', start: '22:15', end: '22:40', title: '抵达诺金，办理入住', type: 'estimated', placeId: 'nuo', note: '确认早享时间、入口、核验方式及退房后行李寄存。', key: true },
      { id: 'day-one-rest', time: '23:00 左右', start: '23:00', title: '洗漱休息', type: 'estimated', note: '备好次日简单早餐，今晚不加夜游。' },
    ],
    timelineNote: '除车次外均为参考时间。两店都不能预订，可提前线上排队。',
    sections: [
      {
        id: featuredMeals['yaer-li'].detailId, title: '鸦儿李记武圣路店', status: '晚餐首选', placeId: 'yaer-li',
        intro: '先问跨年夜最晚接待和停止点餐时间。若 21:30 打烊，重新估算入座后能否从容吃完。',
        points: ['小桌等位过久且赵公口明显更快，就在北京南站改选。', '上车前决定，不在两家店之间转场。'],
      },
      { id: 'day-one-rides', title: '北京南站 → 晚餐 → 诺金', intro: '出站后打车到选定门店，餐后直达诺金。车程以跨年夜实际路况为准。', stops: ['yaer-li', 'yaer-li-zhaogongkou', 'nuo'] },
      { id: 'day-one-hotel', title: '北京环球度假区诺金度假酒店', placeId: 'nuo', intro: '不含早餐。入住时问清早享集合时间、通道和凭证，次早退房后寄存行李。' },
    ],
    notes: ['下车前备好外套、帽子和手套。早点休息，为次日提前入园留足睡眠。'],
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
    date: featuredMeals.kaorouwan.date,
    dateLabel: featuredMeals.kaorouwan.dateLabel,
    weekday: '周六',
    weekdayEnglish: 'SAT',
    title: '故宫、景山与老北京烤肉',
    englishTitle: 'THE IMPERIAL CITY',
    forecast: '多云 · −7 至 1°C',
    goal: '从午门走中轴线和外东路，出神武门登景山。万春亭看完风景，选好烤肉宛门店再下山。',
    overview: '故宫 → 景山 → 烤肉宛 → 东方君悦',
    dining: '烤肉宛南礼士路店 · 午晚餐合并',
    stay: '北京东方君悦大酒店',
    timeline: [
      { id: 'day-three-wake', time: '09:00', start: '09:00', title: '自然醒', type: 'estimated' },
      { id: 'day-three-breakfast', time: '09:20—10:15', start: '09:20', end: '10:15', title: '嘉宾轩早餐', type: 'estimated', placeId: 'grand-hyatt' },
      { id: 'day-three-hotel-morning', time: '10:15—10:40', start: '10:15', end: '10:40', title: '回房休息，轻装出行', type: 'estimated', placeId: 'grand-hyatt', note: '午晚餐合并，带少量巧克力、坚果和水。' },
      { id: 'meridian-gate-arrival', time: '10:40—11:30', start: '10:40', end: '11:30', title: '打车至东华门附近，步行到午门', type: 'estimated', placeId: 'donghua-gate', note: '在允许处下车，沿东筒子河路步行，留足安检时间。', key: true },
      { id: 'palace-walk', time: '11:30—14:50', start: '11:30', end: '14:50', title: '午门检票 · 中轴线与外东路', type: 'estimated', placeId: 'meridian-gate', note: '约 3 小时 20 分钟。三大殿、钟表馆和珍宝馆优先，后续可顺延。', key: true },
      { id: 'palace-to-park', time: '14:50—15:00', start: '14:50', end: '15:00', title: '神武门步行至景山南门', type: 'estimated', placeId: 'jingshan-south', note: '按现场指引过街，无需打车。' },
      { id: 'jingshan-walk', time: '15:00—15:45', start: '15:00', end: '15:45', title: '景山公园 · 登万春亭', type: 'estimated', placeId: 'jingshan', note: '南门经绮望楼登山。看完中轴线再下山，去南礼士路走西门，去北新桥走东门。' },
      { id: 'taxi-to-kaorouwan', time: '15:45—16:20', start: '15:45', end: '16:20', title: '景山西门打车去南礼士路店', type: 'estimated', placeId: 'kaorouwan', note: '西板桥附近按平台指引上车，含步行候车约 25–40 分钟。备选从东门去北新桥约 15–25 分钟。' },
      mealTimeline('kaorouwan', '烤肉宛 · 午晚餐合并'),
      { id: 'day-three-hotel-return', time: '17:30—18:00', start: '17:30', end: '18:00', title: '地铁返回东方君悦', type: 'estimated', placeId: 'nanlishilu-metro', note: '首选乘 1 号线至王府井。若在北新桥店，乘 5 号线至东单。' },
      { id: 'day-three-hotel-rest', time: '18:00 以后', start: '18:00', title: '嘉宾轩与酒店休息', type: 'estimated', placeId: 'grand-hyatt', note: '按体力选欢乐时光、泳池或回房休息，不另排景点。' },
    ],
    timelineNote: '故宫优先，参观超时就顺延景山与晚餐。风大、能见度低或仍感疲劳可跳过景山。',
    sections: [
      { id: 'palace-access', title: '东方君悦 → 午门', intro: '首选打车到东华门附近允许下车处，沿东筒子河路步行至午门。', points: ['全程步行可走王府井大街 → 东安门大街 → 东华门大街 → 东华门 → 护城河边 → 午门，无需绕行天安门广场。'], stops: ['donghua-gate', 'meridian-gate'] },
      { id: 'jingshan-visit', title: '景山公园 · 下山选哪一侧', status: '默认前往 · 约 45 分钟',
        intro: '神武门过街进南门，经绮望楼附近的登山步道到万春亭。向南俯瞰紫禁城，向北看中轴线。',
        points: ['观景结束前决定门店。西侧下山至西门，西板桥附近叫车去南礼士路。', '若换北新桥，走东侧下山到东门。周边有单行和停车限制，以平台允许的上车点为准。'],
        stops: ['shenwu-gate', 'jingshan-south', 'jingshan-west', 'jingshan-east'] },
      { id: featuredMeals.kaorouwan.detailId, title: '烤肉宛南礼士路店', status: '午晚餐', placeId: 'kaorouwan', intro: '先问 16 点左右是否供应招牌烤牛肉。搭配芝麻烧饼，不重复点羊肉。' },
      { id: 'metro-return', title: '两家门店 → 东方君悦', status: '均无需换乘',
        points: ['南礼士路站乘 1 号线八通线往环球度假区，经复兴门、西单、天安门西、天安门东至王府井。5 站，经东方广场回酒店，约 25–35 分钟。','北新桥站乘 5 号线往宋家庄，经张自忠路、东四、灯市口至东单。4 站，经东方广场回酒店，约 20–30 分钟。'],
        stops: ['nanlishilu-metro', 'wangfujing-metro', 'beixinqiao-metro', 'dongdan-metro'] },
      { id: 'skip-jingshan', title: '取消景山时怎么走', intro: '从神武门附近允许上车处直达烤肉宛。若叫车困难，故宫公交站乘 109 路往北京西站南广场，到西单路口南，步行到西单地铁站，换 1 号线到南礼士路。', placeId: 'shenwu-gate' },
      { id: 'day-three-evening', title: '东方君悦 · 嘉宾轩', placeId: 'grand-hyatt', intro: '欢乐时光按酒店实际时段安排，晚间自由休息。' },
    ],
    notes: ['带好购票证件原件。故宫内在允许进食处补充体力。睡前整理好行李。'],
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
  status: '大门票已购 · 场次待核',
  galleryNote: '钟表馆、珍宝馆均未购，计划当天补购，规则待确认。',
  hours: '淡季参考：08:30 开放，上午场最迟 12:00、下午场最早 11:00 检票。15:30 停止入院，15:40 两馆停止入馆，16:30 闭馆。',
  ticketUrl: 'https://ticket.dpm.org.cn/',
  duration: '3 小时 20 分钟',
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
    intro: '武圣路排队长且赵公口明显更快时切换。列车明显晚点，优先能正常接待且更早入座的一家。',
    restaurants: [{ name: '鸦儿李记 · 赵公口店', description: '距北京南站更近，同样不接受预订，可提前线上排队。', placeId: 'yaer-li-zhaogongkou' }],
  },
  'day-03': {
    intro: '南礼士路店不供应招牌烤牛肉、等位久、路堵或体力不足时，万春亭改走东门。',
    restaurants: [{ name: '烤肉宛饭庄 · 北新桥店', description: '未预订。东门打车约 15–25 分钟，近北新桥站 A 口。餐后乘 5 号线往宋家庄，4 站至东单，步行经东方广场回酒店。', placeId: 'kaorouwan-beixinqiao' }],
  },
}
