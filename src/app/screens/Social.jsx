import { useEffect, useRef, useState } from 'react';
import { useStore } from '../store';
import { navigate } from '../../router';
import { stopById } from '../data';
import { TopBar, Avatar, Redirect } from '../ui';
import { ShieldI, SendI, LogoutI, LockI, RouteI } from '../icons';
import { fareFor, peso } from '../fare';
import { formatTime } from '../match';
import { etaAt } from './Customer';
import { replyFor, suggestionsFor, typingMs } from '../conversations';

function threadsFor(state) {
  // Customers talk to the drivers they booked; drivers talk about their own route.
  const ids = new Set(state.bookings.filter((b) => b.status === 'confirmed').map((b) => b.routeId));
  if (state.myRouteId) ids.add(state.myRouteId);
  Object.keys(state.threads).forEach((id) => ids.add(id));
  return [...ids].map((id) => state.routes.find((r) => r.id === id)).filter(Boolean);
}

export function Messages() {
  const { state } = useStore();
  const list = threadsFor(state);
  return (
    <div className="screen with-tabs">
      <TopBar title="Messages" />
      <div className="pad">
        {list.length === 0 ? (
          <div className="empty">
            <p className="empty-title">No messages yet</p>
            <p className="muted">Book a seat or post a route, then message the people sharing your ride.</p>
          </div>
        ) : (
          <ul className="thread-list">
            {list.map((r) => {
              const last = (state.threads[r.id] || []).at(-1);
              const title = r.mine ? 'Your customers' : r.driver.name;
              return (
                <li key={r.id}>
                  <a className="thread" href={`#/app/chat/${r.id}`}>
                    <Avatar name={title} />
                    <div className="match-main">
                      <p className="match-time">{title}</p>
                      <p className="match-who">{last ? `${last.from === 'me' ? 'You: ' : last.by && r.mine ? `${last.by.split(' ')[0]}: ` : ''}${last.text}` : `${stopById(r.from).name} → ${stopById(r.to).name}`}</p>
                    </div>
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

const clock = (at) => new Date(at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

// Who the user is talking to, and the details the scripted replies fill in.
function chatContext(state, r) {
  if (r.mine) {
    // Driver's thread with their customers: answers come from an accepted
    // customer (or a requester if nobody is accepted yet), taking turns.
    const people = r.requests.filter((q) => q.status === 'accepted');
    const pool = people.length ? people : r.requests.filter((q) => q.status !== 'declined');
    const n = (state.threads[r.id] || []).filter((m) => m.from === 'me').length;
    const q = pool.length ? pool[n % pool.length] : { name: 'Carla M.', from: r.from, to: r.to };
    return {
      role: 'driver',
      title: 'Your customers',
      replier: q.name,
      vars: {
        stop: stopById(q.from).name, drop: stopById(q.to).name, time: formatTime(etaAt(r, q.from)),
        car: r.driver.car, start: stopById(r.from).name, seats: r.seatsLeft,
        fare: peso(fareFor(r, q.from, q.to, Math.max(1, people.length)).fare), name: q.name.split(' ')[0],
      },
    };
  }
  const b = state.bookings.find((x) => x.routeId === r.id && x.status === 'confirmed')
    || { from: r.from, to: r.to, fare: fareFor(r, r.from, r.to).fare };
  return {
    role: 'customer',
    title: r.driver.name,
    replier: r.driver.name,
    vars: {
      stop: stopById(b.from).name, drop: stopById(b.to).name, time: formatTime(etaAt(r, b.from)),
      car: r.driver.car, start: stopById(r.from).name, seats: r.seatsLeft, fare: peso(b.fare),
      name: r.driver.name.split(' ')[0],
    },
  };
}

export function Chat({ id }) {
  const { state, dispatch } = useStore();
  const r = state.routes.find((x) => x.id === id);
  const [text, setText] = useState('');
  const [typing, setTyping] = useState(null); // name of the person typing
  const endRef = useRef(null);
  const msgs = state.threads[id] || [];
  useEffect(() => { endRef.current?.scrollIntoView({ block: 'end' }); }, [msgs.length, typing]);
  if (!r) return <Redirect to="/app/messages" />;
  const ctx = chatContext(state, r);
  const mine = msgs.filter((m) => m.from === 'me').map((m) => m.text);
  const suggestions = suggestionsFor(ctx.role, mine, ctx.vars);
  const lastMe = msgs.map((m) => m.from).lastIndexOf('me');
  const seen = lastMe >= 0 && (typing || msgs.slice(lastMe + 1).some((m) => m.from === 'them'));

  const send = (raw) => {
    const t = raw.trim();
    if (!t) return;
    dispatch({ type: 'chat/send', routeId: id, text: t });
    setText('');
    const reply = replyFor(ctx.role, t, ctx.vars);
    const who = ctx.replier;
    // "Seen" first, then typing dots, then the reply: like a real chat.
    setTimeout(() => setTyping(who), 500);
    setTimeout(() => {
      dispatch({ type: 'chat/reply', routeId: id, text: reply, by: who });
      setTyping(null);
    }, 500 + typingMs(reply));
  };

  return (
    <div className="screen chat">
      <TopBar title={ctx.title} back="/app/messages" />
      <p className="chat-meta"><ShieldI className="ico-xs" /> Verified · {stopById(r.from).name} → {stopById(r.to).name}</p>
      <div className="chat-body" aria-live="polite">
        {msgs.length === 0 && <p className="hint center">Say hi and confirm your pickup stop. Tap a suggestion or type your own.</p>}
        {msgs.map((m, i) => {
          const showName = m.from === 'them' && r.mine && m.by && msgs[i - 1]?.by !== m.by;
          return (
            <div key={i} className={`msg ${m.from}`}>
              {showName && <p className="msg-name">{m.by}</p>}
              <p className="bubble">{m.text}</p>
              <p className="msg-time">
                {clock(m.at)}
                {i === lastMe && <span> · {seen ? 'Seen' : 'Delivered'}</span>}
              </p>
            </div>
          );
        })}
        {typing && (
          <div className="msg them">
            <p className="bubble typing" aria-label={`${typing} is typing`}><span /><span /><span /></p>
            <p className="msg-time">{typing.split(' ')[0]} is typing…</p>
          </div>
        )}
        <div ref={endRef} />
      </div>
      {suggestions.length > 0 && (
        <div className="chips-row" role="group" aria-label="Suggested messages">
          {suggestions.map((s) => (
            <button key={s} type="button" className="chip" onClick={() => send(s)} disabled={!!typing}>{s}</button>
          ))}
        </div>
      )}
      <form className="chat-input" onSubmit={(e) => { e.preventDefault(); send(text); }}>
        <label htmlFor="msg" className="sr-only">Message</label>
        <input id="msg" placeholder="Mag-type ng message" value={text} onChange={(e) => setText(e.target.value)} autoComplete="off" />
        <button type="submit" className="icon-btn dark" aria-label="Send" disabled={!text.trim()}><SendI /></button>
      </form>
    </div>
  );
}

export function Profile() {
  const { state, dispatch } = useStore();
  const u = state.user;
  const setRole = (role) => { dispatch({ type: 'role/set', role }); navigate('/app/home'); };
  return (
    <div className="screen with-tabs">
      <TopBar title="Profile" />
      <div className="pad stack">
        <div className="driver">
          <Avatar name={u.name} size={64} />
          <div>
            <p className="driver-name">{u.name}</p>
            <p className="muted small">{u.school} · {u.email}</p>
            <p className="badge"><ShieldI className="ico-xs" />Verified with school email and ID</p>
          </div>
        </div>

        <fieldset className="segmented">
          <legend>I'm using Joyn as a</legend>
          <button type="button" aria-pressed={u.role === 'customer'} onClick={() => setRole('customer')}>Customer</button>
          <button type="button" aria-pressed={u.role === 'driver'} onClick={() => setRole('driver')}>Driver</button>
        </fieldset>

        <ul className="rules compact">
          <li><LockI /><div><b>Capped fares</b><span>Gas split, never profit.</span></div></li>
          <li><ShieldI /><div><b>Verified only</b><span>School email and ID.</span></div></li>
          <li><RouteI /><div><b>Zero detours</b><span>Highway stops only.</span></div></li>
        </ul>

        <button type="button" className="btn btn-text danger" onClick={() => { dispatch({ type: 'reset' }); navigate('/app/welcome'); }}>
          <LogoutI /> Sign out and reset demo
        </button>
      </div>
    </div>
  );
}
