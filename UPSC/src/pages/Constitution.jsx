import { Link } from "react-router-dom";

function Constitution() {
  const cards = [
    { id: "preamble", title: "Preamble" },
    { id: "fundamental-rights", title: "Fundamental Rights" },
    { id: "directive-principles", title: "Directive Principles" },
    { id: "fundamental-duties", title: "Fundamental Duties" },
    { id: "schedules", title: "Schedules" },
    { id: "amendments", title: "Amendments" },
    { id: "articles-1-395", title: "Articles 1-395" },
    { id: "case-laws", title: "Important Case Laws" }
  ];

  return (
    <div className="page">

      <h1>Indian Constitution</h1>

      <p>
        Explore all Parts, Articles,
        Schedules and Amendments.
      </p>

      <div className="constitution-grid">
        {cards.map((card) => (
          <Link
            key={card.id}
            to={`/study/constitution/${card.id}`}
            className="constitution-card-link"
          >
            <div className="constitution-card">
              <h3>{card.title}</h3>
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
}

export default Constitution;