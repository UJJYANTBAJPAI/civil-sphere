import { useState, useEffect } from "react";
import PDFCard from "../components/PDFCard";

function History() {
  const [chapters, setChapters] = useState([
    { id: "ancient-history", title: "Ancient History", description: "Indus Valley Civilization, Vedic Age" },
    { id: "medieval-history", title: "Medieval History", description: "Delhi Sultanate & Mughal Empire" },
    { id: "modern-history", title: "Modern History", description: "Freedom Struggle & Independence" },
    { id: "important-wars", title: "Important Wars", description: "Major Battles in Indian History" }
  ]);

  useEffect(() => {
    fetch("/api/subjects/history")
      .then(res => {
        if (res.ok) return res.json();
        throw new Error("API error");
      })
      .then(data => {
        if (data && data.chapters) {
          setChapters(data.chapters);
        }
      })
      .catch(err => console.log("Using static fallback for History: ", err));
  }, []);

  return (
    <div className="page">

      <h1>History</h1>

      <p>
        Ancient, Medieval and Modern Indian History.
      </p>

      <div className="pdf-container">
        {chapters.map(chap => (
          <PDFCard
            key={chap.id}
            title={chap.title}
            description={chap.description}
            subjectId="history"
            chapterId={chap.id}
          />
        ))}
      </div>

    </div>
  );
}

export default History;