import { useState } from 'react';
import { useStore } from '../store';
import { navigate } from '../../router';
import { stopById, stopIndex } from '../data';
import { fareFor, peso, FUEL_PRICE_PER_LITER } from '../fare';
import { formatTime } from '../match';
import { TopBar, RouteStrip, StopSelect, Avatar, Redirect } from '../ui';
import { ShieldI, CarI, PlayI, CheckI, ChatI, PlusI } from '../icons';

export function DriverHome() {
  const { state } = useStore();
  const r = state.routes.find((x) => x.id === state.myRouteId);
  const first = state.user.name.split(' ')[0];

  return (
    <div className="screen with-tabs">
      <div className="pad stack">
        <p className="muted">Hi, {first}</p>
        <h1 className="h1">Your drive</h1>
        {!r ? (
          <>
            <div className="ride-card dark">
              <p className="ride-card-title">No route posted</p>
              <p className="ride-card-sub">Post the route you already drive. Customers going the same way book your empty seats and split the gas.</p>
            </div>
            <button type="button" className="btn btn-dark" onClick={() => navigate('/app/post')}><PlusI /> Post your route</button>
          </>
        ) : (
          <>
            <a href="#/app/drive" className="ride-card dark">
              <p className="ride-card-title">{stopById(r.from).name} → {stopById(r.to).name}</p>
              <p className="ride-card-sub">{formatTime(r.time)} · {r.seatsLeft} of {r.seats} seats free · {statusLabel(r.status)}</p>
              <RouteStrip route={r} compact />
            </a>
            <p className="row-note">{r.requests.filter((q) => q.status === 'pending').length} ride requests waiting</p>
            <button type="button" className="btn btn-dark" onClick={() => navigate('/app/drive')}>Manage customers</button>
          </>
        )}
      </div>
    </div>
  );
}

const statusLabel = (s) => ({ posted: 'Posted', driving: 'On the road', done: 'Trip done' }[s]);

export function PostRoute() {
  const { state, dispatch } = useStore();
  const [from, setFrom] = useState('zapote');
  const [to, setTo] = useState('sm-dasma');
  const [time, setTime] = useState('07:00');
  const [seats, setSeats] = useState(3);
  const [car, setCar] = useState('');
  const [kmPerLiter, setKpl] = useState(14);
  const [error, setError] = useState('');
  const valid = stopIndex(from) < stopIndex(to);
  const preview = { from, to, time, kmPerLiter };

  const submit = (e) => {
    e.preventDefault();
    if (!valid) return setError('Your end stop must come after your start stop on the highway.');
    if (!car.trim()) return setError('Add your car so customers can find you at the stop.');
    dispatch({ type: 'route/post', from, to, time, seats: Number(seats), car: car.trim(), kmPerLiter: Number(kmPerLiter) });
    navigate('/app/drive');
  };

  return (
    <div className="screen with-tabs">
      <TopBar title="Post your route" />
      <form className="pad stack" onSubmit={submit} noValidate>
        {state.myRouteId && <p className="hint">Posting again replaces your current route.</p>}
        <StopSelect id="start" label="Start stop" value={from} onChange={(v) => { setFrom(v); setError(''); }} />
        <StopSelect id="end" label="End stop" value={to} onChange={(v) => { setTo(v); setError(''); }} />
        {valid && (
          <div className="panel">
            <RouteStrip route={preview} labels="all" />
            <p className="hint">Customers can board and get off at any of these {stopIndex(to) - stopIndex(from) + 1} stops. No detours.</p>
          </div>
        )}
        <div className="grid2">
          <div className="fieldset">
            <label htmlFor="ptime">Departure</label>
            <input id="ptime" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          </div>
          <div className="fieldset">
            <label htmlFor="seats">Free seats</label>
            <select id="seats" value={seats} onChange={(e) => setSeats(e.target.value)}>
              {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        </div>
        <div className="fieldset">
          <label htmlFor="car">Car and plate</label>
          <input id="car" placeholder="White Vios · NBC 1234" value={car} onChange={(e) => { setCar(e.target.value); setError(''); }} />
        </div>
        <div className="fieldset">
          <label htmlFor="kpl">Fuel use (km per liter)</label>
          <input id="kpl" type="number" inputMode="numeric" min="5" max="30" value={kmPerLiter} onChange={(e) => setKpl(e.target.value)} />
          <p className="hint">Joyn uses this and a ₱{FUEL_PRICE_PER_LITER}/L gas price to cap each customer's share.</p>
        </div>
        <p className="err" role="alert">{error}</p>
        <button type="submit" className="btn btn-dark btn-bottom">Post route</button>
      </form>
    </div>
  );
}

export function Drive() {
  const { state, dispatch } = useStore();
  const r = state.routes.find((x) => x.id === state.myRouteId);
  if (!r) return <Redirect to="/app/post" />;
  const accepted = r.requests.filter((q) => q.status === 'accepted');
  const pending = r.requests.filter((q) => q.status === 'pending');
  const totalKm = stopById(r.to).km - stopById(r.from).km;
  const gas = (totalKm / r.kmPerLiter) * FUEL_PRICE_PER_LITER;
  const collected = accepted.reduce((sum, q) => sum + fareFor(r, q.from, q.to, accepted.length).fare, 0);

  return (
    <div className="screen with-tabs">
      <TopBar title="Your route" back="/app/home" />
      <div className="pad stack">
        <section className="panel">
          <p className="panel-title">{stopById(r.from).name} → {stopById(r.to).name} · {formatTime(r.time)}</p>
          <RouteStrip route={r} labels="all" />
          <p className="muted small"><CarI className="ico-xs inline" /> {r.driver.car} · {r.seatsLeft} of {r.seats} seats free</p>
        </section>

        {r.status !== 'done' && pending.length > 0 && (
          <>
            <h2 className="h3">Ride requests</h2>
            <ul className="req-list">
              {pending.map((q) => (
                <Request key={q.id} q={q} r={r} customers={accepted.length + 1} full={r.seatsLeft === 0}
                  onDecide={(accept) => dispatch({ type: 'request/decide', id: q.id, accept })} />
              ))}
            </ul>
          </>
        )}

        {accepted.length > 0 && (
          <>
            <h2 className="h3">Customers</h2>
            <ul className="req-list">
              {accepted.map((q) => <Request key={q.id} q={q} r={r} customers={accepted.length} />)}
            </ul>
          </>
        )}

        <section className="panel">
          <dl className="fare">
            <div><dt>Gas for the whole trip</dt><dd>{peso(gas)}</dd></div>
            <div><dt>Shared by customers</dt><dd>{peso(collected)}</dd></div>
            <div className="fare-total"><dt>Your gas cost</dt><dd>{peso(Math.max(0, gas - collected))}</dd></div>
          </dl>
        </section>

        {r.status === 'posted' && (
          <button type="button" className="btn btn-dark" onClick={() => dispatch({ type: 'route/status', status: 'driving' })}>
            <PlayI /> Start drive
          </button>
        )}
        {r.status === 'driving' && (
          <button type="button" className="btn btn-green" onClick={() => dispatch({ type: 'route/status', status: 'done' })}>
            <CheckI /> End trip at {stopById(r.to).name}
          </button>
        )}
        {r.status === 'done' && (
          <div className="empty">
            <p className="empty-title">Trip done. You saved {peso(collected)} on gas.</p>
            <button type="button" className="btn btn-line" onClick={() => { dispatch({ type: 'route/remove' }); navigate('/app/post'); }}>Post tomorrow's route</button>
          </div>
        )}
        {r.status === 'posted' && (
          <button type="button" className="btn btn-text danger" onClick={() => { dispatch({ type: 'route/remove' }); navigate('/app/home'); }}>Remove route</button>
        )}
      </div>
    </div>
  );
}

function Request({ q, r, customers, onDecide, full }) {
  const f = fareFor(r, q.from, q.to, customers);
  return (
    <li className="req">
      <div className="match-top">
        <Avatar name={q.name} />
        <div className="match-main">
          <p className="match-time">{q.name}</p>
          <p className="match-who"><ShieldI className="ico-xs" /> {q.school} · {stopById(q.from).name} → {stopById(q.to).name}</p>
        </div>
        <p className="match-fare">{peso(f.fare)}</p>
      </div>
      <RouteStrip route={r} from={q.from} to={q.to} compact />
      {onDecide ? (
        <div className="req-actions">
          <button type="button" className="btn btn-line btn-sm" onClick={() => onDecide(false)}>Decline</button>
          <button type="button" className="btn btn-dark btn-sm" onClick={() => onDecide(true)} disabled={full}>{full ? 'No seats left' : 'Accept'}</button>
        </div>
      ) : (
        <a className="btn btn-text btn-sm" href={`#/app/chat/${r.id}`}><ChatI /> Message</a>
      )}
    </li>
  );
}

