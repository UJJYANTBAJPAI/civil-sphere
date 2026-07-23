import { useState, useEffect } from "react";
import PDFCard from "../components/PDFCard";

function Economy() {
  const [chapters, setChapters] = useState([
    { id: "gdp", title: "GDP", description: "Gross Domestic Product" },
    { id: "inflation", title: "Inflation", description: "Inflation & Price Index" },
    { id: "budget", title: "Budget", description: "Union Budget Notes" },
    { id: "economic-survey", title: "Economic Survey", description: "Latest Survey PDF" }
  ]);

  useEffect(() => {
    fetch("/api/subjects/economy")
      .then(res => {
        if (res.ok) return res.json();
        throw new Error("API error");
      })
      .then(data => {
        if (data && data.chapters) {
          setChapters(data.chapters);
        }
      })
      .catch(err => console.log("Using static fallback for Economy: ", err));
  }, []);

  return (
    <div className="page">

      <h1>Economy</h1>

      <p>
        Indian Economy for UPSC Preparation.
      </p>

      <div className="pdf-container">
        {chapters.map(chap => (
          <PDFCard
            key={chap.id}
            title={chap.title}
            description={chap.description}
            subjectId="economy"
            chapterId={chap.id}
          />
        ))}
      </div>

    </div>
  );
}

export default Economy;