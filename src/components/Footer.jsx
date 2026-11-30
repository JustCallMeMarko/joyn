import { Mark } from './icons';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <Mark size={28} seal="#0D0D0D" lights="#FFFFFF" radius={6} />
            <span className="wordmark">Joyn</span>
          </div>
          <nav className="footer-links" aria-label="Footer">
            <a href="#features">Features</a>
            <a href="#how">How it works</a>
            <a href="#get">Get started</a>
            <a href="#top">Back to top</a>
          </nav>
        </div>
        <p className="footer-fine">© 2026 Joyn. Built for the daily jeepney commute. This page is a design preview; copy is illustrative.</p>
      </div>
    </footer>
  );
}