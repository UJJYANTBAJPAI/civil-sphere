import { useState, useEffect } from "react";
import PDFCard from "../components/PDFCard";

function CurrentAffairs() {
  const [chapters, setChapters] = useState([
    { id: "july-15", title: "15 July 2026", description: "National & International News" },
    { id: "july-14", title: "14 July 2026", description: "Important Events" },
    { id: "july-13", title: "13 July 2026", description: "Government Schemes" }
  ]);

  useEffect(() => {
    fetch("/api/subjects/current-affairs")
      .then(res => {
        if (res.ok) return res.json();
        throw new Error("API error");
      })
      .then(data => {
        if (data && data.chapters) {
          setChapters(data.chapters);
        }
      })
      .catch(err => console.log("Using static fallback for Current Affairs: ", err));
  }, []);

  return (
    <div className="page">

      <h1>Current Affairs</h1>

      <p>
        Daily, Weekly and Monthly Current Affairs.
      </p>

      <div className="pdf-container">
        {chapters.map(chap => (
          <PDFCard
            key={chap.id}
            title={chap.title}
            description={chap.description}
            subjectId="current-affairs"
            chapterId={chap.id}
          />
        ))}
      </div>

    </div>
  );
}

export default CurrentAffairs;