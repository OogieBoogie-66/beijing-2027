export type CitywalkRouteId = 'A' | 'B'

export interface CitywalkSource {
  title: string
  url: string
}

export interface CitywalkStop {
  window?: string
  id: string
  name: string
  minutes: number
  summary: string
  theme: string
  context: string[]
  observations: string[]
  advice: string
  priority: 'core' | 'pass-through' | 'flexible'
  placeId?: string
  openingStatus: string
  sources: CitywalkSource[]
}

export interface CitywalkTopic {
  id: string
  title: string
  paragraphs: string[]
  sources: CitywalkSource[]
}

export interface CitywalkExperience {
  id: string
  name: string
  duration: string
  description: string
  status: string
  placeId?: string
  kind: 'optional' | 'replacement' | 'low-priority'
}

export interface CitywalkRoute {
  id: CitywalkRouteId
  title: string
  englishTitle: string
  area: string
  preferenceLabel: string
  description: string
  keywords: string[]
  preferences: string[]
  stops: CitywalkStop[]
  bufferMinutes: number
  timeStrategy: string
  geography: string
  topics: CitywalkTopic[]
  experiences: CitywalkExperience[]
}

const axis: CitywalkSource = {
  title: '北京中轴线 · 遗产构成',
  url: 'https://www.bjaxiscloud.com/weben/heritage/constitute/index.html',
}
const towers: CitywalkSource = {
  title: '北京中轴线 · 钟鼓楼',
  url: 'https://www.bjaxiscloud.com/weben/address/details/1557992424055832577.html',
}
const canal: CitywalkSource = {
  title: '北京中轴线 · 万宁桥与历史水系',
  url: 'https://www.bjaxiscloud.com/weben/address/details/1558006612664844289.html',
}
const shichahai: CitywalkSource = {
  title: '北京市西城区 · 什刹海与大运河文保资料',
  url: 'https://www.bjxch.gov.cn/xcfw/whfw/xxxq/pnidpv736426.html',
}
const lakes: CitywalkSource = {
  title: '什刹海的三片水域与地理沿革',
  url: 'https://zh.wikipedia.org/wiki/什刹海',
}
const northBank: CitywalkSource = {
  title: '北京市政府英文网 · 后海北岸的宋庆龄故居',
  url: 'https://english.beijing.gov.cn/travellinginbeijing/museums/202603/t20260323_4563780.html',
}
const yandaiStreet: CitywalkSource = {
  title: '烟袋斜街沿革与地理资料',
  url: 'https://zh.wikipedia.org/wiki/烟袋斜街',
}
const yindingBridge: CitywalkSource = {
  title: '银锭桥地理与沿革资料',
  url: 'https://zh.wikipedia.org/wiki/银锭桥',
}
const yaerHutong: CitywalkSource = {
  title: '鸦儿胡同地理与沿革资料',
  url: 'https://zh.wikipedia.org/wiki/鸦儿胡同',
}
const courtyard: CitywalkSource = {
  title: '四合院基本形制资料',
  url: 'https://zh.wikipedia.org/wiki/四合院',
}
const courtyardReport: CitywalkSource = {
  title: '新华网 · 探访北京四合院',
  url: 'https://www.xinhuanet.com/book/2021-04/27/c_139909010.htm',
}
const guozijianStreet: CitywalkSource = {
  title: '国子监街地理与沿革资料',
  url: 'https://zh.wikipedia.org/wiki/国子监街',
}
const temple: CitywalkSource = {
  title: '孔庙和国子监博物馆 · 北京孔庙简介',
  url: 'http://www.kmgzj.com/common/index.aspx?nodeid=62&page=ContentPage&contentid=3',
}
const academy: CitywalkSource = {
  title: '孔庙和国子监博物馆 · 北京国子监简介',
  url: 'http://www.kmgzj.com/common/index.aspx?nodeid=62&page=ContentPage&contentid=2',
}
const biyong: CitywalkSource = {
  title: '孔庙和国子监博物馆 · 辟雍大殿',
  url: 'http://www.kmgzj.com/common/index.aspx?nodeid=215',
}
const inscriptions: CitywalkSource = {
  title: '孔庙和国子监博物馆 · 进士题名碑',
  url: 'http://www.kmgzj.com/common/index.aspx?nodeid=213',
}
const examination: CitywalkSource = {
  title: '孔庙和国子监博物馆 · 中国古代科举文化展',
  url: 'http://www.kmgzj.com/common/index.aspx?nodeid=65&page=ContentPage&contentid=1475',
}

const publicStreet = '沿公共街巷观察，现场通行待确认。'
const museumPending = '1 月 3 日开放、门票、预约及参观动线待确认。'
const extensionPending = '1 月 3 日实际开放待确认。'

export const institutionComparison = [
  { dimension: '核心功能', temple: '祭祀与礼仪', academy: '中央教育及教育管理' },
  { dimension: '代表建筑', temple: '大成殿', academy: '辟雍、彝伦堂' },
  { dimension: '文化主题', temple: '尊孔与儒家礼制', academy: '国家教育与人才培养' },
  { dimension: '现场线索', temple: '祭祀院落、题名碑', academy: '讲学空间、建筑轴线' },
]

export const earlierWalks: Record<CitywalkRouteId, CitywalkRoute> = {
  A: {
    id: 'A',
    title: '城市的记忆',
    englishTitle: 'The Living City',
    area: '钟鼓楼＋什刹海',
    preferenceLabel: '首选方案',
    description: '从钟鼓楼广场走进斜街与胡同，最后把步子放慢，留一段给冬日湖岸。',
    keywords: ['北京中轴线', '公共报时', '历史水系', '胡同与四合院', '冬日湖景'],
    preferences: ['天气适合在湖边自由散步', '想看胡同尺度与居民日常', '想用冬日光线拍街巷和水景'],
    geography: '从钟鼓楼广场出发，经公共街巷到烟袋斜街东口，再去银锭桥看前海和后海。回到桥北侧，沿公开街巷经小石碑胡同一带转入鸦儿胡同，再找后海北沿的一段湖边路。图示只表达停靠顺序，实际通行以现场为准。',
    timeStrategy: '90 分钟内优先看钟鼓楼外观、桥边水系和一段胡同。时间偏紧时，烟袋斜街直接通过，后海北岸择一段走。若进鼓楼，缩短湖边和胡同步行，按原计划返回酒店。',
    bufferMinutes: 10,
    stops: [
      {
        id: 'bell-drum-towers',
        name: '钟鼓楼',
        minutes: 20,
        summary: '站在广场中央，北边是钟楼，南边是鼓楼。',
        theme: '一座城市怎样共享时间',
        observations: ['转过身，比较两座楼的屋顶和墙面。', '往胡同走几步，看哪座楼先被屋檐遮住。', '听听广场上，脚步声和车铃声从哪边来。'],
        context: [
          '明清时期，钟鼓楼承担城市报时。钟、鼓的声音把统一的时序传给街坊，给城门、市场的开闭提供公共参照。今天私人设备各自接收时钟信号，当时公共声音与醒目的建筑是城市共同的时间基础设施。',
          '钟楼在北，鼓楼在南，中间由广场联系。报时具体办法随时期变化，这里观察两种声响与城市管理的关系。钟鼓楼与南面的宫城处于同一条城市轴线上，北端同时也是传统商贸街区的一部分。',
        ],
        advice: '通常以外观与广场为主。内部参观和击鼓表演请在当天确认，有时间再取舍。',
        priority: 'core',
        placeId: 'bell-drum-towers',
        openingStatus: '1 月 3 日建筑内部开放、门票及击鼓场次待确认。',
        sources: [towers],
      },
      {
        id: 'yandai',
        name: '烟袋斜街',
        minutes: 10,
        summary: '从巷口望进去，能一眼看到湖边吗？',
        theme: '街巷尺度与商业',
        observations: ['看看斜街和外面的大街夹了多大的角。', '走到街心，留意两边的店门离你有多近。', '抬头看招牌，再看它背后的老屋檐。'],
        context: [
          '这条街把地安门外大街和什刹海边的街巷连起来。在常见的横直街巷之间，斜向走法带来连续转折，视野和沿街立面都在步行中变化。',
          '历史商街今天承载较多旅游商业。把注意力放在街道走向、门面尺度和店面与街道之间的关系，可以在不多停留的情况下读出两种商业环境的变化。',
        ],
        advice: '当过渡段走，拥挤时继续向桥边，留时间给湖和胡同。实际可停 5–10 分钟。',
        priority: 'pass-through',
        placeId: 'yandai',
        openingStatus: publicStreet,
        sources: [yandaiStreet],
      },
      {
        id: 'yinding',
        name: '银锭桥',
        minutes: 10,
        summary: '刚走出窄巷，水面一下子铺开了。',
        theme: '一座桥如何组织水岸',
        observations: ['在桥边认一认前海和后海的交界。', '回头找来时的巷口，再看两岸的屋顶。', '天晴时向远处望，试试能看出几层轮廓。'],
        context: [
          '银锭桥位于前海与后海之间的狭窄水口。桥既让街巷越过水面，也是一处转换观察方向的地方，两侧湖岸、房屋和视线在这里交汇。',
          '传统的「银锭观山」说的是由桥边远眺西山的景观。天气、空气能见度与周围建筑环境都会影响所见，遇上雾霾也可以只看冬日光线怎样落到水面。',
        ],
        advice: '实际可停 5–10 分钟。桥上拥挤时从两侧公共空间观察，按路牌转往鸦儿胡同。',
        priority: 'core',
        placeId: 'yinding',
        openingStatus: publicStreet,
        sources: [yindingBridge, lakes],
      },
      {
        id: 'yaer-hutong',
        name: '鸦儿胡同',
        minutes: 20,
        summary: '沿着院墙慢慢走，看看一扇门占多大地方。',
        theme: '街巷与居住之间的边界',
        observations: ['有的门贴着街面，有的往院里退了几步。', '找一对门墩，看看石头上还留着什么。', '沿公共道路走，给居民出入留出位置。'],
        context: [
          '鸦儿胡同沿后海北侧一带展开。住家的门从公共街巷接入院落，院墙分隔日常居住与街面活动，少数见得着的门楼和门前留白就能给出相当多的空间线索。',
          '四合院并非处处都是一套形式。只从街面观察院门、墙线和铺地的变化，已能理解传统住宅与现代生活设施怎样在同一条街上并置。',
        ],
        advice: '建议看 15–20 分钟。沿公共街巷行走，避让车辆和住户出入口，私人院落留给住户。',
        priority: 'core',
        placeId: 'yaer-hutong',
        openingStatus: publicStreet,
        sources: [yaerHutong, courtyard],
      },
      {
        id: 'houhai-north',
        name: '后海北岸',
        minutes: 20,
        summary: '出胡同，沿湖岸挑一段向阳的路。',
        theme: '历史水系与今天的生活',
        observations: ['留意身后的胡同替你挡了多少风。', '隔着树枝，找找对岸最低的一排屋顶。', '看看散步的人最喜欢在哪儿停下来。'],
        context: [
          '后海是什刹海水域的一部分。水面和两侧街巷在不同尺度上共同组织这一片老城，沿岸住宅、树木和步道为今天的生活留下不同的停留空间。',
          '从胡同走到湖边，最直接的变化是视野与风。冬日不求走完整条北岸，有一段湖边路就足以把街巷与水面的关系读清楚。',
        ],
        advice: '按体力走约 15–25 分钟，遇结冰或大风时缩短湖边段。需要休息时直接返回酒店。',
        priority: 'core',
        placeId: 'houhai-north',
        openingStatus: '湖岸实际通行与路面情况待确认。',
        sources: [northBank, shichahai],
      },
    ],
    topics: [
      {
        id: 'central-axis',
        title: '从宫殿中轴到城市中轴',
        paragraphs: [
          '前一天走过故宫内部的宫殿轴线，今天从其北面的城市空间观察同一条更大尺度的南北轴。由北向南，可用钟鼓楼、景山、故宫、天安门、正阳门、永定门串起这条城市线索。',
          '沿线既有轴向排列，也有两侧对称的建筑和空间。宫城、城门、街市和居民区的用途不同，钟鼓楼的高度与声响，则提示北端的城市秩序还包括街坊共同遵守的时间。图示只选取这些观察节点。',
        ],
        sources: [axis, towers],
      },
      {
        id: 'hutong-courtyard',
        title: '从胡同读一座院落',
        paragraphs: [
          '胡同联系出入不同住家的院门。许多北京四合院以庭院为中心，正房位于较主要的一侧，厢房在两边，倒座房通常在靠近街的一侧。院落规模、朝向、进深与使用方式随时代、地段和住家条件变化。',
          '门楼标出街巷到门内的入口，门墩是门座的一部分。影壁遮挡视线，有多进院落时，垂花门常用来分隔内外。站在公共街巷能看到多少就看多少，留意这些构件如何逐层过渡到内部院落。',
        ],
        sources: [courtyard, courtyardReport],
      },
      {
        id: 'shichahai-waterways',
        title: '湖、桥和北京旧水系',
        paragraphs: [
          '今天的什刹海通常指前海、后海、西海三片相连水域。银锭桥是前海和后海之间的观察点。万宁桥位于这片水域东侧的玉河上，连接起城市中轴和历史大运河水系的线索。',
          '元代大都的积水潭一带与城市水运联系密切，万宁桥旁的澄清闸曾帮助调节通航水位。明清以来河道、岸线与街区使用持续变化。今天散步面对的三片水面可用来认识空间关系，各时期河道和旧地名的边界应另看历史资料。',
        ],
        sources: [canal, shichahai, lakes],
      },
    ],
    experiences: [
      { id: 'drum-tower-interior', name: '鼓楼内部参观', duration: '20–30 分钟', description: '想进一步看建筑与报时文化时考虑，优先从胡同和湖岸时间中调剂。', status: '1 月 3 日开放、门票及排队情况待确认。', placeId: 'bell-drum-towers', kind: 'optional' },
      { id: 'drumming-show', name: '击鼓表演', duration: '随实际场次', description: '时间正好再看，早餐和回酒店时间照常。', status: '1 月 3 日实际场次、预约及票务待确认。', placeId: 'bell-drum-towers', kind: 'optional' },
      { id: 'qianhai-walk', name: '前海散步', duration: '15–25 分钟', description: '想看水域与沿街空间时，可以把部分后海步行时间换到前海。', status: '岸线及路面情况以现场为准。', placeId: 'qianhai', kind: 'optional' },
      { id: 'soong-residence', name: '宋庆龄故居', duration: '30–60 分钟', description: '近现代历史与园林建筑的延伸备选。想进去时缩短步行，优先保证午餐安排。', status: museumPending, placeId: 'soong-ching-ling', kind: 'optional' },
      { id: 'shichahai-skating', name: '什刹海冰场', duration: '视实际情况', description: '只有在官方确认开放且现场条件允许时才考虑，遵守现场安全管理。', status: '1 月 3 日开放、冰况、票务及安全管理待确认。', placeId: 'shichahai-ice', kind: 'optional' },
    ],
  },
  B: {
    id: 'B',
    title: '文脉与礼序',
    englishTitle: 'The Scholarly City',
    area: '孔庙＋国子监',
    preferenceLabel: '备选方案',
    description: '沿国子监街进两组相邻院落，从大成殿与题名碑走到辟雍，读礼制、教育和建筑。',
    keywords: ['儒家礼制', '古代教育', '科举', '传统院落', '历史街巷'],
    preferences: ['更想细看古建筑、碑刻和历史制度', '希望在相邻院落里集中游览', '对儒家礼仪或古代教育感兴趣'],
    geography: '沿国子监街走向孔庙和国子监博物馆。孔庙在东，国子监在西，两者沿同一条街相邻。入馆后跟当天指引完成孔庙、国子监，再视时间到周边公共胡同。开放入口、预约和动线待确认。',
    timeStrategy: '90 分钟内优先给孔庙的大成殿和题名碑、国子监的辟雍。时间不宽裕时，省去出馆后的周边胡同。有户外步行和庭院停留，按气温和体力随时收尾。',
    bufferMinutes: 0,
    stops: [
      {
        id: 'guozijian-street',
        name: '国子监街',
        minutes: 10,
        summary: '站在牌楼下，看看这条街被框成了什么样。',
        theme: '文化建筑如何接入城市街巷',
        observations: ['顺着老树和院墙找下一处入口。', '往旁边挪几步，看看牌楼里的景色怎么变。', '先认清孔庙和国子监，再按指引入馆。'],
        context: [
          '国子监街把传统牌楼、庙学建筑和周边居住街巷放在同一条城市街道上。站在街面，入口的位置和沿街墙线就能提示不同院落怎样接入城市生活。',
          '孔庙与国子监沿街相邻，分别从礼制与教育两条线索理解这片街区，进院后再观察各自的轴线、院落和主要建筑。',
        ],
        advice: '牌楼与院墙看一段即可，留足馆内参观时间。',
        priority: 'core',
        placeId: 'guozijian-street',
        openingStatus: publicStreet,
        sources: [guozijianStreet, temple, academy],
      },
      {
        id: 'confucius-temple',
        name: '北京孔庙',
        minutes: 30,
        summary: '挑一块进士题名碑，试着找一个熟悉的地名。',
        theme: '祭祀礼仪与士人记录',
        observations: ['对照同一行里的姓名与籍贯。', '退到院中，看古树和石碑如何围着大殿。', '沿台阶往上看，找到大成殿屋顶的正中。'],
        context: [
          '孔庙主要承担祭祀孔子及相关礼仪的职能。大成殿在院落轴线上占据主要位置，屋顶、台基和逐进院落的组织帮助理解仪式空间的层次。',
          '进士题名碑保留了不同科次的题名记录，姓名、籍贯等信息如何刻写，是观察科举如何记录和公开士人身份的一条线索。古树、碑刻与主要殿宇一起构成这座院落的环境。',
        ],
        advice: '可用 25–35 分钟，先看大成殿和题名碑；其他碑文按兴趣取舍。',
        priority: 'core',
        placeId: 'confucius-temple',
        openingStatus: museumPending,
        sources: [temple, inscriptions],
      },
      {
        id: 'imperial-college',
        name: '国子监',
        minutes: 35,
        summary: '走过琉璃牌坊，在辟雍的桥前停一停。',
        theme: '中央教育机构的建筑秩序',
        observations: ['回头看牌坊的颜色和门洞。', '沿水池走几步，看方形大殿和圆池的关系。', '再到彝伦堂前，比较两座建筑的入口。'],
        context: [
          '国子监在不同历史时期承担中央教育以及相关管理职能。它与官员培养、礼仪和学校制度有关，其招生背景、管理职责和使用方式随时代变化。',
          '琉璃牌坊在前，辟雍以方形中心建筑、环水和桥组织视线与行走，是清代皇帝讲学礼仪的场所。再往后看彝伦堂，联系其较早承担的讲学功能与整个建筑群的轴线，区分两座教育建筑各自的时代与用途。',
        ],
        advice: '建议 30–40 分钟，时间紧先看辟雍、琉璃牌坊，再视通行情况看彝伦堂。',
        priority: 'core',
        placeId: 'imperial-college',
        openingStatus: museumPending,
        sources: [academy, biyong],
      },
      {
        id: 'surrounding-hutongs',
        name: '周边胡同',
        minutes: 15,
        summary: '走出院门，沿街看看规整的中轴在哪里消失。',
        theme: '从礼制院落回到日常街道',
        observations: ['有余力就沿方家胡同走一小段。', '留意院门和古树怎样挡住转角后的街景。'],
        context: [
          '出馆后回到公共街巷，刚才院内的空间组织有了对照。胡同把出入不同院落的人联系起来，转角和门前空间往往比轴线更能提示日常动线。',
          '方家胡同只作为附近短走的一种选择。五道营商业设施较多，这次只在确有空闲且想经过时考虑。',
        ],
        advice: '该段 15 分钟含弹性时间。冷、累或排队用时较久时，从博物馆公共出口直接返酒店。',
        priority: 'flexible',
        placeId: 'fangjia-hutong',
        openingStatus: publicStreet,
        sources: [guozijianStreet],
      },
    ],
    topics: [
      {
        id: 'temple-and-academy',
        title: '孔庙与国子监怎样分工',
        paragraphs: [
          '相邻两院都与儒学传统相关。孔庙用祭祀建筑与碑刻表达尊孔和礼制，国子监则把中央教育、教育管理及讲学活动落在院落和建筑中。具体职能随时代变化，观察时先看建筑怎么被使用。',
          '在大成殿前看礼仪轴线，到辟雍和彝伦堂看讲学功能怎样改变建筑在院落里的位置、入口和使用方式。',
        ],
        sources: [temple, academy],
      },
      {
        id: 'examination-and-education',
        title: '学校教育怎样联系科举',
        paragraphs: [
          '学校教育与科举考试都是历史上的人才制度，运作方式随朝代变化。在明清背景下，国子监与国家培养士人相关，科举则经由不同层级的考试选拔人才。就读国子监是学习经历，进士是通过相应考试后取得的身份，两者需要分别理解。',
          '题名碑让抽象制度变得可观察。一块碑上记录的姓名、籍贯与科次，提供了制度如何留下记录的线索。看记录组织即可，从现存的碑刻也能理解考试身份怎样进入公共记忆。',
        ],
        sources: [examination, inscriptions, academy],
      },
      {
        id: 'biyong',
        title: '辟雍的方殿、环水与桥',
        paragraphs: [
          '中心的方形殿宇被环形水池围合，桥把水池两侧的空间接通。人在轴线上先看见整个轮廓，经桥越过水面、再接近入口，视线会向中心逐步集中。',
          '用于清代皇帝讲学礼仪的辟雍可以从空间组织理解：环水划出边界，桥与对称布局安排进出，中心建筑成为共同注视的所在。平面图只标示这些空间关系。',
        ],
        sources: [biyong, academy],
      },
    ],
    experiences: [
      { id: 'fangjia-walk', name: '方家胡同短走', duration: '用周边胡同的弹性时间', description: '有余力时，从公共街巷看院门和街道转角。', status: publicStreet, placeId: 'fangjia-hutong', kind: 'optional' },
      { id: 'wudaoying-pass', name: '五道营胡同', duration: '有余裕时经过', description: '商业化程度较高，只在顺路且有兴趣时经过。', status: publicStreet, placeId: 'wudaoying', kind: 'low-priority' },
      { id: 'lama-temple-replacement', name: '雍和宫', duration: '替换整条方案 B', description: '若当天选择雍和宫，用它替换孔庙与国子监，保留原返酒店及午餐时间。', status: extensionPending + ' 门票及预约待确认。', placeId: 'lama-temple', kind: 'replacement' },
    ],
  },
}

const beihai = { title: '北海公园 · 游园公告', url: 'https://www.beihaipark.com.cn/' }
const garden = { title: '北京旅游网 · 濠濮间', url: 'https://lyzz.visitbeijing.com.cn/news/detail?id=24730' }
const willow = { title: '北京旅游网 · 柳荫街', url: 'https://www.visitbeijing.com.cn/article/4EFuzIOhxHZ' }
const mansion = { title: '首都之窗 · 醇亲王府', url: 'https://www.beijing.gov.cn/renwen/rwzyd/qgzdwwbhdw/cwf/202210/t20221031_2848545.html' }
const westStreet = { title: '西城区 · 鼓楼西大街', url: 'https://www.bjxch.gov.cn/xcdt/xxxq/pnidpv882985.html' }
const subway = { title: '北京地铁 · 8 号线', url: 'https://www.bjsubway.com/station/xltcx/line8/2021-12-29/588.html?sk=1' }

function winterStop(id: string, name: string, window: string, minutes: number, theme: string, summary: string,
  observations: string[], context: string[], advice: string, sources: CitywalkSource[], priority: CitywalkStop['priority'] = 'core'): CitywalkStop {
  return { id, name, window, minutes, theme, summary, observations, context, advice, sources, priority, placeId: id,
    openingStatus: sources.includes(beihai) ? '园中园冬季常规 08:30–17:00，临时关闭或修缮按入口公告绕行。' : '以公共道路和现场通行标识为准。' }
}

const morning = [
  winterStop('beihai-south', '永安桥与白塔', '11:00—11:15', 15, '从宫门到园门',
    '从北海南门入园，先在永安桥南端停一停。白塔在远处，桥栏把视线牵到岛上。',
    ['淡季大门票 ¥5 / 人，两人 ¥10。无需联票。', '先把白塔放在中间，再移到桥边，让红墙与湖面各留一半。'],
    ['昨天从午门正中看向太和殿，今天也从正面看一座建筑。不同的是，走到桥边，水面就把整座岛纳入画面。', '试拍两张。第一张沿桥的中线取景，第二张让一边石栏斜着进画面。留着它们，到了东岸再看一次白塔。'],
    '公园冬季常规 06:30–20:00。只走东岸，不绕团城。冬季游船停航。', [beihai]),
  winterStop('qionghua', '琼华岛', '11:15—11:35', 20, '把白塔留在树梢上',
    '过永安桥，沿岛东侧向陟山桥走。白塔只看外观，不登顶。',
    ['沿路留意松柏、红墙和白塔交叠的次序。', '从树枝间取景，等白塔刚好露出塔尖。'],
    ['在桥上看见的是完整的岛。靠近以后，塔身反而会被山石、树木和屋顶分开。沿低处走，看看哪些地方还能望见塔刹。'],
    '10:45 才离店时，缩短拍照停留，优先给濠濮间留时间。', [beihai]),
  winterStop('zhishan', '陟山桥', '11:35—11:45', 10, '换一面看岛',
    '过桥到东岸再回头，看看刚才走过的岛岸。',
    ['找出桥头和岸线相接的位置。', '过桥后往北，留意濠濮间入口。'],
    ['从永安桥望白塔，桥和塔是画面的主角。到陟山桥，试着把桥放在画面一角，用曲折的岸线把目光带回岛上。'],
    '先过桥再停留，让出桥面。', [beihai], 'pass-through'),
  winterStop('haopujian', '濠濮间', '11:45—12:05', 20, '皇家园林里的江南',
    '沿东岸走进这座小园。先让山石挡住视线，再看看水池在哪一次转弯后出现。',
    ['站在亭边，看近处石头、中间池水和远处屋檐。', '两个人各选一处最像杭州的角落，出来再比照片。'],
    ['在杭州熟悉的池、石、亭、廊，放在北海的大湖旁，忽然显得格外小。试着慢走十步，记住水面第一次被山石遮住又露出来的位置。', '昨天在故宫，站到中轴线上就能把几重门排在一起。这里需要绕一步、侧一点身，才能看见下一处景。'],
    '这里是北海段的重点。若现场关闭，沿东岸继续北行，把省下的时间留给北门附近。', [beihai, garden]),
  winterStop('beihai-east', '北海东岸', '12:05—12:20', 15, '湖面作留白',
    '沿东岸向北走，隔水回望琼华岛。试着用枯枝框出白塔。',
    ['把岛放在画面上方，留出一大片湖面。', '岸边风大或结冰就退回内侧步道。'],
    ['把此刻的远景和永安桥上的照片并排看。白塔依然醒目，前景却从笔直的桥栏换成岸边的枝条，岛也显出了完整的轮廓。'],
    '不往西岸绕九龙壁、五龙亭。', [beihai]),
  winterStop('beihai-north', '北门与午间休息', '12:20—12:30', 10, '走出园墙',
    '沿东岸到北门。12:30 出园，午餐休息 40 分钟，13:10 再出发。',
    ['只有提前 15–20 分钟且开放，才顺看静心斋。', '出北门向西约 180 米，按过街指引到前海西街附近的丁字路口。'],
    ['北海有明确的园门。走到什刹海，水边逐渐出现院门、街角和等车的人。接下来的路，把镜头从园林转向街坊生活。'],
    '休息时看风力和体力，在丁字路口选线。午餐时间不计入步行时长。', [beihai], 'pass-through'),
]

const westBank = [
  winterStop('gongwang', '前海西街', '13:10—13:30', 20, '王府外的一段街',
    '北门出发约 805 米。过街到丁字路口左转，沿前海西街往恭王府方向走。',
    ['郭沫若故居和恭王府只看外围。', '避开门前聚集的人群，向右转入柳荫街。'],
    ['从相对安静的园林走回街道，看一眼王府门前的人流，再往前走。真正适合停留的是下一条街。'],
    '若午餐结束较晚、风大或脚累，在路口改走银锭桥近路。', [willow], 'pass-through'),
  winterStop('liuyin', '柳荫街与羊房胡同', '13:30—13:50', 20, '一条明渠的去向',
    '沿柳荫街走到底，左转羊房胡同，再走约 200 米到后海公园南门。这段约 755 米。',
    ['留意树影在哪一扇灰砖院门上停下来。', '让一辆自行车入画，站在公共街巷里拍，不探入院内。'],
    ['柳荫街长约 560 米，过去这里曾有明渠。今天走在街上，水已经不在眼前，路却仍把人引向后海。', '回头看看屋檐的高低。下午的冬日斜光会让门墩、树枝和自行车辐条各自投下一道影子。'],
    '在这里慢走，遇到车和居民先让行。', [willow]),
  winterStop('houhai-north', '后海西岸与北沿', '13:50—14:20', 30, '把半小时留在湖边',
    '从后海公园南门到水边左转，过沿湖小桥，湖始终在右手边。不必上德胜桥。约 1.1 公里。',
    ['野鸭岛附近看水面，西沿转弯处沿湖纵深取景。', '北沿 46 号、44 号看老树、院墙和王府旧址。'],
    ['沿西岸转过弯，先望向远处的城市轮廓，再把视线拉回水边的人。有人晒太阳、散步，湖面是否结冰都不影响这一段。', '北沿 46 号的宋庆龄故居曾是醇亲王府花园的一部分，邻近的 44 号是醇亲王府。溥仪出生在这座王府。昨天看过他生活过的紫禁城，今天从他出生的院墙外走过。'],
    '默认只看外围。只有上午明显提前才考虑进故居。冰场是否开放看现场，留在岸上。', [mansion]),
  winterStop('ganlu', '甘露胡同与鼓楼西大街', '14:20—14:45', 25, '从湖边走到红墙下',
    '从后海北沿穿甘露胡同，右转沿鼓楼西大街向东，绕到鼓楼背后的广场。约 1,123 米。',
    ['从湖岸进胡同，留意视野突然收窄的一刻。', '广化寺北墙外有约 150 米红墙灰瓦，适合拍一张街景。'],
    ['红墙在故宫里围起宫院，在鼓楼西大街却伴着行人和自行车。用和昨天相似的构图拍一张，看看墙外的生活改变了什么。'],
    '14:45 后到广场就简短拍照，优先去地铁。', [westStreet]),
]
const shortcut = winterStop('yinding', '银锭桥近路', '13:10 起', 0, '省下一段湖岸',
  '北门过街到丁字路口，沿前海北沿去银锭桥。过桥经小石碑胡同一带，接鼓楼西大街向东。',
  ['从桥边看看前海与后海相接的水口。', '客流密集就缩短停留，不进烟袋斜街。'],
  ['这段跳过恭王府、柳荫街和后海西岸。站在桥边，一面是开阔水面，一面是胡同入口，仍能看见园林到街巷的变化。'],
  '北门至地铁口全线约 2.1 公里。按实际脚程走，早到可提前回酒店。', [canal])
const finish = [
  winterStop('bell-drum-towers', '钟鼓楼广场', '14:45—14:55', 10, '在两座楼之间看时间',
    '站在广场中央，北边是钟楼，南边是鼓楼。默认只看外围，不等 15:00 击鼓。',
    ['14:20 前到、体力足且不用久排，才考虑登楼。', '14:20 后看外观，14:45 后简短拍照就走。'],
    earlierWalks.A.stops[0].context, '14:55 前南行。演出及开放以当天公告为准。', [axis, towers]),
  winterStop('shichahai-metro', '什刹海站 A2 口', '14:55—15:05', 10, '收起相机，向南走',
    '从广场向南步行约 446 米到什刹海站，目标 15:05 进站。入口管控时按站方指引走。',
    ['搭 8 号线往瀛海方向，王府井站下。', '回东方君悦先取行李，最迟 16:00 带行李出门。'],
    ['经过南锣鼓巷、中国美术馆、金鱼胡同，到王府井。列车运行约 9 分钟，算上安检、候车和步行约 22–31 分钟。'],
    '早到就提前乘车，不为等计划时间而停留。', [subway], 'pass-through'),
]

const sharedWalk = {
  englishTitle: 'FROM THE WHITE PAGODA TO THE HUTONGS',
  description: '从桥上看白塔，穿过濠濮间，再走到胡同与水岸。昨天沿中轴看宫殿，今天从街上看北京人的冬天。',
  keywords: ['白塔', '濠濮间', '街巷', '钟鼓楼'],
  preferences: ['晴朗、风小且脚力好，选后海西岸。', '天冷、午餐晚或昨天爬过景山，选银锭桥近路。'],
  bufferMinutes: 0,
  timeStrategy: '只用提前走完省下的时间，不推迟 15:05 进站。',
  topics: earlierWalks.A.topics,
  experiences: [
    { id: 'jingxin', name: '静心斋', duration: '15–20 分钟', description: '提前走到北门附近才去，12:30 照常出园。', status: '按园内当日公告。', kind: 'optional' as const },
    { id: 'drum', name: '登鼓楼', duration: '视排队而定', description: '仅限 14:20 前到达且体力充足。默认在广场看两楼。', status: '不等 15:00 的表演。', kind: 'optional' as const },
  ],
}
export const citywalkRoutes: Record<CitywalkRouteId, CitywalkRoute> = {
  A: { ...sharedWalk, id: 'A', title: '后海西岸', area: '约 4.23 公里', preferenceLabel: '主线', stops: [...morning, ...westBank, ...finish], geography: '北海北门至什刹海站约 4.23 公里，含广场停留共 115 分钟。全日步行估计 6–7 公里。' },
  B: { ...sharedWalk, id: 'B', title: '银锭桥', area: '约 2.1 公里', preferenceLabel: '近路', stops: [...morning, shortcut, ...finish], geography: '北海北门至什刹海站约 2.1 公里。广场与进站时间是最晚参考，早到早走。' },
}
