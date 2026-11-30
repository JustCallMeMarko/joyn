import { Mark } from './icons';

export function Nav({ onGetStarted }) {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="nav-brand" aria-label="Joyn home">
          <Mark size={30} seal="#0D0D0D" lights="#FFFFFF" radius={6} />
          <span className="wordmark">Joyn</span>
        </a>
        <nav aria-label="Primary">
          <ul className="nav-links">
            <li><a href="#features">Features</a></li>
            <li><a href="#how">How it works</a></li>
            <li><a href="#/app/welcome" className="nav-cta-link">Get started</a></li>
            <li className="nav-cta"><button type="button" className="btn btn-primary" onClick={onGetStarted}>Get started</button></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}