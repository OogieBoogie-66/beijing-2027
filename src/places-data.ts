import { restaurantProfiles } from './dining-content'
import { diningCredit, featuredMeals, hotels, money, moneyRange, trains, trip, type RestaurantId } from './trip-data'

export const placeCategories = [
  { id: 'attraction', label: '景点' },
  { id: 'restaurant', label: '餐厅' },
  { id: 'hotel', label: '酒店' },
  { id: 'station', label: '交通枢纽' },
] as const

export type PlaceCategory = (typeof placeCategories)[number]['id']

export interface Place {
  id: string
  name: string
  category: PlaceCategory
  dates: string
  priority: string
  city: '北京' | '杭州'
  mapName?: string
  mapUrl?: string
  phones?: string[]
  address?: string
  addressSource?: string
  recommendation: string
  budget?: string
  hours: string
  booking?: string
}

const [outboundTrain, returnTrain] = trains
const [nuoResort, grandHyatt] = hotels
const outboundFare = outboundTrain.price * trip.travelers
const returnFare = returnTrain.price * trip.travelers

function mealPlaceInfo(restaurantId: RestaurantId) {
  const { min, max, dateLabel } = featuredMeals[restaurantId]
  const profile = restaurantProfiles.find(restaurant => restaurant.id === restaurantId)
  const originalBudget = `¥${moneyRange(min, max)} / 两人`
  const budget = restaurantId === 'made-in-china'
    ? `${originalBudget}；若 ¥${diningCredit} 额度可全额使用，实付预计 ¥${moneyRange(min - diningCredit, max - diningCredit)}`
    : originalBudget
  return { dates: dateLabel, budget, phones: profile?.phone ? [profile.phone] : [], hours: profile?.hours ?? '营业与最后点单时段待核实', booking: profile?.booking }
}

export const places: readonly Place[] = [
  {
    id: 'universal',
    name: '北京环球影城',
    category: 'attraction',
    dates: '01.01',
    priority: '核心',
    city: '北京',
    address: '北京市通州区梨园镇北京环球度假区内',
    addressSource: 'https://www.universalbeijingresort.com/zh_CN/contact/contactus',
    recommendation: '重点体验哈利·波特与禁忌之旅、霸天虎过山车、侏罗纪世界大冒险及变形金刚：火种源争夺战。项目顺序随现场排队调整。',
    budget: '两人门票已确认',
    hours: '元旦园区 09:00–20:00。诺金早享已确认，入园时刻和项目看当日通知。',
  },
  {
    id: 'forbidden-city',
    name: '故宫博物院', mapName: '故宫博物院午门',
    category: 'attraction',
    dates: '01.02',
    priority: '核心',
    city: '北京',
    recommendation: '从午门进入，沿中轴线游览至神武门。三大殿后向东参观钟表馆、珍宝馆，全程约 3 小时 20 分钟。',
    budget: '普通门票 ¥80 / 两人',
    hours: '大门票已购，场次待核。计划 11:30 从午门检票，淡季 15:30 停止入院，16:30 闭馆。',
  },
  {
    id: 'meridian-gate',
    name: '故宫午门',
    category: 'attraction',
    dates: '01.02',
    priority: '入场节点',
    city: '北京',
    mapName: '故宫博物院午门',
    recommendation: '故宫行程入口，留出安检时间，观察宫城入口的空间组织、建筑体量与礼仪秩序。',
    budget: '随故宫门票',
    hours: '计划 11:30 检票，带预约证件原件，预留安检时间。',
  },
  {
    id: 'shenwu-gate',
    name: '故宫神武门',
    category: 'attraction',
    dates: '01.02',
    priority: '路线终点',
    city: '北京',
    mapName: '故宫博物院神武门',
    recommendation: '出宫按指引步行过街至景山南门。风大、能见度低或疲劳时可直接去烤肉宛。',
    budget: '随故宫门票',
    hours: '随故宫开放安排',
  },
  {
    id: 'jingshan',
    name: '景山公园 · 万春亭', mapName: '景山公园万春亭', category: 'attraction', dates: '01.02',
    priority: '默认前往', city: '北京', recommendation: '南望紫禁城，北看中轴。观景结束前选店，南礼士路走西门，北新桥走东门。风大、能见度低或疲劳可取消。',
    budget: '另购景山门票，以当日票价为准', hours: '预计 15:00–15:45，可顺延',
  },
  { id: 'donghua-gate', name: '故宫东华门附近', mapName: '故宫东华门', dates: '01.02', city: '北京', category: 'attraction', priority: '下车参考', recommendation: '附近允许处下车，沿东筒子河路步行至午门。', hours: '预留安检时间' },
  { id: 'jingshan-south', name: '景山公园南门', dates: '01.02', city: '北京', category: 'attraction', priority: '入口', recommendation: '由神武门过街，经绮望楼登万春亭。', hours: '约 15:00' },
  { id: 'jingshan-west', name: '景山公园西门', dates: '01.02', city: '北京', category: 'attraction', priority: '首选出口', recommendation: '西板桥附近允许处叫车去南礼士路店。', hours: '含候车步行约 25–40 分钟' },
  { id: 'jingshan-east', name: '景山公园东门', dates: '01.02', city: '北京', category: 'attraction', priority: '备选出口', recommendation: '按平台允许的上车点叫车去北新桥店。', hours: '约 15–25 分钟' },
  { id: 'nanlishilu-metro', name: '南礼士路地铁站', dates: '01.02', city: '北京', category: 'station', priority: '首选', recommendation: '1 号线八通线往环球度假区，5 站到王府井。', hours: '回酒店约 25–35 分钟' },
  { id: 'beixinqiao-metro', name: '北新桥地铁站A口', dates: '01.02', city: '北京', category: 'station', priority: '备选', recommendation: '5 号线往宋家庄，4 站到东单。', hours: '回酒店约 20–30 分钟' },
  { id: 'dongdan-metro', name: '东单地铁站', dates: '01.02', city: '北京', category: 'station', priority: '备选', recommendation: '从北新桥乘 5 号线至此，经东方广场回东方君悦。', hours: '餐后' },
  {
    id: 'treasure-gallery',
    name: '故宫珍宝馆',
    category: 'attraction',
    dates: '01.02',
    priority: '计划补购',
    city: '北京',
    recommendation: '尚未购买，当天补购规则待确认。',
    budget: '普通票 ¥10 / 人',
    hours: '预计 13:25–14:25，淡季 15:40 停止入馆',
  },
  {
    id: 'clock-gallery',
    name: '故宫钟表馆',
    category: 'attraction',
    dates: '01.02',
    priority: '计划补购',
    city: '北京',
    recommendation: '尚未购买，当天补购规则待确认。',
    budget: '普通票 ¥10 / 人',
    hours: '预计 12:50–13:25，淡季 15:40 停止入馆',
  },
  { id: 'beihai-south', name: '北海公园南门', category: 'attraction', dates: '01.03', priority: '漫游', city: '北京', recommendation: '11:00 从南门进，永安桥上看白塔。', hours: '淡季 06:30–20:00 · 大门票两人 ¥10' },
  { id: 'qionghua', name: '北海公园琼华岛', category: 'attraction', dates: '01.03', priority: '漫游', city: '北京', recommendation: '走岛东侧，不登白塔。', hours: '11:15–11:35' },
  { id: 'zhishan', name: '北海公园陟山桥', category: 'attraction', dates: '01.03', priority: '漫游', city: '北京', recommendation: '过桥去东岸，回望琼华岛。', hours: '11:35–11:45' },
  { id: 'haopujian', name: '北海公园濠濮间', category: 'attraction', dates: '01.03', priority: '漫游', city: '北京', recommendation: '重点看池水、假山、曲廊。', hours: '11:45–12:05 · 开放看现场' },
  { id: 'beihai-east', name: '北海公园东岸', category: 'attraction', dates: '01.03', priority: '漫游', city: '北京', recommendation: '沿东岸步道向北，隔水看白塔。', hours: '12:05–12:20' },
  { id: 'beihai-north', name: '北海公园北门', category: 'attraction', dates: '01.03', priority: '漫游', city: '北京', recommendation: '午餐休息后，向西约 180 米过街。', hours: '12:30 出园 · 13:10 继续走' },
  { id: 'gongwang', name: '恭王府博物馆', category: 'attraction', dates: '01.03', priority: '漫游', city: '北京', recommendation: '前海西街往西，只看外围。', hours: '13:10–13:30' },
  { id: 'liuyin', name: '柳荫街', category: 'attraction', dates: '01.03', priority: '漫游', city: '北京', recommendation: '向北到羊房胡同，左转去后海公园南门。', hours: '13:30–13:50' },
  { id: 'houhai-park', name: '后海公园南门', category: 'attraction', dates: '01.03', priority: '漫游', city: '北京', recommendation: '到水边左转，过沿湖小桥，湖在右侧。', hours: '13:50' },
  { id: 'ganlu', name: '甘露胡同', category: 'attraction', dates: '01.03', priority: '漫游', city: '北京', recommendation: '从后海北沿穿胡同，右转鼓楼西大街。', hours: '14:20–14:45' },
  { id: 'shichahai-metro', name: '什刹海地铁站A2口', category: 'station', dates: '01.03', priority: '返程', city: '北京', recommendation: '8 号线往瀛海至王府井。', hours: '15:05 进站' },
  { id: 'wangfujing-metro', name: '王府井地铁站', category: 'station', dates: '01.02 / 01.03', priority: '返程', city: '北京', recommendation: '2 日从南礼士路乘 1 号线到此，经东方广场回酒店。3 日乘 8 号线往瀛海到永定门外，换 14 号线往张郭庄。', hours: '3 日 16:00 前离开酒店' },
  {
    id: 'bell-drum-towers',
    name: '北京钟鼓楼',
    category: 'attraction',
    dates: '01.03',
    priority: '核心',
    city: '北京',
    recommendation: '14:45 看广场与双楼外观。14:55 向南步行去什刹海站。',
    budget: '广场免费',
    hours: '建筑开放及表演时间待核实',
  },
  {
    id: 'yandai',
    name: '烟袋斜街',
    category: 'attraction',
    dates: '街巷资料',
    priority: '不绕行',
    city: '北京',
    recommendation: '本次从广场直接去地铁，不进入烟袋斜街。',
    hours: '随步行路线安排',
  },
  {
    id: 'yinding',
    name: '银锭桥',
    category: 'attraction',
    dates: '01.03 · 近路',
    priority: '核心',
    city: '北京',
    recommendation: '看传统街巷与水系景观。',
    hours: '随步行路线安排',
  },
  {
    id: 'yaer-hutong',
    name: '鸦儿胡同',
    category: 'attraction',
    dates: '街巷资料',
    priority: '备选',
    city: '北京',
    recommendation: '步行感受老北京胡同文化。',
    hours: '随步行路线安排',
  },
  {
    id: 'houhai-north',
    name: '后海北岸',
    category: 'attraction',
    dates: '01.03 · 主线',
    priority: '核心',
    city: '北京',
    mapName: '后海北沿',
    recommendation: '沿湖看冬季水景与居民生活。',
    hours: '随步行路线安排',
  },
  {
    id: 'qianhai',
    name: '前海',
    category: 'attraction',
    dates: '01.03 · 主线',
    priority: '可选',
    city: '北京',
    mapName: '什刹海前海',
    recommendation: '按剩余时间决定是否延伸步行。',
    hours: '随步行路线安排',
  },
  {
    id: 'soong-ching-ling',
    name: '宋庆龄故居',
    category: 'attraction',
    dates: '01.03 · 主线',
    priority: '延伸备选',
    city: '北京',
    mapName: '中华人民共和国名誉主席宋庆龄同志故居',
    recommendation: '时间充裕时再考虑。',
    budget: '当日文化景点合计 ¥0–100 / 两人',
    hours: '开放情况待核实',
  },
  {
    id: 'shichahai-ice',
    name: '什刹海冰场',
    category: 'attraction',
    dates: '01.03 · 主线',
    priority: '可选',
    city: '北京',
    recommendation: '视实际开放情况与兴趣决定。',
    hours: '开放情况待核实',
  },
  {
    id: 'guozijian-street',
    name: '国子监街',
    category: 'attraction',
    dates: '文化备选',
    priority: '备选',
    city: '北京',
    recommendation: '看历史街巷和传统牌楼。',
    hours: '随步行路线安排',
  },
  {
    id: 'confucius-temple',
    name: '北京孔庙',
    category: 'attraction',
    dates: '文化备选',
    priority: '备选',
    city: '北京',
    mapName: '孔庙和国子监博物馆',
    recommendation: '了解儒家文化，重点看进士题名碑与大成殿。',
    budget: '当日文化景点合计 ¥0–100 / 两人',
    hours: '开放情况待核实',
  },
  {
    id: 'imperial-college',
    name: '国子监',
    category: 'attraction',
    dates: '文化备选',
    priority: '备选',
    city: '北京',
    mapName: '孔庙和国子监博物馆',
    recommendation: '了解古代教育制度，重点观察辟雍建筑。',
    budget: '当日文化景点合计 ¥0–100 / 两人',
    hours: '开放情况待核实',
  },
  {
    id: 'fangjia-hutong',
    name: '方家胡同',
    category: 'attraction',
    dates: '文化备选',
    priority: '可选',
    city: '北京',
    recommendation: '视剩余时间体验周边胡同生活。',
    hours: '随步行路线安排',
  },
  {
    id: 'wudaoying',
    name: '五道营胡同',
    category: 'attraction',
    dates: '文化备选',
    priority: '低优先',
    city: '北京',
    recommendation: '商业化程度较高，按当天兴趣决定是否经过。',
    hours: '随步行路线安排',
  },
  {
    id: 'lama-temple',
    name: '雍和宫',
    category: 'attraction',
    dates: '文化备选',
    priority: '替换备选',
    city: '北京',
    recommendation: '作为孔庙和国子监路线的替换方案。',
    budget: '当日文化景点合计 ¥0–100 / 两人',
    hours: '开放情况待核实',
  },
  {
    id: 'yaer-li', name: '清真·鸦儿李记·涮肉（武圣路店）', category: 'restaurant', ...mealPlaceInfo('yaer-li'),
    priority: '首选', city: '北京', mapName: '鸦儿李记涮肉武圣路店', address: '北京市朝阳区武圣东里甲51号',
    recommendation: '老北京铜锅涮肉。若 20:30 前可入座且能正常用餐，优先选这里。',
  },
  {
    id: 'yaer-li-zhaogongkou', name: '清真·鸦儿李记·涮肉（赵公口店）', category: 'restaurant', dates: '12.31',
    priority: '备选', city: '北京', mapName: '鸦儿李记涮肉赵公口店', address: '北京市丰台区定安路定安东里9号楼南侧',
    phones: ['010-67678700'], booking: '不接受预订 · 支持线上排队',
    recommendation: '离北京南站更近，晚点或武圣路久等时考虑。上车前定店。', hours: '跨年夜接待时间以门店为准',
  },
  {
    id: 'kaorouwan', name: '烤肉宛饭庄（南礼士路店）', category: 'restaurant', ...mealPlaceInfo('kaorouwan'),
    priority: '首选', city: '北京', mapUrl: 'https://www.amap.com/place/B000AA1AMW', address: '北京市西城区南礼士路58号',
    recommendation: '传统北京清真菜。景山西门打车到店，烤牛肉配芝麻烧饼。餐后从南礼士路站乘 1 号线回酒店。',
  },
  {
    id: 'kaorouwan-beixinqiao', name: '烤肉宛饭庄（北新桥店）', category: 'restaurant', dates: '01.02',
    priority: '备选', booking: '未预订', city: '北京', mapUrl: 'https://www.amap.com/place/B000A8UMFC',
    address: '北京市东城区雍和宫大街185号', phones: ['010-64069729', '010-64060828'], hours: '当日供应以门店为准',
    recommendation: '景山东门打车到店。近北新桥站 A 口，乘 5 号线至东单回酒店。',
  },
  {
    id: 'made-in-china',
    name: featuredMeals['made-in-china'].name,
    category: 'restaurant',
    ...mealPlaceInfo('made-in-china'), dates: '餐厅备选',
    priority: '备选',
    city: '北京',
    mapName: '北京东方君悦大酒店长安壹号',
    address: '北京市东城区东长安街1号 · 北京东方君悦大酒店1层',
    recommendation: 'Made in China。未排入第四天，可选半只北京烤鸭，搭配一道京菜和一道蔬菜。半只供应待确认。',
  },
  {
    id: 'nuo',
    name: nuoResort.name,
    category: 'hotel',
    dates: '12.31–01.01',
    priority: '已确定',
    city: '北京',
    address: '北京市通州区日出巷1号院诺金度假酒店',
    addressSource: 'https://www.universalbeijingresort.com/zh_CN/hotels/nuo-resort',
    recommendation: 'NUO Resort Hotel – Universal Beijing Resort。12 月 31 日入住，1 月 1 日退房并寄存行李，离园后取回。',
    hours: '预计 22:15–22:40 入住，不含早餐。含 4 人早享，两人自用已确认，问清入口、时间和行李领取地点。',
  },
  {
    id: 'grand-hyatt',
    name: grandHyatt.name,
    category: 'hotel',
    dates: '01.01–01.03',
    priority: '已确定',
    city: '北京',
    recommendation: 'Grand Hyatt Beijing。1 月 1 日入住，1 月 3 日退房后寄存行李，送站前取回。',
    hours: `包含两人嘉宾轩早餐及欢乐时光，具体权益时段和 ¥${diningCredit} 餐饮额度适用规则待核实`,
  },
  {
    id: 'beijing-south',
    name: outboundTrain.to,
    category: 'station',
    dates: '12.31 / 01.03',
    priority: '发到节点',
    city: '北京',
    recommendation: '去程出站后前往网约车上客区。返程预计 16:33–16:48 抵达铁路进站区。',
    budget: `往返车票合计 ¥${money(outboundFare + returnFare)} / 两人`,
    hours: `${outboundTrain.dateLabel} ${outboundTrain.id} 于 ${outboundTrain.arrival} 到达；${returnTrain.dateLabel} ${returnTrain.id} 于 ${returnTrain.departure} 发车，均已出票`,
  },
  {
    id: 'hangzhou-east', name: returnTrain.to, category: 'station', dates: '12.31 / 01.03', priority: '发到节点', city: '杭州',
    recommendation: `去程 14:15–14:25 到站候车。返程预计 ${trip.homeTime} 左右到家。`,
    budget: `去程 ¥${money(outboundFare)}，返程 ¥${money(returnFare)} / 两人`,
    hours: `${outboundTrain.id} 于 ${outboundTrain.departure} 发车，${returnTrain.id} 于 ${returnTrain.arrival} 到达，均已出票`,
  },
]

export const placeById = new Map(places.map((place) => [place.id, place]))
