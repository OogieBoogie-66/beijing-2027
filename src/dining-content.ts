import { featuredMeals, trains, type RestaurantId } from './trip-data'

export type { RestaurantId } from './trip-data'

export type DiningSource = { label: string; url: string }

type DiningPhoto = {
  src: string
  width: number
  height: number
  alt: string
  caption: string
  author: string
  sourceUrl: string
  license: string
  licenseUrl: string
}

export type DiningDish = {
  id: string
  name: string
  category: string
  priority: string
  description: string
  portion: string
  verifiedPrice?: number
  availability: string
  technique?: string
  flavour?: string
  texture?: string
  sourceUrls?: string[]
}

export type DiningPlan = {
  id: string
  name: string
  description: string
  items: { dishId: string; quantity: number }[]
}

export type RestaurantProfile = (typeof featuredMeals)[RestaurantId] & {
  id: RestaurantId
  theme: string
  englishTheme: string
  englishName?: string
  chapter: string
  culinaryName: string
  intro: string
  booking: string
  urgent: string
  visitNote: string
  phone?: string
  hours?: string
  verifiedAt?: string
  techniquePhoto?: DiningPhoto
  topics: { title: string; paragraphs: string[] }[]
  sources?: DiningSource[]
  dishes: DiningDish[]
  plans: DiningPlan[]
}

const menuPending = '到店确认供应、份量与价格'
const hyattDining = 'https://www.hyatt.com/grand-hyatt/zh-CN/beigh-grand-hyatt-beijing/dining'
const duckListing = 'https://you.ctrip.com/food/1/245091.html'
const duckInterview = 'https://www.chinahotel.org.cn/articles/17231'
const verifiedAt = '2026-12-22'
const [arrivalTrain] = trains

const hotpotTablePhoto: DiningPhoto = {
  src: 'images/editorial/hotpot-table.webp',
  width: 960,
  height: 640,
  alt: '从桌面上方俯看冒着热气的铜锅、数盘羊肉和蘸料',
  caption: '涮肉餐桌示意，摄于北京阳坊胜利。',
  author: 'N509FZ',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:Instant-boiled_mutton_hot_pot_at_Yangfang_Shengli_before_dipping_(20200111153525).jpg',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
}
const duckCarvingPhoto: DiningPhoto = {
  src: 'images/editorial/duck-carving.webp',
  width: 960,
  height: 673,
  alt: '厨师戴手套扶住烤鸭，用刀取下酥脆的鸭皮',
  caption: '片鸭技法示意，摄于香港欣图轩。',
  author: 'City Foodsters',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:Peking_Duck,_2014_(02).jpg',
  license: 'CC BY 2.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
}

export const restaurantProfiles: RestaurantProfile[] = [
  {
    ...featuredMeals['yaer-li'],
    id: 'yaer-li',
    chapter: '01',
    theme: '市井烟火',
    englishTheme: 'The Local Table',
    culinaryName: '老北京铜锅涮肉',
    intro: '抵京后的第一顿正餐，围着铜锅尝两种羊肉。清汤保留肉香，麻酱、糖蒜和烧饼在锅外接住余味。',
    booking: '不接受预订 · 支持线上排队',
    techniquePhoto: hotpotTablePhoto,
    phone: '010-87313688',
    hours: '跨年夜最晚接待及停单时间待确认',
    urgent: '18:30 看两店小桌排队，19:00 结合叫号和到站时间判断。19:15–19:30 仅供参考，避免取号太早。',
    visitNote: `${arrivalTrain.id} 预计 ${arrivalTrain.arrival} 到${arrivalTrain.to}。上车前定店，预计 20:15–20:30 到武圣路。能在 20:30 前入座且时间充裕就优先选它。若 21:30 打烊，先核算剩余用餐时间，避免到店后转场。`,
    sources: [
      { label: '涮羊肉的锅底、切片与蘸料', url: 'https://zh.wikipedia.org/wiki/%E6%B6%AE%E7%BE%8A%E8%82%89' },
    ],
    topics: [
      {
        title: '一锅清汤，风味从肉和蘸料里来',
        paragraphs: [
          '铜锅让汤保持翻滚，清汤的调味相对轻。薄薄的羊肉先在汤里受热，保留自身的鲜甜和脂香，再由每个人用蘸料补上浓度。越是清淡的锅底，越容易分辨不同部位的肥瘦与切片差异。',
          '其他火锅常用香料、辣椒或浓汤为食材提供主体味道。北京涮肉把锅底、肉和调味分开，形成了另一套风味逻辑。',
        ],
      },
      {
        title: '先辨肥瘦，再选两种肉',
        paragraphs: [
          '请店员指出当天手切肉的部位和份量，再选一盘特征不同的肉。细瘦的切片突出肉味与纤维感，带均匀脂肪的切片则更饱满，受热后脂香明显。较厚的切片保留咀嚼感，需要确认涮煮方法并充分煮熟。',
          '手切给厨师调整厚薄与走刀方向的空间，逆纹切有助于缩短长纤维。机器切片厚度整齐，容易掌握一致的受热程度。两盘可以对照着吃，店内部位名称与当日供应以菜单为准。',
        ],
      },
      {
        title: '麻酱负责醇厚，糖蒜给下一口留余地',
        paragraphs: [
          '芝麻酱带来坚果般的香气和细密的口感，可衬托清汤涮过的羊肉。常见蘸料还可能用韭菜花、腐乳或葱蒜调出咸鲜、辛香，门店的实际供应及配方待确认。',
          '糖蒜的酸甜适合间隔着吃。烧饼可以两人先分一个，想再添主食时再点。',
        ],
      },
    ],
    dishes: [
      { id: 'copper-pot', name: '传统清汤铜锅', category: '锅底', priority: 'S', description: '尝羊肉本身的滋味，以清汤为起点。', portion: '1 锅', availability: menuPending, technique: '以清汤加热薄切羊肉，各自调蘸料。' },
      { id: 'hand-cut-lamb', name: '手切羊肉', category: '羊肉', priority: 'S', description: '先问部位、克重和厚度，品尝纤维与肉香。', portion: '1 份，按菜单克重', availability: menuPending, texture: '保留适度咀嚼感，厚度和切向会影响口感。' },
      { id: 'contrast-lamb', name: '另一种羊肉', category: '羊肉', priority: 'A', description: '与第一盘错开肥瘦和口感，请店员按当天供应推荐。', portion: '1 份，按菜单克重', availability: menuPending, flavour: '脂香与肉香的比例因部位而异。' },
      { id: 'sesame-dip', name: '麻酱蘸料', category: '蘸料', priority: 'A', description: '先少蘸，保留第一口肉香。', portion: '2 份，各一份', availability: menuPending },
      { id: 'shaobing', name: '烧饼', category: '主食', priority: 'A', description: '先分一个，按食量追加。', portion: '1–2 个', availability: menuPending },
      { id: 'hotpot-greens', name: '白菜或当日涮菜', category: '蔬菜', priority: 'B', description: '搭配两盘羊肉，也能尝到汤底中积累的鲜味。', portion: '1 份', availability: menuPending },
      { id: 'hotpot-tofu', name: '豆腐或冻豆腐', category: '豆制品', priority: 'B', description: '可选，冻豆腐吸汤明显。', portion: '1 份，可选', availability: menuPending },
      { id: 'sweet-garlic', name: '糖蒜', category: '配菜', priority: 'B', description: '用一口酸甜清爽的糖蒜间隔肉香。', portion: '视门店供应', availability: menuPending },
    ],
    plans: [
      {
        id: 'classic', name: '传统涮肉体验', description: '先点两份不同口感的羊肉，按实际克重决定是否追加。豆腐与糖蒜可按需加入。',
        items: [
          { dishId: 'copper-pot', quantity: 1 }, { dishId: 'hand-cut-lamb', quantity: 1 }, { dishId: 'contrast-lamb', quantity: 1 },
          { dishId: 'hotpot-greens', quantity: 1 }, { dishId: 'shaobing', quantity: 1 }, { dishId: 'sesame-dip', quantity: 2 },
        ],
      },
    ],
  },
  {
    ...featuredMeals.kaorouwan,
    id: 'kaorouwan', chapter: '02', theme: '炙子上的葱香', englishTheme: 'Beijing Grill',
    culinaryName: '清真菜与炙子烤肉',
    intro: '烤肉宛始创于 1686 年，与烤肉季并称「南宛北季」。首晚吃过涮羊肉，今天换薄切烤牛肉配芝麻烧饼。',
    booking: '首选 · 未预订', phone: '010-68028180', hours: '正餐参考 10:30—22:00',
    urgent: '先问 1 月 2 日 16 点左右是否供应招牌烤牛肉。故宫优先，午晚餐可顺延。万春亭观景结束前定店。',
    visitNote: '景山西门出，西板桥附近按平台指引叫车，含步行候车约 25–40 分钟。餐后南礼士路站乘 1 号线八通线往环球度假区，5 站到王府井，经东方广场回酒店，约 25–35 分钟。',
    topics: [
      { title: '南宛北季', paragraphs: ['烤肉宛以炙子烤牛肉闻名。薄切牛肉受热很快，通常由师傅掌握火候，烤好后端上桌。趁热尝第一片，留意肉汁和葱香。'] },
      { title: '一只烧饼的两种吃法', paragraphs: ['先掰开烧饼，尝一口芝麻香。再夹入带葱的烤牛肉，让饼瓤吸一点肉汁。两个人各一个，配一盘清爽蔬菜就好。'] },
    ],
    dishes: [
      { id: 'grilled-beef', name: '招牌烤牛肉', category: '炙子烤肉', priority: 'S', description: '薄切鲜嫩，趁热尝葱香与火候。不再重复点烤羊肉和羊肉串。', portion: '1 份', availability: '下午供应待确认' },
      { id: 'sesame-bun', name: '芝麻烧饼', category: '主食', priority: 'A', description: '每人一个，夹烤牛肉吃。', portion: '2 个', availability: menuPending },
      { id: 'tripe', name: '芫爆散丹', category: '爆菜', priority: 'A', description: '传统北京清真爆菜。不喜欢内脏就换清真炒菜。', portion: '1 份', availability: menuPending },
      { id: 'vegetable', name: '清爽蔬菜或凉菜', category: '配菜', priority: 'A', description: '平衡肉类和油脂。', portion: '1 份', availability: menuPending },
      { id: 'stir-fry', name: '清真炒菜', category: '替换', priority: '按需', description: '按当天菜单选一道，替换芫爆散丹。', portion: '1 份', availability: menuPending },
      { id: 'juanguo', name: '糖熘卷果或甜咸卷果', category: '甜菜', priority: '按需', description: '按食量选一种分享，体验传统清真甜菜。', portion: '可选 1 份', availability: menuPending },
    ],
    plans: [
      { id: 'grill', name: '两人炙子烤肉', description: '烤牛肉配两个芝麻烧饼、芫爆散丹和蔬菜。散丹可换清真炒菜，卷果按食量加。', items: [
        { dishId: 'grilled-beef', quantity: 1 }, { dishId: 'sesame-bun', quantity: 2 }, { dishId: 'tripe', quantity: 1 }, { dishId: 'vegetable', quantity: 1 },
      ] },
    ],
  },
  {
    ...featuredMeals['made-in-china'],
    id: 'made-in-china',
    chapter: '03',
    theme: '京味之宴',
    englishTheme: 'The Peking Duck',
    englishName: 'Made in China',
    culinaryName: '传统北京烤鸭',
    intro: '酒店内的京味备选。先尝脆皮、净肉和皮肉相连三种口感，再用荷叶饼与配料比较不同搭配。',
    booking: '尚未订位',
    phone: '010-65109608',
    hours: '午市 11:30—14:30',
    verifiedAt,
    urgent: '若另行安排，订位时询问半只烤鸭和餐饮额度。',
    techniquePhoto: duckCarvingPhoto,
    visitNote: '仅保留餐厅资料和点菜记录，未排入第四天午餐。',
    topics: [
      {
        title: '挂炉与焖炉的热源逻辑',
        paragraphs: [
          '典型挂炉将鸭坯悬挂在炉中，火焰与炉内热辐射持续加热，也便于转动鸭坯调整受热。典型焖炉先把炉体加热，再在较封闭的炉腔利用炉壁蓄热。炉温安排、火与鸭的距离及炉内空气流动，都会影响表皮的干爽与肉质。',
          '中国饭店协会刊出的 2025 年访谈记录长安壹号采用明炉烧制，公开餐厅资料也列出老式果木烤鸭。炉型的细节、所用果木及出餐用时仍以餐厅答复为准。',
        ],
      },
      {
        title: '片鸭分开看皮、肉与脂香',
        paragraphs: [
          '烤制前让表皮干爽有利于上色和酥脆。加热时一部分皮下脂肪析出，皮表继续脱去水分，形成薄而容易裂开的口感。鸭肉内部的水分则需要靠均衡火候保留。',
          '净皮强调脆，净肉更容易感受细嫩，皮肉相连则把脂香、酥脆和肉汁放在一起。片鸭厚度和切法也影响每一口的比例。',
        ],
      },
      {
        title: '荷叶饼里，几种味道互相托住',
        paragraphs: [
          '薄饼承接鸭肉和酱汁，甜面酱带甜咸与发酵香，葱丝添辛香，黄瓜条则增加清脆与水分。可先尝一片原味，再试甜面酱或加葱、黄瓜的组合。',
          '长安壹号过往介绍还提到白糖和蒜泥。配料可以分次尝，元旦菜单实际提供的配料及上桌方式待确认。',
        ],
      },
      {
        title: '用一道京味菜和烤鸭拉开风味',
        paragraphs: [
          '公开门店资料曾列脆葱酱烧大黄鱼与蒸焗有机南瓜。前者适合观察葱香与鱼肉的搭配，后者可用温和的清甜间隔烤鸭的脂香。到店若见同名菜，先问是否有两人合适的份量，再与时蔬择一。',
          '目前没有可确认的元旦菜单。点菜方案用「当日传统京菜」保留选择空间，再根据门店提供的做法、份量和价格录入实际菜单。',
        ],
      },
    ],
    sources: [
      { label: '北京东方君悦大酒店餐饮官网', url: hyattDining },
      { label: '中国饭店协会 · 2025 年餐厅访谈', url: duckInterview },
      { label: '携程 · 门店电话及公开菜名参考', url: duckListing },
      { label: 'Trip.com · 常规午市参考', url: 'https://hk.trip.com/moments/poi-made-in-china-279821/' },
      { label: '长安壹号过往片鸭介绍', url: 'https://www.sohu.com/a/678800_105667' },
      { label: '央视《非遗里的中国》· 挂炉烤鸭技艺', url: 'https://tv.cctv.com/2024/10/26/VIDEiKfP0GGRvA20WNljXtYt241026.shtml' },
    ],
    dishes: [
      { id: 'half-duck', name: '北京烤鸭（半只）', category: '烤鸭', priority: 'S', description: '公开资料列有果木烤鸭，两人先问有无半只、价格、预留及出餐用时。', portion: '半只，供应待核实', availability: '公开资料列烤鸭，半只和假日供应待核实', technique: '以片鸭观察酥皮、鸭肉与皮肉结合同吃三种表现。', sourceUrls: [duckListing, duckInterview] },
      { id: 'duck-order', name: '北京烤鸭（其他规格）', category: '烤鸭', priority: '按需', description: '按可用规格和两人食量决定，和半只方案二选一。', portion: '以门店可选规格为准', availability: menuPending },
      { id: 'beijing-hot-dish', name: '当日传统京菜', category: '京菜', priority: 'A 级候选', description: '从当日菜单选择适合两人分享、与烤鸭风味有差异的一道菜。', portion: '1 份，按实际规格', availability: menuPending },
      { id: 'beijing-greens', name: '当日时令蔬菜或清爽配菜', category: '蔬菜', priority: 'A', description: '优先考虑适合与鸭皮脂香间隔着吃的蔬菜。', portion: '1 份，可询问小份', availability: menuPending },
      { id: 'beijing-finisher', name: '面点或甜品', category: '主食或甜品', priority: '可选', description: '按用餐节奏和食量二选一。', portion: '1 份，两人分享', availability: menuPending },
    ],
    plans: [
      {
        id: 'duck-centred', name: '烤鸭核心体验', description: '先问半只烤鸭，再配一道传统京菜与时令蔬菜。主食或甜品按食量加。',
        items: [{ dishId: 'half-duck', quantity: 1 }, { dishId: 'beijing-hot-dish', quantity: 1 }, { dishId: 'beijing-greens', quantity: 1 }],
      },
      {
        id: 'duck-light', name: '精简烤鸭体验', description: '早餐较丰盛或返程前想吃得轻一点时，一份半只烤鸭配一道清爽菜，主食可选。',
        items: [{ dishId: 'half-duck', quantity: 1 }, { dishId: 'beijing-greens', quantity: 1 }],
      },
      {
        id: 'duck-full', name: '完整京菜体验', description: '食量和预算允许时，再加入一份面点或甜品。烤鸭规格先询问，避免为用完额度加菜。',
        items: [{ dishId: 'half-duck', quantity: 1 }, { dishId: 'beijing-hot-dish', quantity: 1 }, { dishId: 'beijing-greens', quantity: 1 }, { dishId: 'beijing-finisher', quantity: 1 }],
      },
    ],
  },
]
