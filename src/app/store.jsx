import { createContext, useContext, useEffect, useReducer } from 'react';
import { SEED_ROUTES, STOPS, stopIndex } from './data';

const KEY = 'joyn-app-v1';

const initial = {
  user: null, // { name, email, school, idFile, role: 'customer' | 'driver' }
  verify: { email: '', codeSent: false, emailOk: false }, // in-progress verification
  routes: SEED_ROUTES.map((r) => ({ ...r, seatsLeft: r.seats })),
  myRouteId: null, // the route this user posted as a driver
  bookings: [], // { id, routeId, from, to, fare, status, customerName, createdAt }
  threads: {}, // routeId -> [{ from: 'me' | 'them', text, at }]
};

function reducer(state, a) {
  switch (a.type) {
    case 'verify/email':
      return { ...state, verify: { email: a.email, codeSent: true, emailOk: false } };
    case 'verify/code':
      return { ...state, verify: { ...state.verify, emailOk: true } };
    case 'verify/done':
      return {
        ...state,
        user: { name: a.name, email: state.verify.email, school: a.school, idFile: a.idFile, role: a.role },
        verify: initial.verify,
      };
    case 'role/set':
      return { ...state, user: { ...state.user, role: a.role } };

    case 'booking/create': {
      const id = `b${Date.now()}`;
      return {
        ...state,
        bookings: [
          ...state.bookings,
          { id, routeId: a.routeId, from: a.from, to: a.to, fare: a.fare, status: 'confirmed', customerName: state.user.name, createdAt: Date.now() },
        ],
        routes: state.routes.map((r) => (r.id === a.routeId ? { ...r, seatsLeft: r.seatsLeft - 1 } : r)),
        lastBookingId: id,
      };
    }
    case 'booking/cancel': {
      const b = state.bookings.find((x) => x.id === a.id);
      if (!b || b.status === 'cancelled') return state;
      return {
        ...state,
        bookings: state.bookings.map((x) => (x.id === a.id ? { ...x, status: 'cancelled' } : x)),
        routes: state.routes.map((r) => (r.id === b.routeId ? { ...r, seatsLeft: r.seatsLeft + 1 } : r)),
      };
    }

    case 'route/post': {
      const id = `mine-${Date.now()}`;
      const route = {
        id,
        mine: true,
        driver: { name: state.user.name, school: state.user.school, car: a.car, rating: 5.0, trips: 0 },
        from: a.from, to: a.to, time: a.time, seats: a.seats, seatsLeft: a.seats, kmPerLiter: a.kmPerLiter,
        requests: demoRequests(a),
        status: 'posted', // posted -> driving -> done
      };
      const routes = state.routes.filter((r) => r.id !== state.myRouteId);
      return { ...state, routes: [...routes, route], myRouteId: id };
    }
    case 'request/decide':
      return {
        ...state,
        routes: state.routes.map((r) => {
          if (r.id !== state.myRouteId) return r;
          const requests = r.requests.map((q) => (q.id === a.id ? { ...q, status: a.accept ? 'accepted' : 'declined' } : q));
          const accepted = requests.filter((q) => q.status === 'accepted').length;
          return { ...r, requests, seatsLeft: r.seats - accepted };
        }),
      };
    case 'route/status':
      return { ...state, routes: state.routes.map((r) => (r.id === state.myRouteId ? { ...r, status: a.status } : r)) };
    case 'route/remove':
      return { ...state, routes: state.routes.filter((r) => r.id !== state.myRouteId), myRouteId: null };

    case 'chat/send': {
      const t = state.threads[a.routeId] || [];
      return { ...state, threads: { ...state.threads, [a.routeId]: [...t, { from: 'me', text: a.text, at: Date.now() }] } };
    }
    case 'chat/reply': {
      const t = state.threads[a.routeId] || [];
      return { ...state, threads: { ...state.threads, [a.routeId]: [...t, { from: 'them', text: a.text, by: a.by, at: Date.now() }] } };
    }

    case 'reset':
      return initial;
    default:
      return state;
  }
}

// Customers who would request this route; demo stand-ins for real requests.
function demoRequests({ from, to }) {
  const people = [
    { name: 'Carla M.', school: 'DLSU-D' },
    { name: 'Jun P.', school: 'LPU Cavite' },
  ];
  return people.map((p, i) => ({ id: `q${i}`, ...p, from: i === 0 ? from : nextStop(from, to), to, status: 'pending' }));
}
function nextStop(from, to) {
  const i = stopIndex(from) + 1;
  return i < stopIndex(to) ? STOPS[i].id : from;
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return initial;
    const saved = { ...initial, ...JSON.parse(raw) };
    // Older saves used "rider"; the role is now called "customer".
    if (saved.user?.role === 'rider') saved.user = { ...saved.user, role: 'customer' };
    return saved;
  } catch {
    return initial;
  }
}

const Ctx = createContext(null);

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load);
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state));
  }, [state]);
  return <Ctx.Provider value={{ state, dispatch }}>{children}</Ctx.Provider>;
}

export const useStore = () => useContext(Ctx);
