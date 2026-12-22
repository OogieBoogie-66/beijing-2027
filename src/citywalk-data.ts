export type CitywalkRouteId = 'A' | 'B'

export interface CitywalkSource {
  title: string
  url: string
}

export interface CitywalkStop {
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

export const citywalkRoutes: Record<CitywalkRouteId, CitywalkRoute> = {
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
        summary: '先站在两楼之间，认出北钟楼、南鼓楼，看看高楼怎样从低矮街巷里显出来。',
        theme: '一座城市怎样共享时间',
        observations: ['在广场回望南北两楼，体会它们沿轴线相望的关系。', '比较两楼的体量、屋顶和立面，再看周边低层胡同。', '观察广场如何同时容纳经过、停留和街坊往来。'],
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
        summary: '借这条斜巷走向湖边，留意它怎样斜切常见的横平竖直街巷。',
        theme: '街巷尺度与商业',
        observations: ['在入口确认斜街与外侧街道的夹角。', '走一小段，比较窄街、门面和行人的距离。', '看今日的招牌和店铺怎样占用老街巷的界面。'],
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
        summary: '在桥边分别望向前海和后海，看窄口怎样把水面与街巷拢在一起。',
        theme: '一座桥如何组织水岸',
        observations: ['辨认前海、后海之间的水口。', '比较街巷出口的视野与桥边的开阔水面。', '有能见度时向远处看看，再回到桥、水、低层建筑的关系。'],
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
        summary: '沿公共街巷走，看看连贯的院墙在哪里让出一处门口。',
        theme: '街巷与居住之间的边界',
        observations: ['看街巷宽度、连续的院墙和不同深浅的门口。', '门楼、门墩和门前台阶能提示入口的尺度及位置。', '留意当代停车、管线和居民出入如何与旧式院墙共处。'],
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
        summary: '出胡同到湖边，在开阔水面和低层岸线之间找一段有光的路。',
        theme: '历史水系与今天的生活',
        observations: ['比较刚才狭窄胡同与湖岸的视野和风感。', '看树木、水面和沿岸低层建筑怎样形成不同层次。', '观察今天散步、临水休息的人如何使用岸线。'],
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
        summary: '先看牌楼、老树和沿街院墙，再走到并列的祭祀与教育院落。',
        theme: '文化建筑如何接入城市街巷',
        observations: ['看牌楼如何从街面框出下一段视野。', '比较树荫、连续院墙与建筑入口的节奏。', '从街面认清孔庙、国子监相邻的位置，再按现场指引入馆。'],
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
        summary: '看大成殿的台基与院轴，再读一块碑上姓名、籍贯等信息怎样排列。',
        theme: '祭祀礼仪与士人记录',
        observations: ['进士题名碑看排列和书写格式，选一块即可。', '大成殿看屋顶、抬高的台基和主院落轴线。', '走到树与碑相邻处，观察它们怎样与建筑共同构成庭院。'],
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
        summary: '先看琉璃牌坊，再绕辟雍看方殿、环水与桥，最后辨认彝伦堂。',
        theme: '中央教育机构的建筑秩序',
        observations: ['琉璃牌坊看构件色彩与它在院落序列中的位置。', '辟雍看中心建筑、环形水池、桥与入口之间的对称关系。', '辨认轴线上的彝伦堂，和辟雍的空间形式对照。'],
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
        summary: '把馆内的院落尺度与街巷对照，有余力就走一段方家胡同。',
        theme: '从礼制院落回到日常街道',
        observations: ['比较馆内整齐轴线与公共街巷的步行尺度。', '留意院墙、门口和古树怎样改变转角处的视线。'],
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
