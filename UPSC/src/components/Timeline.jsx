function Timeline() {
  const events = [
    {
      year: "1857",
      event: "First War of Independence",
    },
    {
      year: "1885",
      event: "Indian National Congress",
    },
    {
      year: "1919",
      event: "Jallianwala Bagh",
    },
    {
      year: "1930",
      event: "Dandi March",
    },
    {
      year: "1947",
      event: "India Became Independent",
    },
    {
      year: "1950",
      event: "Constitution Came Into Force",
    },
  ];

  return (
    <section className="timeline-section">

      <h2 className="section-title">
        Important Timeline
      </h2>

      <div className="timeline">

        {events.map((item, index) => (
          <div className="timeline-card" key={index}>

            <h3>{item.year}</h3>

            <p>{item.event}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Timeline;