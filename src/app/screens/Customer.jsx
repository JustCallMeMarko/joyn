import { useState } from 'react';
import { useStore } from '../store';
import { navigate } from '../../router';
import { STOPS, stopById } from '../data';
import { fareFor, peso, FARE_CAP } from '../fare';
import { findMatches, formatTime } from '../match';
import { TopBar, RouteStrip, StopSelect, Avatar, Redirect } from '../ui';
import { ShieldI, PinI, CheckI, ChatI, StarI, SwapI, UsersI, CarI } from '../icons';

// Pickup time estimate: departure + distance from the driver's start at ~35 km/h.
export function etaAt(route, stopId) {
  const [h, m] = route.time.split(':').map(Number);
  const mins = h * 60 + m + Math.round(((stopById(stopId).km - stopById(route.from).km) / 35) * 60);
  return `${String(Math.floor(mins / 60) % 24).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;
}

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
}

export function CustomerHome() {
  const { state } = useStore();
  const active = state.bookings.filter((b) => b.status === 'confirmed');
  const driversOut = state.routes.filter((r) => !r.mine && r.seatsLeft > 0).length;
  const first = state.user.name.split(' ')[0];

  return (
    <div className="screen with-tabs">
      <div className="pad stack">
        <p className="muted">{greeting()}, {first}</p>
        <h1 className="h1">Your route</h1>

        {active.length === 0 ? (
          <div className="ride-card dark">
            <p className="ride-card-title">No seat booked yet</p>
            <p className="ride-card-sub">Search your trip and Joyn finds drivers already heading your way.</p>
          </div>
        ) : (
          active.map((b) => {
            const r = state.routes.find((x) => x.id === b.routeId);
            return (
              <a key={b.id} href={`#/app/booked/${b.id}`} className="ride-card dark">
                <p className="ride-card-title">{stopById(b.from).name} → {stopById(b.to).name}</p>
                <p className="ride-card-sub">Pickup {formatTime(etaAt(r, b.from))} · {r.driver.name} · {peso(b.fare)}</p>
                <RouteStrip route={r} from={b.from} to={b.to} compact />
              </a>
            );
          })
        )}

        <p className="row-note"><UsersI /> {driversOut} drivers with free seats on Aguinaldo Highway</p>
        <button type="button" className="btn btn-dark" onClick={() => navigate('/app/search')}>Find a seat</button>

        {state.bookings.some((b) => b.status === 'cancelled') && (
          <p className="hint">Cancelled bookings free the seat for the next customer.</p>
        )}
      </div>
    </div>
  );
}

export function Search() {
  const [from, setFrom] = useState('imus-bayan');
  const [to, setTo] = useState('sm-dasma');
  const [time, setTime] = useState('07:00');
  const swap = () => { setFrom(to); setTo(from); };
  const valid = STOPS.findIndex((s) => s.id === from) < STOPS.findIndex((s) => s.id === to);

  const submit = (e) => {
    e.preventDefault();
    if (valid) navigate(`/app/results?from=${from}&to=${to}&time=${time}`);
  };

  return (
    <div className="screen with-tabs">
      <TopBar title="Where to?" />
      <form className="pad stack" onSubmit={submit}>
        <div className="search-pair">
          <StopSelect id="from" label="Pickup stop" value={from} onChange={setFrom} />
          <button type="button" className="icon-btn swap" onClick={swap} aria-label="Swap pickup and drop-off"><SwapI /></button>
          <StopSelect id="to" label="Drop-off stop" value={to} onChange={setTo} />
        </div>
        <div className="fieldset">
          <label htmlFor="time">Leave around</label>
          <input id="time" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
        </div>
        {!valid && (
          <p className="err" role="alert">
            Joyn matches southbound rides along Aguinaldo Highway for now. Pick a drop-off that comes after your pickup.
          </p>
        )}
        <p className="hint">Stops are fixed highway points, so drivers never leave their route.</p>
        <button type="submit" className="btn btn-dark btn-bottom" disabled={!valid}>Find rides</button>
      </form>
    </div>
  );
}

export function Results({ q }) {
  const { state } = useStore();
  const { from, to, time } = q;
  if (!from || !to || !time) return <Redirect to="/app/search" />;
  const matches = findMatches(state.routes.filter((r) => !r.mine), { from, to, time });

  return (
    <div className="screen with-tabs">
      <TopBar title={matches.length === 1 ? '1 match' : `${matches.length} matches`} back="/app/search" />
      <div className="pad stack">
        <p className="muted">{stopById(from).name} → {stopById(to).name} · around {formatTime(time)}</p>
        {matches.length === 0 ? (
          <div className="empty">
            <p className="empty-title">No drivers on this route near {formatTime(time)}</p>
            <p className="muted">Try a time within an hour of the morning rush, or a stop closer to the highway.</p>
            <button type="button" className="btn btn-line" onClick={() => navigate('/app/search')}>Change search</button>
          </div>
        ) : (
          <ul className="match-list">
            {matches.map((r) => {
              const f = fareFor(r, from, to, r.seats - r.seatsLeft + 1);
              return (
                <li key={r.id}>
                  <a className="match" href={`#/app/ride/${r.id}?from=${from}&to=${to}`}>
                    <div className="match-top">
                      <Avatar name={r.driver.name} />
                      <div className="match-main">
                        <p className="match-time">{formatTime(etaAt(r, from))} · {r.seatsLeft} {r.seatsLeft === 1 ? 'seat' : 'seats'}</p>
                        <p className="match-who"><ShieldI className="ico-xs" /> {r.driver.name} · {r.driver.school}</p>
                      </div>
                      <p className="match-fare">{peso(f.fare)}</p>
                    </div>
                    <RouteStrip route={r} from={from} to={to} compact />
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

export function RideDetail({ id, q }) {
  const { state, dispatch } = useStore();
  const r = state.routes.find((x) => x.id === id);
  const [loading, setLoading] = useState(false);
  if (!r) return <Missing />;
  const { from, to } = q;
  const customers = r.seats - r.seatsLeft + 1;
  const f = fareFor(r, from, to, customers);
  const already = state.bookings.find((b) => b.routeId === id && b.status === 'confirmed');

  const book = () => {
    setLoading(true);
    setTimeout(() => {
      dispatch({ type: 'booking/create', routeId: id, from, to, fare: f.fare });
      navigate('/app/booked/latest');
    }, 700);
  };

  return (
    <div className="screen">
      <TopBar title="Ride details" back />
      <div className="pad stack">
        <div className="driver">
          <Avatar name={r.driver.name} size={56} />
          <div>
            <p className="driver-name">{r.driver.name} <span className="badge"><ShieldI className="ico-xs" />Verified</span></p>
            <p className="muted small"><StarI className="ico-xs inline" /> {r.driver.rating.toFixed(1)} · {r.driver.trips} trips · {r.driver.school}</p>
            <p className="muted small">{r.driver.car}</p>
          </div>
        </div>

        <section className="panel">
          <RouteStrip route={r} from={from} to={to} />
          <dl className="legs">
            <div><dt><PinI /> Board at</dt><dd>{stopById(from).name}<span>{formatTime(etaAt(r, from))}</span></dd></div>
            <div><dt><PinI /> Get off at</dt><dd>{stopById(to).name}<span>{formatTime(etaAt(r, to))}</span></dd></div>
          </dl>
        </section>

        <section className="panel">
          <h2 className="panel-title">Your gas share</h2>
          <dl className="fare">
            <div><dt>Distance you ride</dt><dd>{f.km} km</dd></div>
            <div><dt>Gas for that distance</dt><dd>{peso(f.gasCost)}</dd></div>
            <div><dt>Split between {customers + 1} people</dt><dd>÷ {customers + 1}</dd></div>
            <div className="fare-total"><dt>You pay</dt><dd>{peso(f.fare)}</dd></div>
          </dl>
          <p className="hint">Fares are capped at {peso(FARE_CAP)}. Drivers share costs; they don't earn a profit.</p>
        </section>

        {already ? (
          <a className="btn btn-line" href={`#/app/booked/${already.id}`}>You already have a seat on this ride</a>
        ) : (
          <button type="button" className="btn btn-dark" onClick={book} disabled={loading || r.seatsLeft === 0}>
            {r.seatsLeft === 0 ? 'Ride is full' : loading ? 'Booking…' : `Book seat · ${peso(f.fare)}`}
          </button>
        )}
      </div>
    </div>
  );
}

export function Booked({ id }) {
  const { state, dispatch } = useStore();
  const bid = id === 'latest' ? state.lastBookingId : id;
  const b = state.bookings.find((x) => x.id === bid);
  if (!b) return <Missing />;
  const r = state.routes.find((x) => x.id === b.routeId);
  const cancelled = b.status === 'cancelled';

  return (
    <div className="screen">
      <TopBar title="" back="/app/home" />
      <div className="pad stack booked">
        <div className={`check-circle ${cancelled ? 'off' : ''}`}><CheckI /></div>
        <h1 className="h1 center">{cancelled ? 'Booking cancelled' : 'Seat booked'}</h1>
        <p className="muted center">{cancelled ? 'Your seat went back to the driver.' : `${r.driver.name} will pick you up at the stop.`}</p>

        <section className="panel">
          <RouteStrip route={r} from={b.from} to={b.to} />
          <dl className="legs">
            <div><dt><PinI /> Pickup</dt><dd>{stopById(b.from).name}<span>{formatTime(etaAt(r, b.from))}</span></dd></div>
            <div><dt><CarI /> Car</dt><dd>{r.driver.car}</dd></div>
            <div><dt>Gas share</dt><dd>{peso(b.fare)}<span>Pay the driver at drop-off</span></dd></div>
          </dl>
        </section>

        {!cancelled && (
          <>
            <a className="btn btn-line" href={`#/app/chat/${r.id}`}><ChatI /> Message {r.driver.name.split(' ')[0]}</a>
            <button type="button" className="btn btn-text danger" onClick={() => dispatch({ type: 'booking/cancel', id: b.id })}>Cancel booking</button>
          </>
        )}
      </div>
    </div>
  );
}

export function Missing() {
  return (
    <div className="screen">
      <TopBar title="Not found" back="/app/home" />
      <div className="pad empty">
        <p className="empty-title">This ride is no longer available</p>
        <p className="muted">The driver may have removed the route.</p>
        <a className="btn btn-line" href="#/app/home">Back to home</a>
      </div>
    </div>
  );
}
