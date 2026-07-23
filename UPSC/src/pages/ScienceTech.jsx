import { useState, useEffect } from "react";
import PDFCard from "../components/PDFCard";

function ScienceTech() {
  const [chapters, setChapters] = useState([
    { id: "space-tech", title: "Space Technology", description: "Indian Space Research Organisation" },
    { id: "defense-tech", title: "Defense Technology", description: "Defence Research" },
    { id: "ai", title: "Artificial Intelligence", description: "AI & Machine Learning" },
    { id: "biotechnology", title: "Biotechnology", description: "Genetics & Biotechnology" }
  ]);

  useEffect(() => {
    fetch("/api/subjects/science-tech")
      .then(res => {
        if (res.ok) return res.json();
        throw new Error("API error");
      })
      .then(data => {
        if (data && data.chapters) {
          setChapters(data.chapters);
        }
      })
      .catch(err => console.log("Using static fallback for Science & Tech: ", err));
  }, []);

  return (
    <div className="page">

      <h1>Science & Technology</h1>

      <p>
        Latest Science and Technology Notes.
      </p>

      <div className="pdf-container">
        {chapters.map(chap => (
          <PDFCard
            key={chap.id}
            title={chap.title}
            description={chap.description}
            subjectId="science-tech"
            chapterId={chap.id}
          />
        ))}
      </div>

    </div>
  );
}

export default ScienceTech;