interface EditorialFoodPhoto {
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

type EditorialPhoto = EditorialFoodPhoto | undefined

export const arrivalPhoto: EditorialPhoto = {
  "src": "images/editorial/smoke-lantern.webp",
  "width": 960,
  "height": 640,
  "alt": "景山西街红墙边挂着一盏覆雪的红灯笼",
  "caption": "景山西街的红灯笼与冬雪。",
  "author": "N509FZ",
  "sourceUrl": "https://commons.wikimedia.org/wiki/File:Red_lantern_with_snow_at_50_Jingshan_West_St_(20220213125810).jpg",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
}

export const hotpotPhoto: EditorialPhoto = {
  "src": "images/editorial/hotpot-mutton.webp",
  "width": 640,
  "height": 640,
  "alt": "炭火铜锅与盘中的鲜羊肉片",
  "caption": "铜锅涮羊肉菜式参考，摄于裕德孚。",
  "author": "Nan Jiang",
  "sourceUrl": "https://commons.wikimedia.org/wiki/File:Old_beijing_Hotpot!!!_%E8%A3%95%E5%BE%B7%E5%AD%9A%E8%80%81%E5%8C%97%E4%BA%AC%E6%B6%AE%E7%BE%8A%E8%82%89_%E9%B2%9C%E7%BE%8A%E8%82%89%E5%A4%A7%E8%B5%9E%EF%BC%81%EF%BC%81_(16154316166).jpg",
  "license": "CC BY-SA 2.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
}

export const huaiyangPhoto: EditorialPhoto = {
  "src": "images/editorial/huaiyang-lions-head.webp",
  "width": 960,
  "height": 618,
  "alt": "陶锅中的扬州狮子头，表面撒有葱花",
  "caption": "淮扬狮子头菜式参考，摄于扬州狮子楼。",
  "author": "三猎",
  "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E7%8B%AE%E5%AD%90%E6%A5%BC%E7%8B%AE%E5%AD%90%E5%A4%B4.jpg",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
}

export const duckPhoto: EditorialPhoto = {
  "src": "images/editorial/duck-slices.webp",
  "width": 960,
  "height": 720,
  "alt": "白瓷盘里切片装盘的北京烤鸭",
  "caption": "北京烤鸭菜式参考。",
  "author": "Zheng Zhou",
  "sourceUrl": "https://commons.wikimedia.org/wiki/File:Roasted_Beijing_Duck_sliced.jpg",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
}
