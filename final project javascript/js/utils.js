export const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

export function rectsOverlap(a, b){
  return (a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y);
}


export function circleRectCollide(cx, cy, r, rx, ry, rw, rh){
  const testX = clamp(cx, rx, rx + rw);
  const testY = clamp(cy, ry, ry + rh);
  const distX = cx - testX;
  const distY = cy - testY;
  return (distX*distX + distY*distY) <= (r*r);
}

export const now = () => performance.now();
