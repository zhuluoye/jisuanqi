
import { Inventory } from './types';

export const DEFAULT_INVENTORY: Inventory = {
  cars: [
    // 5 Days Series
    { 
      id: 'c5_suv', 
      name: '5天哈亚雪SUV', 
      prices: { offPeak: 1500, peak: 2000, holiday: 2800 } 
    },
    { 
      id: 'c5_heng_suv', 
      name: '5天哈亚雪横SUV', 
      prices: { offPeak: 1700, peak: 2200, holiday: 3000 } 
    },
    { 
      id: 'c5_gl8', 
      name: '5天哈亚雪GL8', 
      prices: { offPeak: 2000, peak: 2500, holiday: 3500 } 
    },
    { 
      id: 'c5_heng_gl8', 
      name: '5天哈亚雪横GL8', 
      prices: { offPeak: 2200, peak: 2800, holiday: 3800 } 
    },
    { 
      id: 'c5_9seat', 
      name: '5天哈亚雪9座', 
      prices: { offPeak: 2200, peak: 3000, holiday: 4000 } 
    },
    { 
      id: 'c5_heng_9seat', 
      name: '5天哈亚雪横9座', 
      prices: { offPeak: 2500, peak: 3300, holiday: 4300 } 
    },
    { 
      id: 'c5_15seat', 
      name: '5天哈亚雪15座', 
      prices: { offPeak: 2500, peak: 3500, holiday: 5000 } 
    },
    { 
      id: 'c5_heng_15seat', 
      name: '5天哈亚雪横15座', 
      prices: { offPeak: 2800, peak: 3800, holiday: 5300 } 
    },

    // 6 Days Series
    { 
      id: 'c6_suv', 
      name: '6天长线SUV', 
      prices: { offPeak: 2800, peak: 3200, holiday: 4000 } 
    },
    { 
      id: 'c6_gl8', 
      name: '6天长线GL8', 
      prices: { offPeak: 3300, peak: 3600, holiday: 5000 } 
    },
    { 
      id: 'c6_9seat', 
      name: '6天长线9座商务', 
      prices: { offPeak: 4000, peak: 4800, holiday: 6000 } 
    },
    { 
      id: 'c6_15seat', 
      name: '6天长线15座商务', 
      prices: { offPeak: 4500, peak: 6000, holiday: 7500 } 
    },

    // 7 Days Series
    { 
      id: 'c7_suv', 
      name: '7天长线SUV', 
      prices: { offPeak: 3000, peak: 3600, holiday: 4500 } 
    },
    { 
      id: 'c7_gl8', 
      name: '7天长线GL8', 
      prices: { offPeak: 3800, peak: 4000, holiday: 5500 } 
    },
    { 
      id: 'c7_9seat', 
      name: '7天长线9座商务', 
      prices: { offPeak: 4500, peak: 5500, holiday: 7000 } 
    },
    { 
      id: 'c7_15seat', 
      name: '7天长线15座商务', 
      prices: { offPeak: 5000, peak: 6500, holiday: 9000 } 
    },
  ],
  hotels: [
    { id: 'h1', name: '哈尔滨', baseRate: 0 },
    { id: 'h2', name: '亚布力', baseRate: 0 },
    { id: 'h3', name: '雪乡', baseRate: 0 },
    { id: 'h4', name: '延吉', baseRate: 0 },
    { id: 'h5', name: '长白山', baseRate: 0 },
    { id: 'h6', name: '横道河子', baseRate: 0 },
    { id: 'h7', name: '长春', baseRate: 0 },
    { id: 'h8', name: '吉林', baseRate: 0 },
    { id: 'h9', name: '牡丹江', baseRate: 0 },
    { id: 'h10', name: '韩屯', baseRate: 0 }
  ],
  tickets: [
    { id: 't1', name: '冰雪大世界', priceAdult: 328, priceChild: 240 },
    { id: 't2', name: '马拉爬犁', priceAdult: 15, priceChild: 15 },
    { id: 't3', name: '亚布力初级滑雪', priceAdult: 70, priceChild: 70 },
    { id: 't4', name: '亚布力中级滑雪', priceAdult: 120, priceChild: 120 },
    { id: 't5', name: '大秃顶子山+冰雪画廊', priceAdult: 200, priceChild: 200 },
    { id: 't6', name: '雪乡+导站车', priceAdult: 155, priceChild: 85 },
    { id: 't7', name: '横道河子虎林园', priceAdult: 60, priceChild: 40 },
    { id: 't8', name: '镜泊湖+观光车', priceAdult: 70, priceChild: 50 },
    { id: 't9', name: '镜泊湖冬捕', priceAdult: 40, priceChild: 40 },
    { id: 't10', name: '延吉民俗园', priceAdult: 30, priceChild: 15 },
    { id: 't11', name: '北景区+天池', priceAdult: 305, priceChild: 252.5 },
    { id: 't12', name: '魔界漂流', priceAdult: 50, priceChild: 50 },
    { id: 't13', name: '雪绒花驯鹿园', priceAdult: 30, priceChild: 30 },
    { id: 't14', name: '仙峰雪岭', priceAdult: 88, priceChild: 88 },
    { id: 't15', name: '东北虎林园+车', priceAdult: 120, priceChild: 85 },
    { id: 't16', name: '伏尔加庄园', priceAdult: 140, priceChild: 90 },
    { id: 't17', name: '企鹅馆', priceAdult: 55, priceChild: 50 },
    { id: 't18', name: '熊猫馆', priceAdult: 48, priceChild: 40 },
    { id: 't19', name: '世界第一滑道', priceAdult: 120, priceChild: 120 },
    { id: 't20', name: '森林小火车', priceAdult: 30, priceChild: 30 },
    { id: 't21', name: '亚布力驯鹿部落', priceAdult: 20, priceChild: 20 },
    { id: 't22', name: '雾凇岛', priceAdult: 50, priceChild: 50 },
    { id: 't23', name: '红松王滑雪场2小时平日', priceAdult: 80, priceChild: 80 },
    { id: 't24', name: '红松王滑雪场2小时假日', priceAdult: 150, priceChild: 150 },
  ],
};
