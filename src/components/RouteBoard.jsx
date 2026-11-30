import { SearchIcon } from './icons';

export function RouteBoard() {
  return (
    <div className="board-wrap" aria-hidden="true">
      <div className="board">
        <div className="board-head">
          <span className="board-title">Live routes</span>
          <span className="live-badge"><span className="dot" aria-hidden="true"></span>Live</span>
        </div>
        <div className="board-search">
          <SearchIcon />
          <span>Search routes or places</span>
        </div>
        <p className="board-label">Nearby routes</p>
        <div className="route-card">
          <span className="line-badge">12</span>
          <div className="route-info">
            <div className="route-name">Quiapo — Cubao</div>
            <div className="route-meta">2 stops away · ₱15</div>
          </div>
          <span className="route-eta">3 min</span>
        </div>
        <div className="route-card">
          <span className="line-badge">38</span>
          <div className="route-info">
            <div className="route-name">EDSA — Alabang</div>
            <div className="route-meta">5 stops away · ₱18</div>
          </div>
          <span className="route-eta">7 min</span>
        </div>
        <div className="route-card">
          <span className="line-badge">4</span>
          <div className="route-info">
            <div className="route-name">Baclaran — Pasay</div>
            <div className="route-meta">1 stop away · ₱12</div>
          </div>
          <span className="route-eta">1 min</span>
        </div>
      </div>
    </div>
  );
}