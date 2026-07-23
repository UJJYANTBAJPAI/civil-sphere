import { useState, useEffect } from "react";
import PDFCard from "../components/PDFCard";

function Environment() {
  const [chapters, setChapters] = useState([
    { id: "national-parks", title: "National Parks", description: "All National Parks" },
    { id: "tiger-reserves", title: "Tiger Reserves", description: "Project Tiger" },
    { id: "ramsar-sites", title: "Ramsar Sites", description: "Wetlands of India" },
    { id: "climate-change", title: "Climate Change", description: "UNFCCC & COP Meetings" }
  ]);

  useEffect(() => {
    fetch("/api/subjects/environment")
      .then(res => {
        if (res.ok) return res.json();
        throw new Error("API error");
      })
      .then(data => {
        if (data && data.chapters) {
          setChapters(data.chapters);
        }
      })
      .catch(err => console.log("Using static fallback for Environment: ", err));
  }, []);

  return (
    <div className="page">

      <h1>Environment</h1>

      <p>
        Ecology, Biodiversity and Climate Change.
      </p>

      <div className="pdf-container">
        {chapters.map(chap => (
          <PDFCard
            key={chap.id}
            title={chap.title}
            description={chap.description}
            subjectId="environment"
            chapterId={chap.id}
          />
        ))}
      </div>

    </div>
  );
}

export default Environment;