import { siteScale, siteSizes } from './iconStandards';
import type { Map as AtlasMap, Marker } from 'maplibre-gl';
import { fits, overlaps, placeLabel, type Box } from '../geo/placement';

// Zoom-end rebuilds marker elements. Keep the last direction by feature ID.
const directions = new WeakMap<HTMLElement, Map<string, {x:number; y:number}>>();

const hiddenSince = new WeakMap<HTMLElement, Map<string, number>>();

function move(el: HTMLElement, dx: number, dy: number) {
  el.style.translate = Math.round(dx) + 'px ' + Math.round(dy) + 'px';
}

function show(el: HTMLElement, visible: boolean) {
  el.style.visibility = visible ? '' : 'hidden';
}

// Read dimensions before writing styles. MapLibre owns transform; translate is
// independent, so camera movement never overwrites the collision correction.
export function arrangeMap(map: AtlasMap, armies: Marker[], labels: Marker[]) {
  const root = map.getContainer();
  const width = root.clientWidth, height = root.clientHeight;
  const bounds = root.getBoundingClientRect();
  const zoom = map.getZoom();
  const occupied: Box[] = [];
  const filming = !!root.parentElement?.dataset.cinema;
  const zooming = map.isMoving?.() || map.isZooming?.();
  let previous = directions.get(root);
  if (!previous) directions.set(root, previous = new Map());
  const hidden = hiddenSince.get(root) ?? new Map<string, number>();
  hiddenSince.set(root, hidden);
  function position(id: string, anchor: Box, size: Pick<Box,'w'|'h'>, preferred: {x:number; y:number}, stack = false) {
    const last = previous?.get(id);
    const locked = !stack && !!last && (zooming || filming);
    let pos = placeLabel(anchor, size, occupied, width, height, last ?? preferred, !!locked);
    // Only change sides after the name has been absent for a perceptible interval.
    const key = 'hidden:'+id;
    if (!pos && filming && last) {
      const now = performance.now();
      const since = hidden.get(key);
      if (since === undefined) hidden.set(key, now);
      else if (!zooming && now - since > 240)
        pos = placeLabel(anchor, size, occupied, width, height, preferred);
    }
    if (pos) hidden.delete(key);
    if (pos) previous?.set(id, {x:pos.x-anchor.x, y:pos.y-anchor.y});
    return pos;
  }
  // Story panels stay on the page while they fade out. They no longer block the map.
  root.parentElement?.querySelectorAll<HTMLElement>('[data-map-obstacle]:not([data-leaving] *, [data-age="3"] *), .maplibregl-ctrl-scale').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.width && r.height) occupied.push({x:r.left - bounds.left + r.width/2,
      y:r.top - bounds.top + r.height/2, w:r.width, h:r.height});
  });
  const compact = filming ? "large" : zoom < 5.2 ? 'small' : zoom < 6.5 ? 'medium' : 'large';
  if (root.dataset.bannerSize !== compact) root.dataset.bannerSize = compact;
  const read = (marker: Marker) => {
    const el = marker.getElement();
    const { x: px, y: py } = map.project(marker.getLngLat());
    const shift = marker.getOffset?.();
    const x = px + (shift?.x ?? 0), y = py + (shift?.y ?? 0);
    const label = el.querySelector<HTMLElement>('[data-map-label]');
    const origin = {x: Math.round(x), y: Math.round(y), w: el.offsetWidth, h: el.offsetHeight};
    return { el, label, origin, priority: el.dataset.clashId ? 10 : el.dataset.featured !== undefined ? 7 : el.dataset.background !== undefined ? 1 : Number(el.dataset.priority ?? 0) };
  };
  const units = armies.map(read).sort((a,b) => b.priority - a.priority);
  const sites = labels.map(read).sort((a,b) => b.priority - a.priority);
  const inView = (p: Box) => p.x >= 0 && p.x <= width && p.y >= 0 && p.y <= height;
  const pending: {item: ReturnType<typeof read>; anchor: Box}[] = [];
  // Reserve site symbols even when the corresponding name is culled.
  const siteBounds = (el: HTMLElement, origin: Box) => {
    const scale = filming ? 1 : siteScale(zoom);
    const side = Math.ceil(Number(el.dataset.symbolSize ?? siteSizes.city) * scale);
    return {...origin, w:side, h:side};
  };
  for (const item of units) {
    const { el, origin, label } = item;
    const padded = { ...origin, w: origin.w + 4, h: origin.h + (el.querySelector('[data-clash-unit]') ? 16 : 4) };
    // Keep every army on its projected route. Only names participate in placement.
    const visible = inView(origin);
    show(el, visible);
    if (!visible) {
      if (label) show(label, false);
      continue;
    }
    pending.push({item, anchor:padded});
  }

  // Group before measuring so placement accounts for the entire roster.
  const stacks: {front: typeof units[number]; members: HTMLElement[]}[] = [];
  for (const {item} of pending) {
    const {el, origin} = item;
    if (!el.dataset.armyId) continue;
    const stack = stacks.find(({front}) =>
      front.el.dataset.side === el.dataset.side &&
      overlaps(front.origin, origin, el.dataset.stacked ? -5 : -10));
    if (stack) {
      el.dataset.stacked = 'yes';
      if (item.label) show(item.label, false);
      stack.members.push(el);
    } else {
      delete el.dataset.stacked;
      stacks.push({front:item,members:[el]});
    }
    const soldier = el.querySelector<HTMLButtonElement>('[data-soldier]');
    if (soldier) soldier.disabled = !!stack;
    if (stack && el.dataset.stackCount) {
      delete el.dataset.stackCount;
      delete el.dataset.stackNames;
    }
  }
  for (const {front, members} of stacks) {
    const names = members.map(el=>el.dataset.commander!);
    const data = front.el.dataset;
    const quiet = (el: HTMLElement) => el.dataset.quiet !== undefined;
    if (members.every(quiet)) data.silent = '';
    else delete data.silent;
    if (names.length < 2) {
      if (data.stackCount) {
        delete data.stackCount;
        delete data.stackNames;
      }
      continue;
    }
    const unique = [...new Set(names)];
    const roster = unique.join(' · ');
    const memberIds = members.map(el=>el.dataset.armyId+(quiet(el)?'-':'')).join('|');
    if (data.stackNames !== roster || data.memberIds !== memberIds) {
      data.memberIds = memberIds;
      data.stackCount = String(names.length);
      data.stackNames = roster;
      const text = front.label?.querySelector<HTMLElement>('[data-stack-label]');
      // Bands with the same name share one line.
      if (text) text.replaceChildren(...members.filter((_,i)=>names.indexOf(names[i])===i).map(member=>{
        const button = text.ownerDocument.createElement('button');
        button.type = 'button';
        button.dataset.member = member.dataset.armyId!;
        if (quiet(member)) button.dataset.quiet = '';
        button.textContent = member.dataset.commander!;
        return button;
      }));
    }
  }
  const counters = pending.filter(({item}) => !item.el.dataset.stacked);
  for (const {anchor} of counters) occupied.push(anchor);
  // Give shared labels first choice of space, before place names and solo labels.
  const placeCounter = ({item, anchor}: typeof pending[number]) => {
    const {el, label, priority} = item;
    if (!label) return;
    const size = {w:label.offsetWidth, h:label.offsetHeight};
    const preferred = {x:Number(el.dataset.dx ?? 0), y:Number(el.dataset.dy ?? 24)};
    // An unnamed army takes no space. Its name waits below the flag for a pointer or the keyboard.
    if (el.dataset.silent !== undefined) {
      show(label, true);
      move(label, 0, (anchor.h + size.h) / 2 + 2);
      return;
    }
    const id = el.dataset.armyId ?? el.dataset.clashId ?? el.id;
    const stack = !!el.dataset.stackCount;
    // A film scene shows few armies and names only those in the story, even from far away.
    const eligible = stack || filming || zoom >= 5.2 || (zoom >= 4.8 && priority >= 3) || priority >= 5;
    // Towns under or around the flag can leave no room right beside it, so try again a little farther out.
    const farther = () => [20, 44, 72].reduce<ReturnType<typeof placeLabel>>((found, extra) =>
      found || placeLabel({...anchor, h:anchor.h+extra}, size, occupied, width, height, preferred), undefined);
    const pos = eligible && (position(stack ? 'stack:'+id : id, anchor, size, preferred, stack)
      || filming && farther());
    show(label, !!pos);
    if (pos) {
      move(label, pos.x-anchor.x, pos.y-anchor.y);
      occupied.push(pos);
    }
  };
  // Troops may cover a site, but text must clear both the troops and the site.
  for (const {el, origin} of sites) {
    if (el.dataset.site && inView(origin)) occupied.push(siteBounds(el,origin));
  }
  for (const counter of counters) if (counter.item.el.dataset.stackCount) placeCounter(counter);
  for (const counter of counters) if (!counter.item.el.dataset.stackCount) placeCounter(counter);
  for (const {el, origin, priority} of sites) {
    // A battle on top of a place would otherwise hide its name, so try again just outside the marker.
    const near = el.dataset.site ? siteBounds(el,origin) : origin;
    if (el.dataset.quiet !== undefined) {
      show(el, inView(origin));
      move(el, 0, -(near.h + origin.h) / 2 - 2);
      continue;
    }
    const pos = inView(origin) && (el.dataset.site
      ? (zoom >= 5 || priority >= 2) && (position("site:"+el.dataset.site, near, origin, {x:0, y:-24})
        || (filming || priority >= 3) && placeLabel({...near, w:near.w+76, h:near.h+52}, origin, occupied, width, height, {x:0, y:-24}))
      : fits(origin, occupied, width, height) && origin);
    show(el, !!pos);
    if (!pos) continue;
    move(el, pos.x-origin.x, pos.y-origin.y);
    occupied.push(pos);
  }
}
