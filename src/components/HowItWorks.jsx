export function HowItWorks() {
  const steps = [
    {
      num: "1",
      title: "Set your destination",
      description: "Search a place or pick a saved route. Joyn finds the lines that get you there."
    },
    {
      num: "2",
      title: "Watch your ride approach",
      description: "Live tracking shows the nearest jeepney and how many minutes away it is."
    },
    {
      num: "3",
      title: "Hop on and go",
      description: "Pay the fare cashless, hop on, and Joyn quietly logs the trip for next time."
    }
  ];

  return (
    <section id="how">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow"><span className="dot" aria-hidden="true"></span>How it works</span>
          <h2>Three steps to your seat.</h2>
        </div>
        <div className="steps">
          {steps.map((s, i) => (
            <div key={i} className="step">
              <span className="num" aria-hidden="true">{s.num}</span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}