import { useEffect } from 'react';
import { STOPS, stopIndex, stopById } from './data';
import { navigate } from '../router';
import { BackI, HomeI, SearchI, ChatI, UserI, PlusI } from './icons';

// The signature element: the driver's stops in order, with the customer's
// shared segment drawn in highway green. Zero detours, at a glance.
export function RouteStrip({ route, from, to, compact = false, labels = 'ends' }) {
  const a = stopIndex(route.from);
  const b = stopIndex(route.to);
  const stops = STOPS.slice(a, b + 1);
  const span = stopById(route.to).km - stopById(route.from).km || 1;
  const pos = (id) => ((stopById(id).km - stopById(route.from).km) / span) * 100;
  const hasRide = from && to;
  const f = hasRide ? pos(from) : 0;
  const t = hasRide ? pos(to) : 0;
  const shown = (s) => s.id === route.from || s.id === route.to || s.id === from || s.id === to;

  return (
    <div className={`strip ${compact ? 'strip-compact' : ''}`} role="img"
      aria-label={`Route ${stopById(route.from).name} to ${stopById(route.to).name}${hasRide ? `, your ride ${stopById(from).name} to ${stopById(to).name}` : ''}`}>
      <div className="strip-track">
        <div className="strip-base" />
        {hasRide && <div className="strip-ride" style={{ left: `${f}%`, width: `${t - f}%` }} />}
        {stops.map((s) => {
          const on = hasRide && (s.id === from || s.id === to);
          return <span key={s.id} className={`strip-dot ${on ? 'on' : ''}`} style={{ left: `${pos(s.id)}%` }} />;
        })}
      </div>
      {!compact && (
        <div className="strip-labels">
          {stops.filter(shown).map((s) => {
            const p = pos(s.id);
            const align = p < 8 ? 'start' : p > 92 ? 'end' : 'mid';
            const on = hasRide && (s.id === from || s.id === to);
            return (
              <span key={s.id} className={`strip-label ${align} ${on ? 'on' : ''}`} style={{ left: `${p}%` }}>
                {s.name}
              </span>
            );
          })}
        </div>
      )}
      {labels === 'all' && (
        <ol className="stop-list" aria-label="Stops on this route">
          {stops.map((s) => <li key={s.id}>{s.name}</li>)}
        </ol>
      )}
    </div>
  );
}

export function TopBar({ title, back, action }) {
  return (
    <header className="topbar">
      {back ? (
        <button type="button" className="icon-btn" onClick={() => (back === true ? history.back() : navigate(back))} aria-label="Back">
          <BackI />
        </button>
      ) : <span className="icon-btn-spacer" />}
      <h1 className="topbar-title">{title}</h1>
      {action || <span className="icon-btn-spacer" />}
    </header>
  );
}

export function TabBar({ path, role }) {
  const tabs = [
    { to: '/app/home', label: 'Home', Icon: HomeI },
    role === 'driver'
      ? { to: '/app/post', label: 'Post route', Icon: PlusI }
      : { to: '/app/search', label: 'Search', Icon: SearchI },
    { to: '/app/messages', label: 'Messages', Icon: ChatI },
    { to: '/app/profile', label: 'Profile', Icon: UserI },
  ];
  return (
    <nav className="tabbar" aria-label="App">
      {tabs.map(({ to, label, Icon }) => {
        const active = path.startsWith(to);
        return (
          <a key={to} href={`#${to}`} className={`tab ${active ? 'active' : ''}`} aria-current={active ? 'page' : undefined}>
            <Icon />
            <span>{label}</span>
          </a>
        );
      })}
    </nav>
  );
}

export function Steps({ step, total }) {
  return (
    <ol className="steps-bar" aria-label={`Step ${step} of ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <li key={i} className={i < step ? 'done' : ''} />
      ))}
    </ol>
  );
}

export function StopSelect({ id, label, value, onChange, options = STOPS, exclude }) {
  return (
    <div className="fieldset">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.filter((s) => s.id !== exclude).map((s) => (
          <option key={s.id} value={s.id}>{s.name} · {s.town}</option>
        ))}
      </select>
    </div>
  );
}

export function Avatar({ name, size = 44 }) {
  const initials = name.split(' ').map((w) => w[0]).join('').slice(0, 2);
  return <span className="avatar" style={{ width: size, height: size }} aria-hidden="true">{initials}</span>;
}

// Redirect after render instead of navigating during render.
export function Redirect({ to }) {
  useEffect(() => { navigate(to); }, [to]);
  return null;
}
