import type { PalacePhoto } from './palace-guide-images'

const houhaiPhoto: PalacePhoto = {
  src: 'images/houhai-winter.webp',
  width: 1120,
  height: 840,
  alt: '冬日后海的石桥与沿岸街巷',
  caption: '冬日后海',
  author: 'EditQ',
  license: 'CC0 1.0',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:Houhai_Lake_in_winter_3.jpg',
  licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
}

const biyongPhoto: PalacePhoto = {
  "src": "images/citywalk/biyong.webp",
  "width": 1280,
  "height": 720,
  "alt": "国子监辟雍正面、石桥、环水边栏和重檐",
  "caption": "国子监辟雍正面。由桥望向正门，可读出中心与四周的对称关系。",
  "author": "Peiyu Liu",
  "sourceUrl": "https://commons.wikimedia.org/wiki/File:Guozijian_building_1.jpg",
  "license": "CC BY-SA 2.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
}

const glazedArchPhoto: PalacePhoto = {
  "src": "images/citywalk/imperial-college-arch.webp",
  "width": 960,
  "height": 640,
  "alt": "北京国子监的琉璃牌坊及前方步道",
  "caption": "从步道望国子监琉璃牌坊，留意彩色琉璃构件和三门的层次。",
  "author": "Philip Larson",
  "sourceUrl": "https://commons.wikimedia.org/wiki/File:Guozijian_1.jpg",
  "license": "CC BY-SA 2.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
}

export const citywalkCovers: Partial<Record<'A' | 'B', PalacePhoto>> = {
  A: {
    "src": "images/citywalk/drum-view.webp",
    "width": 1280,
    "height": 960,
    "alt": "从北京钟楼俯瞰鼓楼和连接两楼的街区",
    "caption": "从钟楼望向鼓楼，两座建筑之间的轴线向胡同延伸。",
    "author": "Toadspike",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Beijing_Drum_Tower.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  B: biyongPhoto,
}

export const citywalkPhotos: Partial<Record<string, PalacePhoto>> = {
  "bell-drum-towers": {
    "src": "images/citywalk/drum-tower.webp",
    "width": 960,
    "height": 640,
    "alt": "北京鼓楼的红墙、重檐和前景灰瓦",
    "caption": "鼓楼的高台和重檐，衬出了周围街巷的低尺度。",
    "author": "Chen Yihan / Czzhermit",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:The_Drum_Tower_in_Beijing.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "bell-tower": {
    "src": "images/citywalk/bell-tower.webp",
    "width": 960,
    "height": 720,
    "alt": "北京钟楼的灰色台基和楼身",
    "caption": "北京钟楼。可与砖红色的鼓楼对照观察。",
    "author": "Zaptel",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Beijingbelltower1.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
  },
  "yandai": {
    "src": "images/citywalk/yandai-entrance.webp",
    "width": 637,
    "height": 960,
    "alt": "烟袋斜街的牌楼、灯笼和两侧沿街建筑",
    "caption": "穿过烟袋斜街牌楼，街道由开阔路口收进窄巷。",
    "author": "Bgabel",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:CN-pek-hutong-bei-trommelturm.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "yinding": {
    "src": "images/citywalk/yinding-bridge.webp",
    "width": 960,
    "height": 712,
    "alt": "什刹海银锭桥的石拱、桥栏和岸边街面",
    "caption": "银锭桥。桥面将两岸步行街巷接到一起。",
    "author": "Shizhao",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E9%93%B6%E9%94%AD%E6%A1%A5.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "yaer-hutong": {
    "src": "images/citywalk/yaer-hutong.webp",
    "width": 960,
    "height": 720,
    "alt": "鸦儿胡同的灰砖院墙、临街门窗与路面",
    "caption": "鸦儿胡同街面。留意院墙、门窗和日常通行共用的空间。",
    "author": "Hermann Luyken",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:2014.09.04.153332_Ya%27er_Hutong_Beijing.jpg",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en"
  },
  "courtyard-entrance": {
    "src": "images/citywalk/courtyard-entrance.webp",
    "width": 682,
    "height": 909,
    "alt": "北京胡同里通向四合院的院门和门前街巷",
    "caption": "北京四合院入口示例，从公共街面看院门与院墙的衔接。",
    "author": "Snowyowls",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hutong_Jiemen_(Snowyowls).jpg",
    "license": "CC BY-SA 1.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/1.0"
  },
  "guozijian-street": {
    "src": "images/citywalk/guozijian-street.webp",
    "width": 960,
    "height": 640,
    "alt": "国子监街街道上的牌楼、古树和红墙",
    "caption": "国子监街。牌楼横跨街道，红墙沿树荫向前展开。",
    "author": "Andrzej Otrębski",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Beijing_Guozijian_Str_3.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "confucius-temple": {
    "src": "images/citywalk/confucius-temple.webp",
    "width": 960,
    "height": 638,
    "alt": "北京孔庙庭院内的中轴通道与两侧古树",
    "caption": "北京孔庙庭院。石道、古树和礼仪建筑共同组织了进入的视线。",
    "author": "LuxTonnerre",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:BeijingConfuciusTemple2.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
  },
  "dacheng-hall": {
    "src": "images/citywalk/dacheng-hall.webp",
    "width": 960,
    "height": 720,
    "alt": "北京孔庙大成殿在庭院古树之间露出正面",
    "caption": "从庭院望大成殿。屋顶、台基与正面入口是现场观察重点。",
    "author": "Ermell",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Peking_Konfuzius_Tempel_-20071022-RM-091826.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "surrounding-hutongs": {
    "src": "images/citywalk/fangjia-gate.webp",
    "width": 960,
    "height": 640,
    "alt": "国子监街上的方家胡同小学北门，灰砖墙之间的传统门楼",
    "caption": "国子监街上的方家胡同小学北门。从街面可观察院墙与门楼。",
    "author": "N509FZ",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:North_gate_of_Fangjia_Hutong_Primary_School_(20241129152138).jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "jinshi-steles": {
    "src": "images/citywalk/jinshi-steles.webp",
    "width": 960,
    "height": 720,
    "alt": "北京孔庙内，古树下成排排列的进士题名碑",
    "caption": "北京孔庙的进士题名碑。现场可看碑身分栏与碑列的布置。",
    "author": "호고호",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E8%BF%9B%E5%A3%AB%E9%A2%98%E5%90%8D%E7%A2%91.jpg",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en"
  },
  'houhai-north': houhaiPhoto,
  biyong: biyongPhoto,
  'imperial-college': glazedArchPhoto,
  'imperial-college-arch': glazedArchPhoto,
}
