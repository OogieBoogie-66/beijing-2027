export interface EditorialStayPhoto {
  src: string
  mobileSrc?: string
  mobileWidth?: number
  width: number
  height: number
  alt: string
  caption: string
  author: string
  sourceUrl: string
  license: string
  licenseUrl: string
}

export const universalPhoto: EditorialStayPhoto = {
  src: "images/editorial/universal-hogwarts-night.webp",
  mobileSrc: "images/editorial/universal-hogwarts-night-mobile.webp",
  mobileWidth: 640,
  width: 1280,
  height: 960,
  alt: "北京环球影城的霍格沃茨城堡在夜色中亮起，塔楼上方铺开数道光束",
  caption: "北京环球影城 · 夜幕下的霍格沃茨城堡",
  author: "SSYoung",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:The_Nighttime_Magic_at_the_Hogwarts_Castle,_Universal_Beijing_Resort,_Oct_2021.jpg",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
}

export const hyattPhoto: EditorialStayPhoto = {
  src: "images/editorial/hyatt-beijing-facade.webp",
  mobileSrc: "images/editorial/hyatt-beijing-facade-mobile.webp",
  mobileWidth: 640,
  width: 1280,
  height: 854,
  alt: "暮色中北京东方君悦大酒店的弧形玻璃立面和入口前亮着灯的喷泉",
  caption: "北京东方君悦大酒店 · 暮色中的入口立面",
  author: ".curt. / Curt Smith",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Grand_Hyatt_Beijing_1.jpg",
  license: "CC BY 2.0",
  licenseUrl: "https://creativecommons.org/licenses/by/2.0"
}

export const nuoPhoto: EditorialStayPhoto | undefined = undefined
