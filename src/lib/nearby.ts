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
    reviews: 'Visitor ratings and reviews',
    reviewLink: 'View ratings and reviews on Google Maps',
    gettingThere: 'Getting there',
    address: 'Address or entrance',
    operator: 'Operator or visitor contact',
    details: 'Basic information',
    overview: 'Explore the attraction',
    advice: 'Planning your visit',
    highlights: 'What makes this place distinctive',
    kind: 'Attraction type',
    duration: 'Suggested time on site',
    minutes: 'minutes',
    hours: 'Opening hours',
    fees: 'Admission and fees',
    history: 'History, landscape and details to look for',
    route: 'Suggested visit route',
    notes: 'Visitor notes',
    photo: 'Photo spot',
    lodging: 'Where to stay',
    directions: 'Address and map',
    more: 'More nearby attraction guides',
    listing: 'Visitor information and contact',
    questions: 'Frequently asked questions',
    next: 'Continue exploring',
  },
  zh: {
    title: '柳溪石柱群周边景点',
    intro: '从德兰赫勒河谷出发，串游峡谷观景台、煤矿遗址、恐龙博物馆和草原村镇。',
    browse: '查看周边景点',
    home: '柳溪石柱群',
    reviews: '游客评分与评价',
    reviewLink: '在 Google 地图查看评分与评价',
    gettingThere: '交通方式',
    address: '地址或入口',
    operator: '管理主体或游览咨询',
    details: '基础信息',
    overview: '探索景点',
    advice: '游览建议',
    highlights: '景区特色',
    kind: '景点类型',
    duration: '建议停留',
    minutes: '分钟',
    hours: '开放时间',
    fees: '门票与费用',
    history: '发现魅力：历史、地貌与参观细节',
    route: '建议游览路线',
    notes: '游览须知',
    photo: '拍摄机位',
    lodging: '住宿建议',
    directions: '交通指南与地图',
    more: '更多周边专页',
    listing: '开放信息与联系方式',
    questions: '常见问题',
    next: '继续探索周边',
  },
} as const;


export const lodgingByArea = {
  east: {
    en: 'Base yourself in Drumheller for an eastern valley day. A town stay makes it easy to stop for supplies before following Highway 10 toward Rosedale, the Hoodoos and East Coulee.',
    zh: '游览河谷东段可住在德兰赫勒镇内，补给后沿 10 号公路串游罗斯代尔、柳溪石柱群和东库利。',
  },
  west: {
    en: 'Stay in Drumheller to combine the western badlands with downtown services. Plan the canyon and outdoor venues during daylight and keep evening travel short.',
    zh: '安排西段荒地景观时，可住在德兰赫勒，方便往返市区补给。把峡谷和户外场地排在白天，减少晚间车程。',
  },
  north: {
    en: 'Use Drumheller as a base for North Dinosaur Trail and the northern countryside. Group the rural stops on one day and return to town for meals and supplies.',
    zh: '北恐龙公路与北部乡村景点适合以德兰赫勒为住宿基地。把乡村停靠点集中在一天，返镇用餐和补给。',
  },
  town: {
    en: 'Choose central Drumheller if you plan to combine this stop with the riverfront and downtown attractions. It also makes it easier to return after an evening event.',
    zh: '如果要串联河滨和市中心景点，可住德兰赫勒镇中心。晚间活动结束后也方便返回住处。',
  },
  rosebud: {
    en: 'Look for a stay in Rosebud if you want to walk back after a performance. Base yourself in Drumheller if the next day starts at the Hoodoos or the Royal Tyrrell Museum.',
    zh: '看完晚场想步行回住处，可以优先找罗斯巴德村内住宿。次日一早要去石柱群或皇家泰瑞尔博物馆，则可住德兰赫勒。',
  },
} as const;
