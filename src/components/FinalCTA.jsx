import { Mark } from './icons';

export function FinalCTA({ onGetStarted }) {
  return (
    <section className="band-dark" id="get">
      <div className="container cta-band">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-5)' }}>
          <Mark size={56} seal="#FFFFFF" lights="#0D0D0D" radius={12} className="mark-lg" />
          <div>
            <h2>Your next ride, already waiting.</h2>
            <p>Join the early list for Joyn.</p>
          </div>
        </div>
        <button type="button" className="btn btn-accent" onClick={onGetStarted}>Get started</button>
      </div>
    </section>
  );
}