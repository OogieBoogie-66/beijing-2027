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
const yaerLiListing = 'https://m.dianping.com/shop/507977594'
const yuhuataiFeatures = 'https://item.btime.com/474pq1u514h957b9df1aqrj32ff'
const yuhuataiListing = 'https://you.ctrip.com/food/mengtougou120093/4936332.html'
const duckListing = 'https://you.ctrip.com/food/1/245091.html'
const duckInterview = 'https://www.chinahotel.org.cn/articles/17231'
const verifiedAt = '2026-12-22'
const [arrivalTrain, returnTrain] = trains
const plannedLunch = featuredMeals.yuhuatai
const finalLunch = featuredMeals['made-in-china']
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
    booking: '到店安排待确认',
    techniquePhoto: hotpotTablePhoto,
    phone: '010-87184491',
    hours: '公开时段 10:30—22:30，跨年夜接待及最后点单待核实',
    verifiedAt,
    urgent: '出站前先确认最后点单、晚间接待与排队。门店打烊时刻与厨房最后接单时刻可能不同。',
    visitNote: `${arrivalTrain.id} 计划 ${arrivalTrain.arrival} 到${arrivalTrain.to}。来电先确认是龙潭公园 16 号的涮肉门店，再问是否能接待两位。若不能，再联系赵公口店。餐后前往诺金度假酒店。`,
    sources: [
      { label: '大众点评 · 天坛龙潭湖涮肉门店公开时段', url: yaerLiListing },
      { label: '城市吧地图 · 龙潭公园 16 号电话参考', url: 'https://m.city8.com/bj/cater/889h0k81izs8b721c1' },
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
    ...featuredMeals.yuhuatai,
    id: 'yuhuatai',
    chapter: '02',
    theme: '百年饭庄',
    englishTheme: 'The Art of Cooking',
    culinaryName: '传统淮扬菜',
    intro: '从鳝鱼的切配，到狮子头的清炖，再到干丝与汤汁，三道不同做法读懂一桌淮扬菜。',
    booking: '尚未订位',
    phone: '010-62004206',
    hours: '第三方参考 11:00—21:00，午后厨房连续接单待核实',
    verifiedAt,
    urgent: `${plannedLunch.start} 属于非典型午餐时段。先核实裕中西里店的午后连续营业与厨房接单，再决定交通。`,
    visitNote: '故宫和景山的游览节奏优先。若午后厨房不接单、排队过长或路程不便，再从既有备选中择一，晚上保留嘉宾轩欢乐时光。',
    sources: [
      { label: '东城区图书馆 · 玉华台老字号档案', url: 'https://www.bjdclib.cn/ztfw/dhly/nametag/202301/t20230116_44747.html' },
      { label: '北京广播电视台《味道掌门》· 炝虎尾', url: yuhuataiFeatures },
      { label: '携程 · 裕中西里店联系信息及菜名参考', url: yuhuataiListing },
      { label: '品牌100 · 常规营业时间参考', url: 'https://m.cnpp100.com/shop/17007.html' },
    ],
    topics: [
      {
        title: '在北京体验淮扬菜',
        paragraphs: [
          '东城区图书馆的老字号档案与北京广播电视台的报道都记载，来自扬州的马氏兄弟于 1921 年在王府井北口八面槽创办玉华台。饭庄几经迁移，后来在马甸裕中西里营业。',
          '首都饭庄汇集南北厨艺。玉华台把江淮水乡的鲜鱼、豆制品、精细切配与汤菜带到北京。尝一口蒜香明显的鳝鱼，再尝狮子头的汤味和肉粒，更能感受到淮扬菜不同的调味与火候。',
        ],
      },
      {
        title: '刀工改变受热和入味',
        paragraphs: [
          '鳝鱼的切段与切丝带来不同厚度和表面积，决定入口时保留多少弹性，也影响调味附着。干丝均匀细切，线条轻薄，容易带起鲜汤而不失豆香。',
          '北京广播电视台报道过玉华台的炝虎尾。师傅将鳝鱼汆烫后去骨，取完整尾背肉，再调入蒜香料汁。响油鳝糊则可留意切丝后受热与热油带起的香气。两道菜优先二选一，当日供应和做法以门店为准。',
        ],
      },
      {
        title: '清炖的重点是对汤和肉的照料',
        paragraphs: [
          '狮子头的颗粒感来自肥瘦肉的处理与成形。细密和松嫩取决于肉粒大小、黏合和脂肪分布，火候要兼顾肉团成形、内部受热和汤汁的清鲜。',
          '同桌的干丝、豆腐和狮子头可以比较汤汁如何附在不同表面上。清炖的表现来自温和受热与食材搭配，菜品版本和按位供应待核实。',
        ],
      },
    ],
    dishes: [
      { id: 'eel-tail', name: '炝虎尾', category: '鳝鱼', priority: 'S 级候选', description: '关注完整尾背肉的软嫩质感与料汁的蒜香。', portion: '1 份，与响油鳝糊二选一', availability: '门店报道曾介绍，假日供应待核实', technique: '北京广播电视台记录该店先汆烫，后取尾背肉、调料汁。', texture: '取下完整尾背肉，留意鳝皮完整度和肉质。', sourceUrls: [yuhuataiFeatures] },
      { id: 'hot-oil-eel', name: '响油鳝糊', category: '鳝鱼', priority: 'S 级候选', description: '对比热油带出的香气和鳝肉与料汁的结合。', portion: '1 份，与炝虎尾二选一', availability: '门店公开资料曾列，假日供应待核实', technique: '常见做法用热油激香，玉华台的当日香料和做法待核实。', flavour: '留意热油、调味和鳝肉鲜味的平衡。', sourceUrls: [yuhuataiListing] },
      { id: 'lions-head', name: '清炖狮子头', category: '炖煮', priority: 'A', description: '尝肉粒的组织与清汤的鲜味，优先询问按位规格。', portion: '适合两人分享的规格，按位供应待核实', availability: '门店公开资料曾列，假日供应待核实', technique: '传统清炖用较温和的火候，让肉团熟透并保持汤味。', texture: '留意肉粒是否细嫩松润，肥瘦如何分布。', sourceUrls: [yuhuataiListing] },
      { id: 'pocket-tofu', name: '口袋豆腐', category: '豆制品', priority: 'A 级候选', description: '先确认当日版本，留意豆腐外层、内里与汤汁的不同质感。', portion: '1 份，可与干丝互换', availability: '门店公开资料曾列，假日供应待核实', technique: '同名菜有不同做法，玉华台的具体版本待核实。', sourceUrls: [yuhuataiListing] },
      { id: 'jade-shrimp', name: '翡翠虾仁', category: '海鲜', priority: 'B+ 级候选', description: '适合与鳝鱼对照，观察虾仁火候与调味是否凸显鲜嫩。', portion: '1 份，可替代炖菜', availability: '门店公开资料曾列，假日供应待核实', texture: '留意虾仁的弹嫩程度。', sourceUrls: [yuhuataiListing] },
      { id: 'tofu-shreds', name: '大煮干丝', category: '豆制品', priority: 'B+ 级候选', description: '看干丝切面是否均匀，尝一口干丝与汤，再分开感受豆香。', portion: '1 份，可与口袋豆腐互换', availability: '门店公开资料曾列，假日供应待核实', technique: '把豆制品细切后煮入鲜汤，均匀的细丝影响吸味与入口形态。', sourceUrls: [yuhuataiListing] },
      { id: 'soup-dumplings', name: '淮扬汤包', category: '主食', priority: 'B 级候选', description: '两人可先问规格，留少量作主食。', portion: '少量，询问按个或按份', availability: '门店公开资料曾列汤包，假日供应待核实', sourceUrls: [yuhuataiListing] },
      { id: 'huaiyang-greens', name: '时令蔬菜', category: '蔬菜', priority: '按需', description: '当天想吃轻一点时，可替代一份豆制品。', portion: '1 份', availability: menuPending },
    ],
    plans: [
      {
        id: 'craft', name: '传统技法体验', description: '鳝鱼、清炖肉类、豆制品各一道。鳝鱼二选一，主食等确认份量后再加。',
        items: [{ dishId: 'eel-tail', quantity: 1 }, { dishId: 'lions-head', quantity: 1 }, { dishId: 'pocket-tofu', quantity: 1 }],
      },
      {
        id: 'balanced', name: '清爽均衡', description: '用翡翠虾仁替换炖菜，大煮干丝也可换成时令蔬菜，主食随食量。实际预算随菜单。',
        items: [{ dishId: 'eel-tail', quantity: 1 }, { dishId: 'jade-shrimp', quantity: 1 }, { dishId: 'tofu-shreds', quantity: 1 }],
      },
      {
        id: 'light', name: '轻量用餐', description: '游览稍晚或准备留胃口给嘉宾轩时，先点鳝鱼和一道豆制品或蔬菜，主食可选。',
        items: [{ dishId: 'eel-tail', quantity: 1 }, { dishId: 'tofu-shreds', quantity: 1 }],
      },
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
    intro: '把最后一餐留给片好的北京烤鸭。先尝脆皮、净肉和皮肉相连三种口感，再用荷叶饼与配料比较不同搭配。',
    booking: '尚未订位',
    phone: '010-65109608',
    hours: '公开午市参考 11:30—14:30，元旦营业及最后点单待核实',
    verifiedAt,
    urgent: `优先确认 ${finalLunch.start} 能否订位、何时停止接单，以及半只烤鸭的供应、价格、预留规则和出餐时间。同问元旦菜单与酒店餐饮额度。`,
    techniquePhoto: duckCarvingPhoto,
    visitNote: `计划 ${finalLunch.end} 结束午餐、15:15 前往${returnTrain.from}，${returnTrain.departure} 乘 ${returnTrain.id}。提前向门店确认 ${finalLunch.start} 到店能否在用餐窗口内出完菜。若不能保证，优先保留送站时间。`,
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
