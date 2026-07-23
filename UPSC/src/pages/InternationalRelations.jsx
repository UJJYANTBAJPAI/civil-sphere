import { useState, useEffect } from "react";
import PDFCard from "../components/PDFCard";

function InternationalRelations() {
  const [chapters, setChapters] = useState([
    { id: "UN", title: "United Nations", description: "UN and its Agencies" },
    { id: "G20", title: "G20", description: "Group of Twenty" },
    { id: "BRICS", title: "BRICS", description: "BRICS Countries" },
    { id: "QUAD", title: "QUAD", description: "India, USA, Japan & Australia" }
  ]);

  useEffect(() => {
    fetch("/api/subjects/international-relations")
      .then(res => {
        if (res.ok) return res.json();
        throw new Error("API error");
      })
      .then(data => {
        if (data && data.chapters) {
          setChapters(data.chapters);
        }
      })
      .catch(err => console.log("Using static fallback for International Relations: ", err));
  }, []);

  return (
    <div className="page">

      <h1>International Relations</h1>

      <p>International Organizations and Foreign Policy.</p>

      <div className="pdf-container">
        {chapters.map(chap => (
          <PDFCard
            key={chap.id}
            title={chap.title}
            description={chap.description}
            subjectId="international-relations"
            chapterId={chap.id}
          />
        ))}
      </div>

    </div>
  );
}

export default InternationalRelations;