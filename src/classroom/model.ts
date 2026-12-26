import type { Slug } from './catalog';

// 太阳在当地真太阳正午的高度和理想昼长。以太阳中心通过几何地平线为日出、日落。
// https://gml.noaa.gov/grad/solcalc/solareqns.PDF
export function sunlight(latitude: number, declination: number) {
  const rad = Math.PI / 180;
  const cosHour = -Math.tan(latitude * rad) * Math.tan(declination * rad);
  const hours = (24 * Math.acos(Math.min(1, Math.max(-1, cosHour)))) / Math.PI;
  const altitude = 90 - Math.abs(latitude - declination);
  const shadow = altitude <= 0 ? null : Math.tan((latitude - declination) * rad);
  return { hours, altitude, shadow, latitude, declination };
}

export const isSun = (slug: Slug) => slug === 'tilt' || slug === 'polar' || slug === 'shadow';

export function sky(slug: Slug, value: number) {
  if (slug === 'tilt') return sunlight(40, value);
  if (slug === 'polar') return sunlight(value, -23.5);
  return sunlight(22.5, value);
}

export function daylight(hours: number) {
  const minutes = Math.round(hours * 60);
  return Math.floor(minutes / 60) + ' 小时 ' + (minutes % 60) + ' 分';
}

export function format(n: number) {
  return String(Math.round(n * 100) / 100);
}

// 剖面高程相对于同一个零点。不同实验独立初始化，滑块是对情景的重算。
// 退潮只排到出口高程。降雨和蓄水采用等截面积容器，示意图不参与体积计算。
export function island(slug: Slug, value: number, pass: number, predicting = false) {
  let sea = 0;
  let gate = 6;
  let pool = 2;
  let stilts = 0;
  switch (slug) {
    case 'tide':
      sea = predicting ? 0 : 5;
      gate = 6 - value;
      if (sea > gate) pool = sea;
      break;
    case 'ebb':
      gate = pass;
      sea = value;
      pool = Math.max(sea, gate);
      break;
    case 'rain':
      pool = 2 + value / 100;
      break;
    case 'lake':
      gate = value;
      pool = predicting ? 2 : Math.min(5, gate);
      break;
    case 'pier':
      sea = predicting ? 0 : 5;
      stilts = value;
      break;
    case 'town':
      sea = predicting ? 0 : 5;
      gate = pass;
      pool = Math.max(2, sea);
      break;
  }
  return { sea, gate, pool, stilts };
}
export type Terrain = ReturnType<typeof island>;
