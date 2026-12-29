export interface PalaceSource {
  label: string
  url: string
}

export interface PalaceChapter {
  id: string
  number: string
  title: string
  english: string
  theme: string
  duration: string
  optional?: boolean
}

export interface PalaceBuilding {
  id: string
  name: string
  chapterId: string
  order: number
  summary: string
  historicalFunction: string
  architectureFeatures: string[]
  observationPoints: string[]
  suggestedDuration: string
  priority: '核心' | '优先' | '过渡' | '出口' | '可选'
  nextBuildingId: string | null
  nextRelation: string
  openingStatus: string
  sourceReferences: PalaceSource[]
}

export interface ArchitectureTopic {
  id: string
  title: string
  summary: string
  points: { title: string; text: string }[]
  sourceReferences: PalaceSource[]
}

export interface OptionalArea {
  id: string
  name: string
  duration: string
  durationMin: number
  durationMax: number
  description: string
  openingStatus: string
  placeId?: string
  sourceReferences: PalaceSource[]
}

const museumOverview = { label: '故宫博物院 · 建筑总览', url: 'https://www.dpm.org.cn/explore/buildings.html' }
const museumVisit = { label: '故宫博物院 · 参观', url: 'https://www.dpm.org.cn/Visit.html' }
const centralAxis = { label: '北京中轴线 · 故宫', url: 'https://www.bjaxiscloud.com/weben/address/details/1558143964141912066.html' }
const jingshanSource = { label: '北京中轴线 · 景山', url: 'https://www.bjaxiscloud.com/weben/address/details/1558142840655642625.html' }
function museumBuilding(name: string, entry: number): PalaceSource {
  return { label: `故宫博物院 · ${name}`, url: `https://www.dpm.org.cn/explore/building/${entry}.html` }
}

const meridianGateSource = museumBuilding('午门', 236454)
const supremeHarmonyGateSource = museumBuilding('太和门与内金水桥', 236439)
const supremeHarmonyHallSource = museumBuilding('太和殿', 236465)
const centralHarmonyHallSource = museumBuilding('中和殿', 236464)
const preservingHarmonyHallSource = museumBuilding('保和殿', 236434)
const heavenlyPurityGateSource = museumBuilding('乾清门', 236473)
const heavenlyPurityPalaceSource = museumBuilding('乾清宫', 236472)
const unionHallSource = museumBuilding('交泰殿', 236467)
const earthlyTranquilityPalaceSource = museumBuilding('坤宁宫', 236487)
const imperialGardenSource = museumBuilding('御花园', 236519)
const piledEleganceHillSource = museumBuilding('堆秀山', 236429)
const sceneryPavilionSource = museumBuilding('御景亭', 236490)
const divineProwessGateSource = museumBuilding('神武门', 236456)
const museumOpeningPending = '2027年1月2日开放范围及现场观看条件待确认。'

export const palaceChapters: PalaceChapter[] = [
  {
    id: 'entering', number: '01', title: '进入皇城', english: 'Entering the Imperial Palace',
    theme: '空间序列与皇权秩序', duration: '11:30–11:50',
  },
  {
    id: 'ceremonial', number: '02', title: '国家礼仪', english: 'The Architecture of Power',
    theme: '国家礼仪、建筑等级与皇权表达', duration: '11:50–12:30',
  },
  {
    id: 'inner-court', number: '03', title: '外朝与内廷', english: 'Beyond the Ceremonial Court',
    theme: '政治制度、宫廷生活与建筑功能演变', duration: '12:30–12:50',
  },
  {
    id: 'east', number: '04', title: '外东路与两馆', english: 'Eastern Galleries',
    theme: '机械钟表、皇家珍宝与宁寿宫', duration: '12:50–14:25',
  },
  {
    id: 'garden', number: '05', title: '皇家园林与告别', english: 'The Imperial Garden',
    theme: '园林尺度、自然与建筑的关系', duration: '14:25–14:50',
  },
]

export type PalaceStop = Omit<PalaceBuilding, 'order' | 'nextBuildingId'>

const axisBuildings: PalaceStop[] = [
  {
    id: 'meridian-gate', name: '午门', chapterId: 'entering',
    summary: '走进午门，留意天空是怎样变窄又变宽的。',
    historicalFunction: '午门是紫禁城正门。宫城的入口序列在此由城墙外转进内侧，威仪首先来自建筑的体量和围合。',
    architectureFeatures: ['中央城楼与两侧翼楼围成凹字形。', '高城台抬起上部建筑，门洞将宽阔的外部空间收紧。'],
    observationPoints: ['站在门外，看两翼怎样向你伸来。', '出门洞再回望，两侧翼楼还看得见吗？'],
    suggestedDuration: '约 8 分钟', priority: '优先',
    nextRelation: '出门向前，在白石栏杆间找中间那座桥。',
    openingStatus: museumOpeningPending, sourceReferences: [meridianGateSource],
  },
  {
    id: 'inner-golden-water-bridges', name: '内金水桥', chapterId: 'entering',
    summary: '内金水河在这里弯了一道，五座桥并排跨过水面。',
    historicalFunction: '内金水河横过太和门前的广场，石桥承接南北方向的通行，把宫门和外朝庭院连接起来。',
    architectureFeatures: ['桥身成组排列，与横向的河道形成对照。', '石栏杆沿桥身展开，连起靠近地面的细节与开阔的广场。'],
    observationPoints: ['看五座桥如何排开，再找正对中轴的一座。', '沿汉白玉栏杆看向水面，比较横向河道与纵向轴线。'],
    suggestedDuration: '约 5 分钟', priority: '过渡',
    nextRelation: '过桥后目光由水平的水线抬向太和门，门后的更大院落仍被遮住。',
    openingStatus: museumOpeningPending, sourceReferences: [supremeHarmonyGateSource],
  },
  {
    id: 'gate-of-supreme-harmony', name: '太和门', chapterId: 'entering',
    summary: '先别急着穿门。太和殿要走到哪里才看得全？',
    historicalFunction: '太和门是外朝宫殿的正门。明代曾在这里御门听政，清初这一活动移到乾清门。',
    architectureFeatures: ['重檐歇山顶覆盖门身，太和门、门前广场与内金水桥共同界定外朝的入口。', '门前铜狮为近距离观察提供参照。'],
    observationPoints: ['在能看见铜狮的地方留意它们与入口的相对位置。', '穿过后回想视野怎样由河、广场和门一步步导向太和殿。'],
    suggestedDuration: '约 7 分钟', priority: '优先',
    nextRelation: '进门后庭院开阔，注意太和殿如何在院落远端占据视觉中心。',
    openingStatus: museumOpeningPending, sourceReferences: [supremeHarmonyGateSource, heavenlyPurityGateSource],
  },
  {
    id: 'hall-of-supreme-harmony', name: '太和殿', chapterId: 'ceremonial',
    summary: '从广场一侧走向正中，看看太和殿是怎样被三层白石台基托起来的。',
    historicalFunction: '太和殿用于皇帝登极、大婚、重大节庆等国家典礼。日常政务另有场所。',
    architectureFeatures: ['重檐庑殿顶有两层檐口，上部四面出坡。', '三层汉白玉台基抬高殿身，黄色琉璃瓦、斗栱和彩画共同构成视觉层次。', '太和殿檐角设十个走兽，是故宫博物院建筑条目记载的特例。'],
    observationPoints: ['从广场比一比殿身、台基和人的尺度。', '移到侧面看两层檐口的曲线、四面坡面和台基层次。', '抬头找檐下的斗栱与彩画，再用局部照片辨认屋脊上的走兽。'],
    suggestedDuration: '约 20 分钟', priority: '核心',
    nextRelation: '绕过宏大的正殿，接下来的方形小殿服务于正式典礼开始前的准备。',
    openingStatus: museumOpeningPending, sourceReferences: [supremeHarmonyHallSource],
  },
  {
    id: 'hall-of-central-harmony', name: '中和殿', chapterId: 'ceremonial',
    summary: '大典开始前，皇帝可以在这座方形小殿里稍作休息。',
    historicalFunction: '皇帝赴太和殿举行重大典礼前，可在中和殿暂歇并作准备。',
    architectureFeatures: ['方形平面上为四角攒尖顶，屋面向顶部集中。', '位于太和殿与保和殿之间，体量较两侧大殿收敛。'],
    observationPoints: ['沿屋脊看四面如何汇聚到顶部。', '回看太和殿，比较两座殿宇的屋顶轮廓和尺度。'],
    suggestedDuration: '约 7 分钟', priority: '优先',
    nextRelation: '继续向北，在较宽的保和殿认出顶部带山面的歇山顶。',
    openingStatus: museumOpeningPending, sourceReferences: [centralHarmonyHallSource],
  },
  {
    id: 'hall-of-preserving-harmony', name: '保和殿', chapterId: 'ceremonial',
    summary: '这座殿里办过宴席，也举行过清代的殿试。',
    historicalFunction: '保和殿在不同历史时期用于宴会、礼仪等，清代殿试也曾在此举行。',
    architectureFeatures: ['重檐歇山顶的上部在两侧形成山面，并有下层檐口。', '殿后的大型云龙石雕与台阶、台基共同形成仪式化的中轴。'],
    observationPoints: ['站到侧面，找找屋顶上半部的三角形山面。', '若能走到殿后，看两道石阶之间的云龙石雕。'],
    suggestedDuration: '8–12 分钟', priority: '核心',
    nextRelation: '离开三大殿的高台后到乾清门，从典礼院落走向内廷。',
    openingStatus: museumOpeningPending, sourceReferences: [preservingHarmonyHallSource],
  },
  {
    id: 'gate-of-heavenly-purity', name: '乾清门广场', chapterId: 'inner-court',
    summary: '走到乾清门，身后的外朝与眼前的内廷在这里相接。',
    historicalFunction: '乾清门是内廷中轴的入口，也是外朝与内廷的分界。清代御门听政曾在这里举行。',
    architectureFeatures: ['门前的鎏金铜狮与太和门前的铜狮可对照观看。', '通过门与前后院落的组织，礼仪空间过渡为内廷空间。'],
    observationPoints: ['比较门南与门北庭院的开阔程度。', '从允许停留的位置看鎏金铜狮，再回想太和门前的空间。'],
    suggestedDuration: '5–10 分钟', priority: '核心',
    nextRelation: '从广场向东找景运门，按现场标识前往钟表馆。乾清宫有余力再看。',
    openingStatus: museumOpeningPending, sourceReferences: [heavenlyPurityGateSource],
  },
  {
    id: 'palace-of-heavenly-purity', name: '乾清宫', chapterId: 'inner-court',
    summary: '皇帝曾在乾清宫起居，也在这里处理政务、举行典礼。',
    historicalFunction: '乾清宫曾是明代及清初皇帝的寝宫，后来承担政务与礼仪等功能。清代秘密建储制度下，建储匣曾存放在「正大光明」匾后。',
    architectureFeatures: ['和太和殿一样是重檐庑殿顶，但乾清宫位于单层汉白玉台基上。', '宫内匾额和陈设反映政治、礼仪功能。'],
    observationPoints: ['比一比乾清宫与外朝殿宇的庭院进深和人的尺度。', '若开放条件允许，从参观位置找「正大光明」匾与中央陈设。'],
    suggestedDuration: '8–10 分钟', priority: '核心',
    nextRelation: '向北到交泰殿，观察一座体量收敛的小殿在后三宫中的位置。',
    openingStatus: museumOpeningPending, sourceReferences: [heavenlyPurityPalaceSource],
  },
  {
    id: 'hall-of-union', name: '交泰殿', chapterId: 'inner-court',
    summary: '还记得中和殿吗？后三宫的中间也有一座攒尖顶小殿。',
    historicalFunction: '交泰殿用于皇后相关礼仪，也与清代宝玺的存放有关。',
    architectureFeatures: ['攒尖顶将屋脊向中央收拢。', '处于乾清宫与坤宁宫之间，从体量到屋顶均可与中和殿对照。'],
    observationPoints: ['找屋脊汇聚的位置，回想中和殿的方形轮廓。', '站在允许通行的位置，看小殿怎样衔接南北两座宫殿。'],
    suggestedDuration: '约 5 分钟', priority: '核心',
    nextRelation: '交泰殿之后是坤宁宫，接着看内廷礼仪与宫廷居住怎样叠加在一座建筑里。',
    openingStatus: museumOpeningPending, sourceReferences: [unionHallSource],
  },
  {
    id: 'palace-of-earthly-tranquility', name: '坤宁宫', chapterId: 'inner-court',
    summary: '明代皇后的寝宫，到了清代，西侧用于祭祀，东侧暖阁曾用作大婚礼房。',
    historicalFunction: '坤宁宫在明代是皇后寝宫。清代改建后，西侧用于萨满祭祀，东侧暖阁曾用于皇帝大婚仪式。',
    architectureFeatures: ['殿内不同空间曾承担不同的礼仪与生活功能。', '同一座宫殿通过内部格局的调整响应不同历史时期的使用方式。'],
    observationPoints: ['若可观看内景，留意入口、分隔和陈设怎样提示不同用途。', '在院中回望后三宫的顺序，比较典礼、政务和生活空间彼此的距离。'],
    suggestedDuration: '约 7 分钟', priority: '优先',
    nextRelation: '主线向北进入御花园。有余裕时，可先择一处实际开放的内廷区域。',
    openingStatus: museumOpeningPending, sourceReferences: [earthlyTranquilityPalaceSource],
  },
  {
    id: 'imperial-garden', name: '御花园附近', chapterId: 'garden',
    summary: '走了这么久的直路，现在可以沿着树和石头绕一绕了。',
    historicalFunction: '御花园位于内廷中轴北段，用于宫廷游憩。亭台、山石和植物使建筑尺度由宫殿转向园林。',
    architectureFeatures: ['堆秀山与御景亭把人工山石和亭台结合。', '古柏、亭台和石子铺地在不同高度展开细部。'],
    observationPoints: ['抬头找堆秀山与御景亭，再比较古树和亭台的轮廓。', '低头看石子铺地的图案，感受从大广场进入园林后的尺度变化。'],
    suggestedDuration: '按体力入园', priority: '可选',
    nextRelation: '由园林继续向北至神武门。出门后步行过街去景山南门。',
    openingStatus: museumOpeningPending, sourceReferences: [imperialGardenSource, piledEleganceHillSource, sceneryPavilionSource],
  },
  {
    id: 'gate-of-divine-prowess', name: '神武门', chapterId: 'garden',
    summary: '出神武门前，再回头看一眼这条从午门开始的路。',
    historicalFunction: '神武门是紫禁城北门，与南端午门一起标定宫城中轴的南北边界。',
    architectureFeatures: ['城台及门楼把视线从内廷院落重新带回城墙和城外街道。'],
    observationPoints: ['出门前后各看一次空间如何打开，并回忆午门的入口体验。', '过街前看现场指引，确认景山南门方向。'],
    suggestedDuration: '约 5 分钟', priority: '出口',
    nextRelation: '步行至景山南门，若风大或疲劳可直接去烤肉宛。',
    openingStatus: '2027年1月2日实际出口动线待确认。', sourceReferences: [divineProwessGateSource, museumVisit],
  },
]

export const palaceSegments = [
  ['11:30–11:50', '午门 → 内金水桥 → 太和门'],
  ['11:50–12:30', '太和殿 → 中和殿 → 保和殿'],
  ['12:30–12:50', '乾清门广场 → 景运门'],
  ['12:50–13:25', '钟表馆 · 清宫机械钟表'],
  ['13:25–14:25', '珍宝馆 → 九龙壁 → 皇极殿与宁寿宫 → 乐寿堂、珍妃井方向'],
  ['14:25–14:50', '御花园附近 → 神武门'],
]

export const innerCourtReading = axisBuildings.slice(7, 10)

const easternStops: PalaceStop[] = [
  {
    id: 'jingyun-gate', name: '景运门', chapterId: 'inner-court', priority: '过渡',
    summary: '在乾清门广场向东转，沿开放路线从景运门进入东侧宫区。',
    historicalFunction: '景运门联系乾清门广场与东侧宫区。', architectureFeatures: ['比较东西向门洞与南北轴线的视野。'],
    observationPoints: ['回望广场和门洞的尺度变化。', '留意奉先殿钟表馆方向的指示牌。'],
    suggestedDuration: '约 10 分钟', nextRelation: '按开放路线走向奉先殿。',
    openingStatus: '以当天通行方向为准。', sourceReferences: [museumOverview],
  },
  {
    id: 'clock-gallery', name: '钟表馆', chapterId: 'east', priority: '核心',
    summary: '在奉先殿看清宫机械钟表。先辨认时针与表盘，再找装饰里可以活动的部分。',
    historicalFunction: '奉先殿是清代皇室祭祖的场所。', architectureFeatures: ['看殿内柱列如何划分展览空间。'],
    observationPoints: ['观察人物、水景和花饰之间的机械联系。', '给珍宝馆与宁寿宫区域留约一小时。'],
    suggestedDuration: '12:50–13:25', nextRelation: '按现场标识前往宁寿宫区珍宝馆入口。',
    openingStatus: '计划当日补购，规则待确认。淡季 15:40 停止入馆。', sourceReferences: [museumVisit],
  },
  {
    id: 'treasure-gallery', name: '珍宝馆', chapterId: 'east', priority: '核心',
    summary: '珍宝馆与宁寿宫区域合计约一小时。入区后沿开放方向看九龙壁、皇极殿与北侧院落。',
    historicalFunction: '宁寿宫区曾为乾隆皇帝归政后居住而改建。', architectureFeatures: ['比较这里与外朝三大殿的院落尺度。'],
    observationPoints: ['挑一件金器或玉器，先猜用途，再读展签。', '留意器物上与建筑彩画相呼应的纹样。'],
    suggestedDuration: '13:25–14:25 全区', nextRelation: '按入口指引找九龙壁。',
    openingStatus: '计划当日补购，规则待确认。淡季 15:40 停止入馆。', sourceReferences: [museumVisit],
  },
  {
    id: 'nine-dragons', name: '九龙壁', chapterId: 'east', priority: '优先',
    summary: '先退到能看清整面影壁的位置，再靠近观察琉璃拼接。',
    historicalFunction: '影壁在皇极门前遮挡视线，标出院落入口。', architectureFeatures: ['留意壁顶、壁身和基座的层次。'],
    observationPoints: ['找出正面朝向你的龙。', '顺着龙身看云浪如何连接相邻画面。'],
    suggestedDuration: '含在珍宝馆段', nextRelation: '经皇极门一带向北，依开放方向走。',
    openingStatus: '随珍宝馆区域开放。', sourceReferences: [museumOverview],
  },
  {
    id: 'ningshou', name: '皇极殿与宁寿宫', chapterId: 'east', priority: '优先',
    summary: '从皇极殿向宁寿宫走，比较前后两重院落。',
    historicalFunction: '这里也有前朝后寝的布局。', architectureFeatures: ['沿院落中线观察门、台基与屋顶的呼应。'],
    observationPoints: ['对照太和殿前的广场尺度。', '观察从礼仪空间到生活空间的变化。'],
    suggestedDuration: '含在珍宝馆段', nextRelation: '向乐寿堂、珍妃井方向收尾。',
    openingStatus: '以开放院落为准。', sourceReferences: [museumOverview],
  },
  {
    id: 'leshou', name: '乐寿堂与珍妃井方向', chapterId: 'east', priority: '过渡',
    summary: '沿开放通道向北，在乐寿堂、珍妃井一带结束外东路参观。',
    historicalFunction: '乐寿堂所在的后部院落体现了宫廷起居空间的尺度。', architectureFeatures: ['比较庭院与前面殿堂的开间。'],
    observationPoints: ['顺着现场出口标识走。', '时间充裕再进御花园。'],
    suggestedDuration: '含在珍宝馆段', nextRelation: '前往御花园附近，也可按指引直达神武门。',
    openingStatus: '以现场开放范围和单向通行为准。', sourceReferences: [museumOverview],
  },
]

const visitOrder = [...axisBuildings.slice(0, 7), ...easternStops, ...axisBuildings.slice(10)]
export const palaceBuildings: PalaceBuilding[] = visitOrder.map((stop, index) => ({
  ...stop, order: index + 1, nextBuildingId: visitOrder[index + 1]?.id ?? null,
}))

export const hallComparison = [
  { name: '太和殿', function: '重大国家典礼', roof: '重檐庑殿顶' },
  { name: '中和殿', function: '典礼前准备与休息', roof: '四角攒尖顶' },
  { name: '保和殿', function: '宴会、殿试等', roof: '重檐歇山顶' },
]

export const architectureTopics: ArchitectureTopic[] = [
  {
    id: 'roofs',
    title: '如何看懂中国传统建筑屋顶',
    summary: '先数檐口，再看屋脊和山面。沿外朝三大殿走一遍，就能比较三种不同的轮廓。',
    points: [
      { title: '庑殿顶', text: '太和殿的屋顶四面出坡，沿侧面看不见歇山顶那样的上部山面。' },
      { title: '歇山顶', text: '保和殿的屋顶上部两侧有山面，下部向四面出坡，侧面最容易辨认。' },
      { title: '攒尖顶', text: '中和殿的斜脊汇向顶部的一点，方形平面与向心的屋顶轮廓相呼应。' },
      { title: '单檐与重檐', text: '由下往上数檐口。太和殿、保和殿都能看到上下两层。判断建筑等级还要结合历史时期、用途与制度。' },
    ],
    sourceReferences: [supremeHarmonyHallSource, centralHarmonyHallSource, preservingHarmonyHallSource],
  },
  {
    id: 'axis',
    title: '为什么故宫如此强调中轴线',
    summary: '把轴线想成一条组织行走和视线的线索。沿线的门、广场和院落控制着建筑何时进入视野。',
    points: [
      { title: '南北与对称', text: '由午门向神武门走，比较两侧建筑的分布。中央殿宇与对称的侧翼帮助形成空间秩序。' },
      { title: '门与院落', text: '午门门洞、太和门前广场、太和殿庭院形成收束与展开的节奏。' },
      { title: '外朝与内廷', text: '乾清门串联礼仪大殿和皇帝、皇后的宫居区域。从两侧院落的尺度中体会功能转换。' },
    ],
    sourceReferences: [museumOverview, meridianGateSource, heavenlyPurityGateSource, centralAxis],
  },
  {
    id: 'ridge-figures',
    title: '如何观察屋脊走兽',
    summary: '从屋檐转角沿斜脊向上找。走兽在檐角附近排成一列，与正脊两端的构件位置有别。',
    points: [
      { title: '先看位置', text: '站到太和殿侧前方，在檐角的斜脊上找最前端的人物形象和后方的兽形构件。' },
      { title: '太和殿的特例', text: '太和殿的檐角有十个走兽。数的时候从领头的人物形象之后开始。走兽的使用与官式建筑的等级、用途和规制有关，也要结合历史时期判断。' },
    ],
    sourceReferences: [supremeHarmonyHallSource],
  },
  {
    id: 'timber',
    title: '斗拱、台基与木构建筑',
    summary: '从地面往上看：台基托起殿身，柱梁组织木构，斗栱和出檐构成明暗交替的边缘。',
    points: [
      { title: '先看台基', text: '太和殿的高台、栏杆和踏道把建筑抬高，也让进入礼仪空间的过程更清晰。' },
      { title: '再看柱梁与斗栱', text: '斗形构件和弓形的栱叠合，位于柱头或檐下。它们参与托承、连接和出檐，具体作用随位置和时代而异。' },
      { title: '最后看彩画', text: '沿檐下看梁枋上的彩画如何顺着木构分段展开。对比阳光下的屋顶与檐下的色彩和阴影。' },
    ],
    sourceReferences: [supremeHarmonyHallSource, sceneryPavilionSource],
  },
  {
    id: 'colors',
    title: '故宫的色彩体系',
    summary: '站远看黄色、红色和白色的大面积对比，走近再找青绿彩画和阴影。',
    points: [
      { title: '黄色琉璃瓦', text: '先找外朝大殿的黄釉屋面，再到御花园看御景亭的绿瓦黄边。颜色要与使用部位、建筑功能及工艺一起看。' },
      { title: '红墙、红柱与白石', text: '墙和柱框出立面，汉白玉台基与栏杆在其下形成明亮的水平层次。' },
      { title: '檐下青绿彩画', text: '抬头看梁枋、斗栱附近的彩画色彩。理解颜色时，要同时看使用部位、建筑用途与时代。' },
    ],
    sourceReferences: [supremeHarmonyHallSource, supremeHarmonyGateSource, sceneryPavilionSource],
  },
]

export const optionalAreas: OptionalArea[] = [
  {
    id: 'clock-gallery', name: '钟表馆', duration: '35 分钟', durationMin: 35, durationMax: 35,
    description: '在奉先殿一带看钟表。先找表盘和指针，再找人物、水景或花饰，想想同一套机械怎样让它们动起来。',
    openingStatus: '当日补购规则待确认，淡季 15:40 停止入馆。', placeId: 'clock-gallery', sourceReferences: [museumVisit],
  },
  {
    id: 'treasure-gallery', name: '珍宝馆', duration: '60 分钟', durationMin: 60, durationMax: 60,
    description: '进宁寿宫区先看九龙壁，找一找正面朝向你的龙。入展厅挑一件金器或玉器，先猜用途，再读展签看纹样和工艺。',
    openingStatus: '当日补购规则待确认，淡季 15:40 停止入馆。', placeId: 'treasure-gallery', sourceReferences: [museumVisit],
  },
  {
    id: 'jingshan', name: '景山公园', duration: '45 分钟', durationMin: 45, durationMax: 45,
    description: '默认前往。神武门步行至景山南门，登万春亭看紫禁城和中轴线。风大、能见度低或疲劳时可取消。',
    openingStatus: '2027年1月2日开放与登高条件待确认。', placeId: 'jingshan', sourceReferences: [jingshanSource, museumVisit],
  },
]
