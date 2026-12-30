import type { LocationCategory } from '../types/atlas';

// CSS pixels at tactical zoom. Sprite rasters are drawn at double resolution.
// City walls distinguish a fortified site from a gate (pass) and a field camp.
export const siteSizes: Record<LocationCategory,number> = {
  city: 30, capital: 40, battlefield: 36, depot: 40, camp: 44,
  pass: 48, crossing: 48, fort: 52,
};
export const siteZoom = { min:4, full:7, scale:.64 };
export function siteScale(zoom:number) {
  const {min,full,scale} = siteZoom;
  return scale + (1-scale)*Math.max(0,Math.min(1,(zoom-min)/(full-min)));
}
export const counters = {
  army: [{w:36,h:22},{w:42,h:25},{w:48,h:28}],
  supply: {w:34,h:24}, fleet:{w:40,h:24}, flagship:{w:46,h:26},
  engaged: {w:34,h:23}, legend: 20,
};

