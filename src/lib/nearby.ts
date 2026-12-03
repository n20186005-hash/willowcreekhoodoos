import places from './nearby-places.json';
import { SITE_ORIGIN } from './seo';

export { places };

export function placeMap(name: string, address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, ${address}, Alberta, Canada`)}`;
}

export function nearbyAlternates(locale: string, slug = '') {
  const path = slug ? `/nearby/${slug}` : '/nearby';
  return {
    canonical: `${SITE_ORIGIN}/${locale}${path}`,
    languages: {
      en: `${SITE_ORIGIN}/en${path}`,
      zh: `${SITE_ORIGIN}/zh${path}`,
      'x-default': `${SITE_ORIGIN}/en${path}`,
    },
  };
}

export const nearbyCopy = {
  en: {
    title: 'Places to visit near Willow Creek Hoodoos',
    intro: 'Explore canyon viewpoints, mining history, dinosaur museums and small towns around the Drumheller Valley.',
    browse: 'Explore nearby attractions',
    home: 'Willow Creek Hoodoos',
    map: 'Open the location in Google Maps',
    reviews: 'Visitor ratings and reviews',
    reviewLink: 'View ratings and reviews on Google Maps',
    gettingThere: 'Getting there',
    address: 'Address or entrance',
    about: 'About this place',
    operator: 'Operator or visitor contact',
    details: 'Basic information',
    planning: 'Hours, admission and visit tips',
    listing: 'Visitor information and contact',
    questions: 'Frequently asked questions',
    next: 'Continue exploring',
  },
  zh: {
    title: '柳溪石柱群周边景点',
    intro: '从德兰赫勒河谷出发，串游峡谷观景台、煤矿遗址、恐龙博物馆和草原村镇。',
    browse: '查看周边景点',
    home: '柳溪石柱群',
    map: '在 Google 地图打开景点位置',
    reviews: '游客评分与评价',
    reviewLink: '在 Google 地图查看评分与评价',
    gettingThere: '交通方式',
    address: '地址或入口',
    about: '关于景点',
    operator: '管理主体或游览咨询',
    details: '基础信息',
    planning: '开放时间、门票与游览建议',
    listing: '开放信息与联系方式',
    questions: '常见问题',
    next: '继续探索周边',
  },
} as const;
