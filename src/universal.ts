import type { TripState } from './state'
import type { parkPhotos } from './universal-photos'

export const resort = 'https://www.universalbeijingresort.com/zh_CN/'
export const newYearHours = { open: '09:00', close: '20:00' }
export const parkHref = '#itinerary/day-02/universal'
export const verified = '2026.12.22'
export const lands = {
  potter: {
    name: '哈利·波特的魔法世界',
    slug: 'harrypotter',
    text: '从霍格莫德的屋顶看到城堡尖塔。室外街道适合黄昏再看，进城堡后放慢脚步看走廊与教室。',
    near: ['water', 'minion'],
  },
  transformer: {
    name: '变形金刚基地',
    slug: 'transformer',
    text: '钢轨从工业建筑间穿过。先看室外过山车是否运行，再决定要不要转入室内的 3D 战斗。',
    near: ['panda', 'jurassic'],
  },
  jurassic: {
    name: '侏罗纪世界努布拉岛',
    slug: 'jurassicworld',
    text: '穿过大门看山体、瀑布和潟湖。想看恐龙选室内大冒险，想从高处看岛选室外飞越。',
    near: ['transformer', 'hollywood'],
  },
  panda: {
    name: '功夫熊猫盖世之地',
    slug: 'kungfupanda',
    text: '整个主题区设在室内。顺着灯笼和水面逛和平山谷，暖和后再决定坐船还是吃碗面。',
    near: ['transformer', 'water'],
  },
  minion: {
    name: '小黄人乐园',
    slug: 'minionland',
    text: '沿明亮的街景看格鲁家的夸张比例。户外拍照很轻松，室内模拟器却有明显颠簸。',
    near: ['potter', 'hollywood'],
  },
  hollywood: {
    name: '好莱坞',
    slug: 'hollywood',
    text: '入口一带的电影街道，影棚与剧院在室内。回程沿街看亮起的招牌，再跟出口标识离园。',
    near: ['jurassic', 'minion'],
  },
  water: {
    name: '未来水世界',
    slug: 'waterworld',
    text: '水面、钢架与高台一起构成露天片场。先确认冬季是否演出，没场次就不专程折返。',
    near: ['panda', 'potter'],
  },
} satisfies Record<string, { name: string; slug: string; text: string; near: string[] }>
export type Land = keyof typeof lands
export const landIds = Object.keys(lands) as Land[]
export const limits = { S: [45, 90], A: [30, 60], B: [20, 40], C: [15, 25] } as const
export type Rank = keyof typeof limits
export const ranks = Object.keys(limits) as Rank[]
export type Experience = {
  id: string
  name: string
  land: Land
  rank: Rank
  kind: string
  indoor: boolean
  intensity: '低' | '中' | '高'
  dizzy: '低' | '中' | '高'
  story: string
  safety: string
  path: string
  guide?: string
  photo?: keyof typeof parkPhotos
  show?: boolean
  locker?: boolean
}
export const experiences: Experience[] = [
  {
    id: 'forbidden-journey',
    name: '哈利·波特与禁忌之旅',
    land: 'potter',
    rank: 'S',
    kind: '特技飞行模拟',
    indoor: true,
    intensity: '高',
    dizzy: '高',
    photo: 'castle',
    locker: true,
    story:
      '先看城堡走廊与教室，再随座椅在实景和影像间翻飞。加速、急停、翻转和俯冲连续出现，容易晕的人可以只逛街景。',
    safety: '最低 122 cm，限重 136 kg。恐高、怕密闭、手术或骨折未愈、骨骼脆弱或肌肉无力者请勿乘坐。',
    path: 'play/haliboteyujinjizhilutm',
    guide: 'harry-potter-and-the-forbidden-journey',
  },
  {
    id: 'decepticoaster',
    name: '霸天虎过山车',
    land: 'transformer',
    rank: 'S',
    kind: '高速过山车',
    indoor: false,
    intensity: '高',
    dizzy: '高',
    photo: 'coaster',
    locker: true,
    story: '实打实的急加速、倒转和下落，失重感集中。风雪低温可能影响运行。两人可分开选择，先约好出口会合点。',
    safety: '最低 132 cm。手臂或腿部石膏固定者请勿乘坐。需过金属探测器，不可带零散物品，可先试坐入口测试座椅。',
    path: 'play/batianhuguoshanche',
    guide: 'decepticoaster',
  },
  {
    id: 'jurassic-adventure',
    name: '侏罗纪世界大冒险',
    land: 'jurassic',
    rank: 'S',
    kind: '实景冒险',
    indoor: true,
    intensity: '中',
    dizzy: '中',
    story:
      '乘全地形车进入恐龙栖息地，看近距离机械恐龙、布景和光影如何衔接。看点在实景尺度，仍有急停、旋转、倾斜和下落。',
    safety: '最低 102 cm，限重 113 kg。怕密闭者请勿乘坐。',
    path: 'play/zhuluojishijiedamaoxian',
    guide: 'jurassic-world-adventure',
  },
  {
    id: 'all-spark',
    name: '变形金刚：火种源争夺战',
    land: 'transformer',
    rank: 'S',
    kind: '3D 动感骑乘',
    indoor: true,
    intensity: '高',
    dizzy: '高',
    story: '跟随战车穿入银幕战场，画面与座椅急转、颠簸、升降叠加。刚坐完禁忌之旅，可以先在基地散步缓一缓。',
    safety: '最低 102 cm，限重 113 kg。怕密闭者请勿乘坐。',
    path: 'play/bianxingjinganghuozhongyuanzhengduozhan',
    guide: 'transformers-battle-for-the-allspark',
  },
  {
    id: 'jurassic-flyers',
    name: '飞越侏罗纪',
    land: 'jurassic',
    rank: 'A',
    kind: '高空滑翔',
    indoor: false,
    intensity: '高',
    dizzy: '高',
    photo: 'fly',
    locker: true,
    story: '滑翔机带你从高处看山体与园景。有旋转、急停和明显倾斜，想看恐龙实景则优先大冒险。',
    safety:
      '最低 100 cm，限重 136 kg。恐高、手术或骨折未愈、骨骼脆弱或肌肉无力者请勿乘坐。须取下义肢。腰围达到 102 cm 可能无法就座。',
    path: 'play/feiyuezhuluojigaixiangmuzanweikaifang',
    guide: 'jurassic-flyers',
  },
  {
    id: 'hippogriff',
    name: '鹰马飞行',
    land: 'potter',
    rank: 'A',
    kind: '户外过山车',
    indoor: false,
    intensity: '中',
    dizzy: '中',
    story: '绕过海格的小屋，盘旋、俯冲，顺便看城堡。乘坐节奏短促，确切时长待核实，队长时把时间留给城堡和街景。',
    safety: '最低 99 cm，限重 136 kg。有急加速、倾斜和下落。',
    path: 'play/yingmafeixingtm',
    guide: 'flight-of-the-hippogriff',
  },
  {
    id: 'water-show',
    name: '未来水世界特技表演',
    land: 'water',
    rank: 'A',
    kind: '水上特技',
    indoor: false,
    intensity: '中',
    dizzy: '低',
    show: true,
    story: '摩托艇、爆破与飞机坠落把水面变成实景片场。冬季先查是否开演，怕冷避开易湿区域。',
    safety: '含火焰、水和爆炸效果，烟雾或噪音敏感者请勿体验。',
    path: 'show/weilaishuishijietejibiaoyan',
  },
  {
    id: 'untamed',
    name: '不可驯服',
    land: 'hollywood',
    rank: 'A',
    kind: '室内剧场',
    indoor: true,
    intensity: '低',
    dizzy: '低',
    show: true,
    story: '看驯龙故事如何靠音乐、舞台调度和近距离表演展开。适合在两次骑乘间坐下来休息。',
    safety: '有突发强音与剧场灯光，频闪或烟雾敏感者请勿体验。',
    path: 'show/bukexunfu',
  },
  {
    id: 'mayhem',
    name: '神偷奶爸小黄人闹翻天',
    land: 'minion',
    rank: 'B',
    kind: '动感模拟',
    indoor: true,
    intensity: '中',
    dizzy: '高',
    story: '进入格鲁家参加训练，模拟追逐配有激光、突然加速与强烈颠簸。想轻松拍照可留在街上。',
    safety: '低于 102 cm 必须用固定座位。低于 122 cm 的儿童须成人陪同。',
    path: 'play/shentounaibaxiaohuangrennaofantian',
    guide: 'despicable-me-minion-mayhem',
  },
  {
    id: 'dragon',
    name: '功夫熊猫：神龙大侠之旅',
    land: 'panda',
    rank: 'B',
    kind: '室内船乘',
    indoor: true,
    intensity: '中',
    dizzy: '中',
    story: '乘船穿过和平山谷的故事场景。虽然可以避风，船仍会加速、颠簸和起伏。',
    safety: '最低 80 cm。怕颠簸时可改逛室内集市。',
    path: 'play/gongfuxiongmaoshenlongdaxiazhilu',
    guide: 'kung-fu-panda-journey-of-the-dragon-warrior',
  },
  {
    id: 'lights',
    name: '灯光，摄像，开拍！',
    land: 'hollywood',
    rank: 'B',
    kind: '影棚特效',
    indoor: true,
    intensity: '中',
    dizzy: '低',
    show: true,
    story: '在影棚里看火焰、风、水与爆炸效果如何组成灾难场景。有突然移动和强音。',
    safety: '心脏病史、血压异常、背颈病史、孕期、近期手术或对频闪、烟雾、噪音敏感者请勿体验。',
    path: 'show/dengguangshexiangkaipai',
  },
  {
    id: 'meet',
    name: '小黄人见面会',
    land: 'minion',
    rank: 'C',
    kind: '角色互动',
    indoor: false,
    intensity: '低',
    dizzy: '低',
    show: true,
    story: '路过遇到角色时合影，若要长等或折返就留给别处。',
    safety: '互动位置、室内外安排与拍照要求以当日现场为准。',
    path: 'show/xiaohuangrenjianmianhui',
  },
  {
    id: 'valley',
    name: '和平山谷漫步',
    land: 'panda',
    rank: 'C',
    kind: '自由观景',
    indoor: true,
    intensity: '低',
    dizzy: '低',
    story: '沿室内水景找灯笼、屋檐与倒影。两人想放慢时，在这里暖身再查下一场。',
    safety: '这是自由逛景建议，不含乘坐设备。',
    path: 'themelands/kungfupanda',
  },
]
export const parkMeals = [
  [
    '魔法世界',
    '三把扫帚',
    '烤鸡排骨拼盘与炸鱼薯条，两人先点一份拼盘，看食量再加。靠窗看城堡，若等位加出餐会错过演出，就近换店。',
    'restaurant/sanbasaozhoutm',
  ],
  [
    '魔法世界',
    '猪头酒吧',
    '这里和三把扫帚都列有黄油啤酒。含酒精情况、杯型、冷热版本和当日价格未核实，先问店员，两人可先尝一杯。',
    'restaurant/zhutoujiuba',
  ],
  ['功夫熊猫', '平先生面馆', '在室内集市吃牛肉拉面或北京炸酱面，兼顾取暖。', 'restaurant/pingxianshengmianguan'],
  [
    '变形金刚',
    '赛博坦骑士餐厅',
    '四拼披萨或意式肉酱千层面，想分着吃可先看披萨大小。',
    'restaurant/saibotanqishicanting',
  ],
  ['侏罗纪', '飞行猎手餐厅', '大骨汤面、海南牛肉面。冷天优先问室内座位。', 'restaurant/feixinglieshoucanting'],
  ['好莱坞', '梅尔斯餐厅', '经典培根芝士牛肉汉堡，路过影棚时顺便看队伍。', 'restaurant/meiersicanting'],
  [
    '城市大道',
    '城市大道红炉披萨烘焙坊',
    '离园后有余力再吃那不勒斯风味披萨，先确认末单与行李领取安排。',
    'ubr-introduction?intro-tab=citywalk',
  ],
]
export const preferences = ['均衡体验', '刺激优先', '低刺激'] as const
export const decisions = ['暂时跳过', '不感兴趣', '停运'] as const
export type ParkState = {
  opening: string
  indoors: boolean
  area: Land | ''
  preference: (typeof preferences)[number]
  start: string
  open: string
  close: string
  waits: Record<string, { minutes: number; at: number }>
  flags: Record<string, (typeof decisions)[number]>
  priorities: Record<string, Rank>
}
export const initialPark: ParkState = {
  opening: '',
  indoors: false,
  area: '',
  preference: '均衡体验',
  start: '',
  open: '',
  close: '',
  waits: {},
  flags: {},
  priorities: {},
}
export function earlyText(park: ParkState) {
  return park.start ? '提前入园 ' + park.start + '（手记）' : '早享已确认 · 时刻待核实'
}
export const completionKey = (id: string) => 'universal-' + id
export function waitLevel(ride: Experience, park: ParkState, now: number) {
  const wait = park.waits[ride.id]
  if (!wait || now < wait.at || now - wait.at >= 30 * 60000) return '未知'
  const [short, long] = limits[park.priorities[ride.id] ?? ride.rank]
  return wait.minutes <= short ? '优先考虑' : wait.minutes <= long ? '权衡' : '暂缓'
}
export function suggestions({ park, completed }: TripState, now: number) {
  const { opening, indoors } = park
  const rank = (ride: Experience) => park.priorities[ride.id] ?? ride.rank
  const nearby = (ride: Experience) =>
    !park.area || ride.land === park.area || lands[park.area].near.includes(ride.land)
  const options = experiences.filter(
    (ride) =>
      !completed[completionKey(ride.id)] &&
      !park.flags[ride.id] &&
      (!opening || opening === ride.id) &&
      (!indoors || ride.indoor) &&
      (park.preference !== '低刺激' || ride.intensity === '低') &&
      waitLevel(ride, park, now) !== '暂缓',
  )
  function order(ride: Experience) {
    const wait = waitLevel(ride, park, now)
    return [
      park.area && ride.land === park.area ? 0 : nearby(ride) ? 1 : 2,
      wait === '权衡' ? 1 : 0,
      park.preference === '刺激优先' && ride.intensity === '高' ? 0 : 1,
      ranks.indexOf(rank(ride)),
      wait === '优先考虑' ? 0 : 1,
    ]
  }
  options.sort((a, b) => {
    const left = order(a),
      right = order(b)
    for (let i = 0; i < left.length; i++) if (left[i] !== right[i]) return left[i] - right[i]
    return 0
  })
  const first = options[0]
  if (!first) return []
  const second = options.slice(1).find((ride) => ride.land === first.land) ?? options[1]
  const rest = options.filter((ride) => ride !== first && ride !== second)
  const third =
    rest.find((ride) => ride.indoor && ride.intensity === '低' && nearby(ride)) ??
    rest.find((ride) => ride.indoor && nearby(ride)) ??
    rest.find((ride) => ride.indoor && ride.intensity === '低')
  return [first, second, third].filter((ride): ride is Experience => !!ride)
}
