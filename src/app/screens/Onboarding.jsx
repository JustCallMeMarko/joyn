import { useState } from 'react';
import { useStore } from '../store';
import { navigate } from '../../router';
import { TopBar, Steps } from '../ui';
import { ShieldI, LockI, RouteI, MailI, IdI, CheckI } from '../icons';

export function Welcome() {
  return (
    <div className="screen welcome">
      <div className="welcome-top">
        <a href="#/" className="welcome-home">Joyn</a>
      </div>
      <div className="welcome-hero">
        <div className="welcome-route" aria-hidden="true">
          <span className="wr-dot" /><span className="wr-line" /><span className="wr-dot on" /><span className="wr-ride" /><span className="wr-dot on" />
        </div>
        <h1 className="welcome-title">Ride the route.<br />Split the gas.</h1>
        <p className="welcome-sub">Drivers already on Aguinaldo Highway share their empty seats with verified commuters going the same way.</p>
      </div>
      <ul className="rules">
        <li><LockI /><div><b>Capped fares</b><span>You pay a share of the gas, never a profit.</span></div></li>
        <li><ShieldI /><div><b>Verified only</b><span>Every customer and driver signs up with a school email and ID.</span></div></li>
        <li><RouteI /><div><b>Zero detours</b><span>Pickups and drop-offs are highway stops on the driver's path.</span></div></li>
      </ul>
      <div className="welcome-actions">
        <button type="button" className="btn btn-dark" onClick={() => navigate('/app/verify?role=customer')}>I need a ride</button>
        <button type="button" className="btn btn-line" onClick={() => navigate('/app/verify?role=driver')}>I'm driving</button>
      </div>
    </div>
  );
}

const SCHOOL_EMAIL = /^[^\s@]+@[^\s@]+\.edu(\.ph)?$/i;

export function Verify({ role = 'customer' }) {
  const { state, dispatch } = useStore();
  const step = !state.verify.codeSent ? 1 : !state.verify.emailOk ? 2 : 3;

  return (
    <div className="screen">
      <TopBar title="Verify your account" back={step === 1 ? '/app/welcome' : undefined} />
      <div className="pad">
        <Steps step={step} total={3} />
        {step === 1 && <EmailStep dispatch={dispatch} initial={state.verify.email} />}
        {step === 2 && <CodeStep dispatch={dispatch} email={state.verify.email} />}
        {step === 3 && <IdStep dispatch={dispatch} email={state.verify.email} role={role} />}
      </div>
    </div>
  );
}

function EmailStep({ dispatch, initial }) {
  const [email, setEmail] = useState(initial);
  const [error, setError] = useState('');
  const submit = (e) => {
    e.preventDefault();
    if (!SCHOOL_EMAIL.test(email.trim())) {
      setError('Use your school email. It ends in .edu.ph or .edu.');
      return;
    }
    dispatch({ type: 'verify/email', email: email.trim().toLowerCase() });
  };
  return (
    <form className="stack" onSubmit={submit} noValidate>
      <div className="step-icon"><MailI /></div>
      <h2 className="h2">What's your school email?</h2>
      <p className="muted">Joyn is for students and faculty. We'll send a 6-digit code to confirm it's you.</p>
      <div className="fieldset">
        <label htmlFor="email">School email</label>
        <input id="email" type="email" inputMode="email" autoComplete="email" placeholder="juan.delacruz@dlsud.edu.ph"
          value={email} onChange={(e) => { setEmail(e.target.value); setError(''); }}
          aria-invalid={!!error} aria-describedby="email-err" autoFocus />
        <p id="email-err" className="err" role="alert">{error}</p>
      </div>
      <button className="btn btn-dark btn-bottom" type="submit">Send code</button>
    </form>
  );
}

function CodeStep({ dispatch, email }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(code)) {
      setError('Enter all 6 digits of the code.');
      return;
    }
    setLoading(true);
    setTimeout(() => dispatch({ type: 'verify/code' }), 600);
  };
  return (
    <form className="stack" onSubmit={submit} noValidate>
      <div className="step-icon"><MailI /></div>
      <h2 className="h2">Enter the code</h2>
      <p className="muted">We sent it to <b>{email}</b>.</p>
      <div className="fieldset">
        <label htmlFor="code">6-digit code</label>
        <input id="code" className="code-input" inputMode="numeric" autoComplete="one-time-code" maxLength={6}
          value={code} onChange={(e) => { setCode(e.target.value.replace(/\D/g, '')); setError(''); }}
          aria-invalid={!!error} aria-describedby="code-err code-hint" autoFocus />
        <p id="code-hint" className="hint">Prototype: any 6 digits work.</p>
        <p id="code-err" className="err" role="alert">{error}</p>
      </div>
      <button type="button" className="btn btn-text" onClick={() => dispatch({ type: 'verify/email', email: '' })}>Use a different email</button>
      <button className="btn btn-dark btn-bottom" type="submit" disabled={loading}>{loading ? 'Checking…' : 'Confirm code'}</button>
    </form>
  );
}

function IdStep({ dispatch, email, role }) {
  const [name, setName] = useState('');
  const [school, setSchool] = useState(guessSchool(email));
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const submit = (e) => {
    e.preventDefault();
    if (!name.trim()) return setError('Enter your name as it appears on your ID.');
    if (!school.trim()) return setError('Enter your school.');
    if (!file) return setError('Add a photo of your school ID.');
    dispatch({ type: 'verify/done', name: name.trim(), school: school.trim(), idFile: file.name, role });
    navigate('/app/home');
  };
  return (
    <form className="stack" onSubmit={submit} noValidate>
      <div className="step-icon"><IdI /></div>
      <h2 className="h2">Add your school ID</h2>
      <p className="muted">Other customers and drivers see your name, school and a verified badge. They never see your ID photo.</p>
      <div className="fieldset">
        <label htmlFor="name">Full name</label>
        <input id="name" autoComplete="name" value={name} onChange={(e) => { setName(e.target.value); setError(''); }} />
      </div>
      <div className="fieldset">
        <label htmlFor="school">School</label>
        <input id="school" value={school} onChange={(e) => { setSchool(e.target.value); setError(''); }} />
      </div>
      <label className={`upload ${file ? 'has' : ''}`}>
        <input type="file" accept="image/*" capture="environment" onChange={(e) => { setFile(e.target.files?.[0] || null); setError(''); }} />
        {file ? <><CheckI /><span>{file.name}</span></> : <><IdI /><span>Take or choose a photo of your ID</span></>}
      </label>
      <p className="err" role="alert">{error}</p>
      <button className="btn btn-dark btn-bottom" type="submit">Finish verification</button>
    </form>
  );
}

function guessSchool(email) {
  const d = (email.split('@')[1] || '').split('.')[0];
  const known = { dlsud: 'DLSU-D', lpu: 'LPU Cavite', eac: 'EAC Cavite', cvsu: 'CvSU' };
  return known[d] || '';
}
