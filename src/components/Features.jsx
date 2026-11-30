import { TrackingIcon, CashlessIcon, PlanningIcon, OfflineIcon } from './icons';

export function Features() {
  const features = [
    {
      icon: <TrackingIcon />,
      title: "Live route tracking",
      description: "See every jeepney on your route in real time, with arrival estimates that update as traffic moves."
    },
    {
      icon: <CashlessIcon />,
      title: "Cashless fare",
      description: "Tap to pay with a linked balance or card. No coins, no exact change, no slowing the line."
    },
    {
      icon: <PlanningIcon />,
      title: "Trip planning",
      description: "Tell Joyn where you're going and get the fewest-transfers route, with walking legs timed to your pace."
    },
    {
      icon: <OfflineIcon />,
      title: "Offline routes",
      description: "Your saved routes stay available without signal, so the commute keeps working in tunnels and dead zones."
    }
  ];

  return (
    <section className="band-alt" id="features">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow"><span className="dot" aria-hidden="true"></span>Features</span>
          <h2>Everything the commute asks for.</h2>
          <p className="section-sub">Four quiet tools that turn a crowded ride into a predictable one.</p>
        </div>
        <div className="features-grid">
          {features.map((f, i) => (
            <article key={i} className="feature">
              <div className="icon" aria-hidden="true">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}