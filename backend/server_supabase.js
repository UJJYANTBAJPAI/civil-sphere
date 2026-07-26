const express = require("express");
const cors = require("cors");
const { createClient } = require("@supabase/supabase-js");
const PDFDocument = require("pdfkit");

const app = express();
const PORT = process.env.PORT || 5000;
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_KEY;

app.use(cors());
app.use(express.json());

// Initialize Supabase Client
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// API route to get all subjects metadata
app.get("/api/subjects", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("subjects")
      .select("id, name, description");
    
    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to load subjects" });
  }
});

// API route to get specific subject details & chapters
app.get("/api/subjects/:subjectId", async (req, res) => {
  try {
    const { subjectId } = req.params;
    
    // Fetch subject details
    const { data: subject, error: subErr } = await supabase
      .from("subjects")
      .select("*")
      .eq("id", subjectId.toLowerCase())
      .single();
    
    if (subErr) throw subErr;

    // Fetch associated chapters
    const { data: chapters, error: chErr } = await supabase
      .from("chapters")
      .select("*")
      .eq("subject_id", subjectId.toLowerCase());
    
    if (chErr) throw chErr;

    // Parse syllabus JSON
    const parsedChapters = chapters.map(c => ({
      id: c.id,
      title: c.title,
      description: c.description,
      syllabus: typeof c.syllabus === "string" ? JSON.parse(c.syllabus) : c.syllabus,
      content: c.content
    }));

    subject.chapters = parsedChapters;
    res.json(subject);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch subject details" });
  }
});

// API route to dynamically generate and serve a beautiful PDF study guide
app.get("/api/pdfs/:subjectId/:chapterId.pdf", async (req, res) => {
  const { subjectId, chapterId } = req.params;
  try {
    // Fetch subject
    const { data: subject, error: subErr } = await supabase
      .from("subjects")
      .select("*")
      .eq("id", subjectId.toLowerCase())
      .single();
    
    if (subErr) throw subErr;

    // Fetch chapter
    const { data: chapter, error: chErr } = await supabase
      .from("chapters")
      .select("*")
      .eq("id", chapterId.toLowerCase())
      .single();
    
    if (chErr) throw chErr;

    chapter.syllabus = typeof chapter.syllabus === "string" ? JSON.parse(chapter.syllabus) : chapter.syllabus;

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
       .text(chapter.content || "Study guide content is dynamically loading from the API.", { align: "justify" });

    doc.moveDown(1.5);
    doc.text("Additional Preparation Advice:", { font: "Helvetica-Bold" });
    doc.moveDown(0.4);
    doc.text("1. Make sure to cross-reference these topics with recent articles in newspapers.", { indent: 15 });
    doc.text("2. Solve at least 5 previous year multiple-choice questions.", { indent: 15 });
    doc.text("3. Write a 150-word subjective answer outlining the core arguments.", { indent: 15 });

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
app.get("/api/tests", async (req, res) => {
  try {
    const { data: tests, error: testErr } = await supabase
      .from("tests")
      .select("*");
    
    if (testErr) throw testErr;

    const list = [];
    for (const t of tests) {
      const { count, error: qErr } = await supabase
        .from("questions")
        .select("*", { count: "exact", head: true })
        .eq("test_id", t.id);
      
      if (qErr) throw qErr;

      list.push({
        id: t.id,
        title: t.title,
        subject: t.subject,
        time: t.time,
        questionsCount: count || 0
      });
    }
    res.json(list);
  } catch (error) {
    res.status(500).json({ error: "Failed to load mock tests" });
  }
});

// API route to get a specific mock test details & questions
app.get("/api/tests/:testId", async (req, res) => {
  try {
    const { testId } = req.params;
    
    // Fetch test details
    const { data: test, error: testErr } = await supabase
      .from("tests")
      .select("*")
      .eq("id", testId.toLowerCase())
      .single();
    
    if (testErr) throw testErr;

    // Fetch associated questions
    const { data: questions, error: qErr } = await supabase
      .from("questions")
      .select("*")
      .eq("test_id", testId.toLowerCase());
    
    if (qErr) throw qErr;

    const parsedQuestions = questions.map(q => ({
      question: q.question,
      options: typeof q.options === "string" ? JSON.parse(q.options) : q.options,
      correctAnswer: q.correct_answer,
      explanation: q.explanation
    }));

    test.questions = parsedQuestions;
    res.json(test);
  } catch (error) {
    res.status(500).json({ error: "Failed to load mock test" });
  }
});

// Serve the server
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
