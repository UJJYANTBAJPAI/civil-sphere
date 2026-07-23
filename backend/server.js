const express = require("express");
const cors = require("cors");
const PDFDocument = require("pdfkit");
const subjectsData = require("./subjectsData");
const testsData = require("./testsData");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API route to get all subjects metadata
app.get("/api/subjects", (req, res) => {
  try {
    const list = Object.keys(subjectsData).map((key) => {
      const { id, name, description } = subjectsData[key];
      return { id, name, description };
    });
    res.json(list);
  } catch (error) {
    res.status(500).json({ error: "Failed to load subjects" });
  }
});

// API route to get specific subject details & chapters
app.get("/api/subjects/:subjectId", (req, res) => {
  const { subjectId } = req.params;
  const subject = subjectsData[subjectId.toLowerCase()];
  if (!subject) {
    return res.status(404).json({ error: "Subject not found" });
  }
  res.json(subject);
});

// API route to dynamically generate and serve a beautiful PDF study guide
app.get("/api/pdfs/:subjectId/:chapterId.pdf", (req, res) => {
  const { subjectId, chapterId } = req.params;
  const subject = subjectsData[subjectId.toLowerCase()];
  
  if (!subject) {
    return res.status(404).send("Subject not found");
  }

  const chapter = subject.chapters.find(
    (c) => c.id.toLowerCase() === chapterId.toLowerCase()
  );

  if (!chapter) {
    return res.status(404).send("Chapter not found");
  }

  try {
    // Create a new PDF document
    const doc = new PDFDocument({
      margin: 50,
      size: "A4",
      info: {
        Title: `${chapter.title} - ${subject.name} Notes`,
        Author: "CivilSphere",
        Subject: "UPSC Civil Services Preparation",
        Keywords: "UPSC, Civil Services, IAS, Study Material, Notes"
      }
    });

    // Set Response Headers for browser PDF viewing
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `inline; filename="${chapter.id}.pdf"`
    );

    // Pipe the PDF generation stream directly to response
    doc.pipe(res);

    // Decorate the PDF: Draw elegant frames & colors
    const primaryColor = "#0B1F3A"; // Navy Blue
    const accentColor = "#ff8c00";  // Warm Orange
    const bodyColor = "#2d3748";    // Slate Gray
    
    // --- PAGE HEADER ---
    doc.fillColor(primaryColor)
       .font("Helvetica-Bold")
       .fontSize(24)
       .text("CivilSphere Study Guide", { align: "center" });

    doc.moveDown(0.2);
    doc.fillColor(accentColor)
       .font("Helvetica-Bold")
       .fontSize(10)
       .text("CRACK CIVIL SERVICES EXAMINATIONS WITH CONFIDENCE", { align: "center", characterSpacing: 1 });

    doc.moveDown(0.8);
    // Draw horizontal separator
    doc.strokeColor(accentColor)
       .lineWidth(2.5)
       .moveTo(50, doc.y)
       .lineTo(545, doc.y)
       .stroke();

    doc.moveDown(1.5);

    // --- SUBJECT & TOPIC INFORMATION ---
    doc.fillColor(accentColor)
       .font("Helvetica-Bold")
       .fontSize(12)
       .text(`MODULE: ${subject.name.toUpperCase()}`);

    doc.moveDown(0.3);
    doc.fillColor(primaryColor)
       .font("Helvetica-Bold")
       .fontSize(20)
       .text(chapter.title);

    doc.moveDown(0.2);
    doc.fillColor("#718096")
       .font("Helvetica-Oblique")
       .fontSize(11)
       .text(chapter.description);

    doc.moveDown(1.5);

    // --- SYLLABUS CORRELATION BOX ---
    const syllabusBoxStartY = doc.y;
    doc.fillColor("#f7fafc")
       .rect(50, syllabusBoxStartY, 495, 140)
       .fill();
    
    doc.strokeColor("#e2e8f0")
       .lineWidth(1)
       .rect(50, syllabusBoxStartY, 495, 140)
       .stroke();

    doc.fillColor(primaryColor)
       .font("Helvetica-Bold")
       .fontSize(11)
       .text("UPSC Syllabus Correlation & Key Focus Areas:", 60, syllabusBoxStartY + 10);

    doc.fillColor(bodyColor)
       .font("Helvetica")
       .fontSize(10);

    let offset = 26;
    const bulletPoints = chapter.syllabus || [
      "Core conceptual understanding of the topic.",
      "Analysis of previous years' questions.",
      "Integration with recent current affairs.",
      "Important dates, terminology and diagrams."
    ];

    bulletPoints.slice(0, 5).forEach((pt) => {
      doc.text(`• ${pt}`, 70, syllabusBoxStartY + offset, { width: 455 });
      offset += 18;
    });

    doc.x = 50; // Restore left margin
    doc.moveDown(4.5);

    // --- SUMMARY & ANALYSIS SECTION ---
    doc.fillColor(primaryColor)
       .font("Helvetica-Bold")
       .fontSize(14)
       .text("Comprehensive Analysis & Notes:", { underline: true });

    doc.moveDown(0.6);
    doc.fillColor(bodyColor)
       .font("Helvetica")
       .fontSize(11)
       .lineGap(5)
       .text(chapter.content || "Study guide content is dynamically loading from the API. Review your study dashboard details, configure notes in the persistent sidebar notes editor, and check off syllabus coverage elements to solidify your preparation.", { align: "justify" });

    doc.moveDown(1.5);
    doc.text("Additional Preparation Advice:", { font: "Helvetica-Bold" });
    doc.moveDown(0.4);
    doc.text("1. Make sure to cross-reference these topics with recent articles in newspapers (The Hindu / Indian Express).", { indent: 15 });
    doc.text("2. Solve at least 5 previous year multiple-choice questions (MCQs) immediately after reading this chapter.", { indent: 15 });
    doc.text("3. Write a 150-word subjective answer outlining the core arguments presented in this chapter for mains practice.", { indent: 15 });

    // --- FOOTER BRANDING ---
    doc.moveDown(3);
    doc.strokeColor("#cbd5e0")
       .lineWidth(0.8)
       .moveTo(50, doc.y)
       .lineTo(545, doc.y)
       .stroke();

    doc.moveDown(0.8);
    doc.fillColor("#a0aec0")
       .font("Helvetica-Oblique")
       .fontSize(8.5)
       .text("This note is dynamically generated by the CivilSphere API engine. Authorized copy for user learning. Copyright © 2026 CivilSphere. All rights reserved.", { align: "center" });

    // End and send the document
    doc.end();
  } catch (error) {
    console.error("PDF Generation error:", error);
    res.status(500).send("Error generating PDF");
  }
});

// API route to get all mock tests metadata
app.get("/api/tests", (req, res) => {
  try {
    const list = Object.keys(testsData).map((key) => {
      const { id, title, subject, time } = testsData[key];
      return { id, title, subject, time, questionsCount: testsData[key].questions.length };
    });
    res.json(list);
  } catch (error) {
    res.status(500).json({ error: "Failed to load mock tests" });
  }
});

// API route to get a specific mock test details & questions
app.get("/api/tests/:testId", (req, res) => {
  const { testId } = req.params;
  const test = testsData[testId.toLowerCase()];
  if (!test) {
    return res.status(404).json({ error: "Mock test not found" });
  }
  res.json(test);
});

// Serve the server
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
