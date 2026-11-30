import { RouteBoard } from './RouteBoard';

export function Hero({ onGetStarted }) {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <span className="eyebrow"><span className="dot" aria-hidden="true"></span>The daily jeepney commute</span>
          <h1>Ride the city,<br/>together.</h1>
          <p className="hero-sub">
            Live route tracking, cashless fare, trip planning, and offline routes — one calm way to ride the city.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn btn-primary" onClick={onGetStarted}>Get started</button>
            <a href="#how" className="btn btn-text">See how it works →</a>
          </div>
          <p className="hero-note">Always free to start. No card required.</p>
        </div>
        <RouteBoard />
      </div>
    </section>
  );
}