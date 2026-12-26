// 课堂情景参数，均为理想模型。图、读数与任务判定共用单位和临界值。
export const seaTemp = 24;
export const fogDew = 18;
export const fogTemp = (cooling: number) => 24 - cooling;

// 气块起温 20 °C，未饱和前气温和露点每千米分别下降约 10 °C、2 °C。
export function cloudBase(dew: number) {
  return ((20 - dew) * 1000) / (10 - 2);
}
export const condensation = cloudBase(12);
export const peak = 3000;
export function mountainAir(km: number) {
  const rising = km <= 30;
  const altitude = (rising ? km : 60 - km) * 100;
  const cool = (height: number) =>
    (Math.min(condensation, height) * 10 + Math.max(0, height - condensation) * 6) / 1000;
  const temperature = rising ? 20 - cool(altitude) : 20 - cool(peak) + (peak - altitude) / 100;
  return { rising, altitude, temperature };
}
export function frontAt(offset: number) {
  // 设过渡带总宽度 40 km，带内线性插值。正值表示锋面在站点以东。
  const fraction = Math.max(0, Math.min(1, (offset + 20) / 40));
  return { temperature: 24 - fraction * 10, stage: offset < -20 ? '锋前' : offset > 20 ? '锋后' : '过渡带' };
}
export const current = 2;
export const driftDistance = (hours: number) => hours * current;
export function crossing(west: number) {
  const hours = 8 / 4;
  return { hours, east: (current - west) * hours };
}
export const transport = (value: number) => (value > 0 ? '离岸' : value < 0 ? '向岸' : '无净输送');
export const ambient = 28;
export function sample(fresh: number) {
  const salinity = (35 * 1000) / (1000 + fresh);
  return { salinity, motion: salinity > ambient ? '下沉' : salinity < ambient ? '上浮' : '悬浮' };
}
