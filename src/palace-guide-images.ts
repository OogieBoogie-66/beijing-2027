export interface PalacePhoto {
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

export const palacePhotos: Partial<Record<string, PalacePhoto>> = {
  "meridian-gate": {
    "src": "images/palace/meridian-gate.webp",
    "width": 960,
    "height": 480,
    "alt": "午门南面的城台、中央城楼及向前伸出的两翼",
    "caption": "从南面望午门，翼楼向前围合入口广场。",
    "author": "Morio",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Meridian_Gate_(Forbidden_City)_2015_December.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "gate-of-supreme-harmony": {
    "src": "images/palace/gate-of-supreme-harmony.webp",
    "width": 960,
    "height": 720,
    "alt": "故宫太和门及门前广场",
    "caption": "从广场望太和门，越过这道门才进入太和殿前广场。",
    "author": "そらみみ",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gate_of_Supreme_Harmony_20160826-4.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "hall-of-supreme-harmony": {
    "src": "images/palace/hall-of-supreme-harmony.webp",
    "width": 960,
    "height": 640,
    "alt": "从太和殿广场正面望太和殿与台基",
    "caption": "太和殿正面。屋顶层次、台基与广场在中轴线上依次展开。",
    "author": "N509FZ",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hall_of_Supreme_Harmony_(20241127120000).jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "hall-of-union": {
    "src": "images/palace/hall-of-union-wide.webp",
    "width": 960,
    "height": 606,
    "alt": "故宫交泰殿正面及攒尖顶",
    "caption": "交泰殿正面。攒尖顶向中央收拢，可与中和殿对看。",
    "author": "Gisling",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E4%BA%A4%E6%B3%B0%E6%AE%BF.JPG",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "palace-of-earthly-tranquility": {
    "src": "images/palace/palace-of-earthly-tranquility.webp",
    "width": 960,
    "height": 640,
    "alt": "从斜侧面望坤宁宫重檐屋顶、红柱及院墙",
    "caption": "从侧面看坤宁宫。殿身、院墙与邻近建筑距离较近。",
    "author": "N509FZ",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Palace_of_Earthly_Tranquility_(20220218133044).jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "imperial-garden": {
    "src": "images/palace/imperial-garden.webp",
    "width": 960,
    "height": 720,
    "alt": "故宫御花园冬日树木与树后亭式建筑",
    "caption": "冬日御花园。树木、园路和亭式建筑压低了步行视线。",
    "author": "江上清风1961",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E6%95%85%E5%AE%AB%E5%BE%A1%E8%8A%B1%E5%9B%AD_-_panoramio.jpg",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
  },
  "inner-golden-water-bridges": {
    "src": "images/palace/inner-golden-water-bridges.webp",
    "width": 960,
    "height": 638,
    "alt": "午门内一座内金水桥的汉白玉栏杆与河道",
    "caption": "从侧面看内金水桥，白石栏杆沿桥拱上升。远处可回望午门。",
    "author": "Jorge Láscar from Australia",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lascar_The_Outer_Court_-_Forbidden_City_(4497568255).jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
  },
  "hall-of-central-harmony": {
    "src": "images/palace/hall-of-central-harmony.webp",
    "width": 960,
    "height": 640,
    "alt": "中和殿的方形殿身及攒尖顶",
    "caption": "中和殿。斜侧视角可见两面屋坡向同一个顶点收拢。",
    "author": "Balon Greyjoy",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:20200110_Hall_of_Central_Harmony-2.jpg",
    "license": "CC0",
    "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
  },
  "hall-of-preserving-harmony": {
    "src": "images/palace/hall-of-preserving-harmony.webp",
    "width": 960,
    "height": 640,
    "alt": "保和殿的重檐歇山屋顶和前檐红柱",
    "caption": "从斜侧看保和殿。上檐两侧可见歇山顶的山面。",
    "author": "Jan Bockaert",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:2015-01-10_Hall_of_Preserving_Harmony_(Forbidden_City).jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
  },
  "gate-of-heavenly-purity": {
    "src": "images/palace/gate-of-heavenly-purity.webp",
    "width": 960,
    "height": 640,
    "alt": "乾清门及两侧红墙、门前广场",
    "caption": "乾清门和两侧院墙。跨过这道门，行走尺度随之改变。",
    "author": "Balon Greyjoy",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:20200110_Gate_of_Heavenly_Purity-3.jpg",
    "license": "CC0",
    "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
  },
  "palace-of-heavenly-purity": {
    "src": "images/palace/palace-of-heavenly-purity.webp",
    "width": 960,
    "height": 493,
    "alt": "乾清宫正面与院内通往殿前的台阶和栏杆",
    "caption": "乾清宫正面，院内通道引向殿前台阶。",
    "author": "N509FZ",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Palace_of_Heavenly_Purity_(20220218132818).jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "gate-of-divine-prowess": {
    "src": "images/palace/gate-of-divine-prowess.webp",
    "width": 960,
    "height": 720,
    "alt": "从宫城外看故宫神武门正面",
    "caption": "从宫城外回望神武门，城台与城楼共同收束北端。",
    "author": "user:kallgan",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Forbidden_City_Beijing_Shenwumen_Gate.JPG",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/"
  }
}

export const palaceDetailPhotos: Record<string, PalacePhoto> = {
  "heavenly-purity-plaque": {
    "src": "images/palace/heavenly-purity-plaque.webp",
    "width": 960,
    "height": 638,
    "alt": "乾清宫殿内的宝座及上方的正大光明匾",
    "caption": "乾清宫宝座区。正大光明匾悬在宝座上方。",
    "author": "Vaiz Ha",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dragon_Throne_Palace_of_Heavenly_Purity_Forbidden_City_Beijing.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
  },
  "heavenly-purity-gate-painting": {
    "src": "images/palace/gate-of-heavenly-purity-decor.webp",
    "width": 960,
    "height": 640,
    "alt": "故宫乾清门椽子和檐下万寿彩画局部",
    "caption": "乾清门檐下万寿彩画，图案沿木构件排列。",
    "author": "Gisling",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E6%95%85%E5%AE%AB%E4%B9%BE%E6%B8%85%E9%97%A8%E6%A4%BD%E5%AD%90%E4%B8%87%E5%AF%BF%E5%BD%A9%E7%94%BB.JPG",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
  },
  "supreme-harmony-side": {
    "src": "images/palace/supreme-harmony-side.webp",
    "width": 960,
    "height": 540,
    "alt": "从东南侧斜看太和殿屋顶、屋檐、红柱及台基",
    "caption": "从东南看太和殿。斜侧视角适合观察屋檐曲线及殿身与台基的关系。",
    "author": "Daniel Case",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hall_of_Supreme_Harmony,_Forbidden_City,_from_southeast.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "supreme-harmony-platform": {
    "src": "images/palace/supreme-harmony-platform.webp",
    "width": 960,
    "height": 720,
    "alt": "从西北看太和殿与下方逐层收进的白石台基",
    "caption": "从西北看太和殿台基。白石栏杆的横线标出层与层之间的分界。",
    "author": "秋水平湖",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E8%A5%BF%E5%8C%97%E6%96%B9%E5%90%91%E7%9C%8B%E5%A4%AA%E5%92%8C%E6%AE%BF.JPG",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "preserving-harmony-carving": {
    "src": "images/palace/preserving-harmony-carving.webp",
    "width": 960,
    "height": 1280,
    "alt": "保和殿后御路上的大型云龙石雕",
    "caption": "保和殿后御路石，石雕位于两侧台阶之间。",
    "author": "McKay Savage from London, UK",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:China_-_Imperial_Palace_11_(124239540).jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
  },
  "supreme-harmony-roof": {
    "src": "images/palace/supreme-harmony-roof-confirmed.webp",
    "width": 960,
    "height": 640,
    "alt": "太和殿重檐角脊上的琉璃走兽及檐下彩画",
    "caption": "太和殿的两层屋檐。沿下层檐角向内看，仙人后的一列是走兽。",
    "author": "Balon Greyjoy",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:20200110_Hall_of_Supreme_Harmony_roof_art-1.jpg",
    "license": "CC0",
    "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
  }
}
