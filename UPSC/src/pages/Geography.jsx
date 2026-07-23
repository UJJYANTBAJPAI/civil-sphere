import { useState, useEffect } from "react";
import PDFCard from "../components/PDFCard";

function Geography() {
  const [chapters, setChapters] = useState([
    { id: "physical-geography", title: "Physical Geography", description: "Mountains, Plateaus, Rivers" },
    { id: "indian-geography", title: "Indian Geography", description: "States, Climate & Resources" },
    { id: "world-geography", title: "World Geography", description: "Continents & Oceans" },
    { id: "maps", title: "Maps", description: "Important UPSC Maps" }
  ]);

  useEffect(() => {
    fetch("/api/subjects/geography")
      .then(res => {
        if (res.ok) return res.json();
        throw new Error("API error");
      })
      .then(data => {
        if (data && data.chapters) {
          setChapters(data.chapters);
        }
      })
      .catch(err => console.log("Using static fallback for Geography: ", err));
  }, []);

  return (
    <div className="page">

      <h1>Geography</h1>

      <p>
        Indian and World Geography Notes.
      </p>

      <div className="pdf-container">
        {chapters.map(chap => (
          <PDFCard
            key={chap.id}
            title={chap.title}
            description={chap.description}
            subjectId="geography"
            chapterId={chap.id}
          />
        ))}
      </div>

    </div>
  );
}

export default Geography;