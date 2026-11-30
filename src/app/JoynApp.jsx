import { StoreProvider, useStore } from './store';
import { match, query } from '../router';
import { TabBar, Redirect } from './ui';
import { Welcome, Verify } from './screens/Onboarding';
import { CustomerHome, Search, Results, RideDetail, Booked, Missing } from './screens/Customer';
import { DriverHome, PostRoute, Drive } from './screens/Driver';
import { Messages, Chat, Profile } from './screens/Social';
import './app.css';

/*
  App flow (from the deck, slide 5 "Two flows. One route."):

  /app/welcome ── /app/verify (email → code → ID) ──┬─ Customer:  home → search → results → ride/:id → booked/:id
                                                     └─ Driver: home → post → drive (accept customers → start → end)
  Shared: messages, chat/:routeId, profile (switch customer/driver)
*/
const TABBED = ['/app/home', '/app/search', '/app/results', '/app/post', '/app/drive', '/app/messages', '/app/profile'];

function Screens({ path }) {
  const { state } = useStore();
  const q = query(path);
  const clean = path.split('?')[0];

  // Not verified yet: only onboarding is reachable.
  if (!state.user) {
    if (clean === '/app/verify') return <Verify role={q.role} />;
    if (clean !== '/app/welcome') return <Redirect to="/app/welcome" />;
    return <Welcome />;
  }
  if (clean === '/app' || clean === '/app/welcome' || clean === '/app/verify') return <Redirect to="/app/home" />;

  const role = state.user.role;
  let screen;
  let m;
  if (clean === '/app/home') screen = role === 'driver' ? <DriverHome /> : <CustomerHome />;
  else if (clean === '/app/search') screen = <Search />;
  else if (clean === '/app/results') screen = <Results q={q} />;
  else if ((m = match('/app/ride/:id', clean))) screen = <RideDetail id={m.id} q={q} />;
  else if ((m = match('/app/booked/:id', clean))) screen = <Booked id={m.id} />;
  else if (clean === '/app/post') screen = <PostRoute />;
  else if (clean === '/app/drive') screen = <Drive />;
  else if (clean === '/app/messages') screen = <Messages />;
  else if ((m = match('/app/chat/:id', clean))) screen = <Chat id={m.id} />;
  else if (clean === '/app/profile') screen = <Profile />;
  else screen = <Missing />;

  return (
    <>
      {screen}
      {TABBED.some((t) => clean.startsWith(t)) && <TabBar path={clean} role={role} />}
    </>
  );
}

export function JoynApp({ path }) {
  return (
    <StoreProvider>
      <div className="joyn-app">
        <main className="device">
          <Screens path={path} />
        </main>
      </div>
    </StoreProvider>
  );
}
