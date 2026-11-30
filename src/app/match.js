import { stopIndex } from './data';

const toMin = (t) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

export function formatTime(t) {
  const [h, m] = t.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${suffix}`;
}

// Zero detours: a route matches only if the customer's pickup and drop-off are
// both stops the driver already passes, in driving order.
export function routeCovers(route, fromId, toId) {
  const a = stopIndex(route.from);
  const b = stopIndex(route.to);
  const f = stopIndex(fromId);
  const t = stopIndex(toId);
  return f < t && f >= a && t <= b;
}

// Matched by route + time: departures within the window around the customer's time.
export function findMatches(routes, { from, to, time }, windowMin = 75) {
  const want = toMin(time);
  return routes
    .filter((r) => r.seatsLeft > 0)
    .filter((r) => routeCovers(r, from, to))
    .filter((r) => Math.abs(toMin(r.time) - want) <= windowMin)
    .sort((x, y) => Math.abs(toMin(x.time) - want) - Math.abs(toMin(y.time) - want));
}
