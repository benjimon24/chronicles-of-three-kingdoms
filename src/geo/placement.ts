export type Box = { x: number; y: number; w: number; h: number };
export type Point = Pick<Box, 'x' | 'y'>;

export function overlaps(a: Box, b: Box, gap = 4) {
  return Math.abs(a.x - b.x) < (a.w + b.w) / 2 + gap &&
    Math.abs(a.y - b.y) < (a.h + b.h) / 2 + gap;
}

export function fits(box: Box, occupied: Box[], width: number, height: number) {
  return box.x >= box.w / 2 + 4 && box.x <= width - box.w / 2 - 4 &&
    box.y >= box.h / 2 + 4 && box.y <= height - box.h / 2 - 4 &&
    !occupied.some(other => overlaps(box, other));
}

export function placeLabel(anchor: Box, size: Pick<Box, 'w' | 'h'>, occupied: Box[],
  width: number, height: number, preferred: Point, lockSide = false) {
  const dx = (anchor.w + size.w) / 2 + 6;
  const dy = (anchor.h + size.h) / 2 + 6;
  const offsets = [[0, -dy], [0, dy], [dx, 0], [-dx, 0],
    [dx * .65, -dy], [-dx * .65, -dy], [dx * .65, dy], [-dx * .65, dy]];
  const distance = ([x,y]: number[]) => Math.hypot(x - preferred.x, y - preferred.y);
  for (const [x,y] of offsets.sort((a,b) => distance(a) - distance(b))) {
    const candidate = { ...size, x: anchor.x + x, y: anchor.y + y };
    if (fits(candidate, occupied, width, height)) return candidate;
    if (lockSide) break;
  }
}
