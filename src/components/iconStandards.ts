import type { LocationCategory } from '../types/atlas';

// CSS pixels at tactical zoom. Sprite rasters are drawn at double resolution.
// Every place is the same size, so size never hints at an importance the map does not mean. Only capitals stand out.
const place = 36;
export const siteSizes: Record<LocationCategory,number> = {
  city: place, battlefield: place, depot: place, camp: place, pass: place, crossing: place, fort: place,
  capital: 42,
};
export const siteZoom = { min:4, full:7, scale:.64 };
export function siteScale(zoom:number) {
  const {min,full,scale} = siteZoom;
  return scale + (1-scale)*Math.max(0,Math.min(1,(zoom-min)/(full-min)));
}
/** One flag size, marching or fighting. The label gives an army's strength. */
export const counters = { flag: {w:45,h:35}, emperor: 42, legend: 20 };
