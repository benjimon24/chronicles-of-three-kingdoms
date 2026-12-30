// The shapes scripts/paint_cover.py needs, printed as JSON: npx tsx scripts/cover_geo.ts > cover.json
import fs from 'node:fs';
import {YELLOW_RIVER_HAN_COURSE_GEOJSON,splitModernYellowRiver} from '../src/data/geo/chinaBaseGeo';
import {POLY_NANZHONG_FRONTIER,POLY_SHU_TRIPARTITE,POLY_WEI_TRIPARTITE,POLY_WU_TRIPARTITE} from '../src/data/historicalTerritories';
import {buildCurvedArc} from '../src/geo/geometry';
import {refineBorders} from '../src/geo/refineBorders';

const zones={wei:POLY_WEI_TRIPARTITE,shu:POLY_SHU_TRIPARTITE,nanzhong:POLY_NANZHONG_FRONTIER,wu:POLY_WU_TRIPARTITE};
const borders=refineBorders(Object.values(zones));
const raw=JSON.parse(fs.readFileSync(new URL('../public/geo/east_asia_rivers.geojson',import.meta.url),'utf8'));
const main=['Huang','Chang Jiang','Yangtze','Jinsha','Han'];
raw.features=raw.features.filter((f:{properties:{name?:string}})=>main.includes(f.properties.name??''));
const {historicalRivers}=splitModernYellowRiver(raw);
console.log(JSON.stringify({
  realms:Object.fromEntries(Object.entries(zones).map(([k,z])=>[k,borders.get(z.id)])),
  river:buildCurvedArc(YELLOW_RIVER_HAN_COURSE_GEOJSON.features[0].geometry.coordinates,0,12),
  rivers:historicalRivers.features.map(f=>f.geometry),
}));
