import PDFCard from "../components/PDFCard";

function Downloads() {
  return (
    <div className="page">

      <h1>Downloads</h1>

      <p>Download Important UPSC PDFs.</p>

      <div className="pdf-container">

        <PDFCard
          title="NCERT Notes"
          description="Class 6-12 PDFs"
          subjectId="downloads"
          chapterId="ncert-notes"
        />

        <PDFCard
          title="Indian Constitution"
          description="Complete Constitution PDF"
          subjectId="downloads"
          chapterId="constitution-pdf"
        />

        <PDFCard
          title="Current Affairs"
          description="Monthly Compilation"
          subjectId="downloads"
          chapterId="current-affairs-july"
        />

        <PDFCard
          title="Previous Year Questions"
          description="UPSC PYQs"
          subjectId="downloads"
          chapterId="pyq-compilation"
        />

      </div>

    </div>
  );
}

export default Downloads;