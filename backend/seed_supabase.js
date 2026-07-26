/**
 * Supabase Database Seeder for CivilSphere
 * 
 * Instructions:
 * 1. Install supabase sdk: npm install @supabase/supabase-js
 * 2. Create tables on Supabase dashboard (SQL Editor) using the following schema:
 * 
 * -- Create subjects table
 * CREATE TABLE subjects (
 *   id TEXT PRIMARY KEY,
 *   name TEXT NOT NULL,
 *   description TEXT
 * );
 * 
 * -- Create chapters table
 * CREATE TABLE chapters (
 *   id TEXT PRIMARY KEY,
 *   subject_id TEXT REFERENCES subjects(id) ON DELETE CASCADE,
 *   title TEXT NOT NULL,
 *   description TEXT,
 *   syllabus JSONB,
 *   content TEXT
 * );
 * 
 * -- Create tests table
 * CREATE TABLE tests (
 *   id TEXT PRIMARY KEY,
 *   title TEXT NOT NULL,
 *   subject TEXT,
 *   time TEXT,
 *   duration_seconds INTEGER DEFAULT 600
 * );
 * 
 * -- Create questions table
 * CREATE TABLE questions (
 *   id SERIAL PRIMARY KEY,
 *   test_id TEXT REFERENCES tests(id) ON DELETE CASCADE,
 *   question TEXT NOT NULL,
 *   options JSONB,
 *   correct_answer INTEGER NOT NULL,
 *   explanation TEXT
 * );
 */

const { createClient } = require("@supabase/supabase-js");
const subjectsData = require("./subjectsData");
const testsData = require("./testsData");

const supabaseUrl = process.argv[2] || process.env.SUPABASE_URL;
const supabaseKey = process.argv[3] || process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Error: Please provide SUPABASE_URL and SUPABASE_KEY.");
  console.log("Usage: node seed_supabase.js <supabase_url> <supabase_key>");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function seed() {
  try {
    console.log("Seeding data to Supabase...");

    // 1. Seed Subjects and Chapters
    for (const key in subjectsData) {
      const sub = subjectsData[key];
      console.log(`Inserting subject: ${sub.name}...`);
      
      // Upsert subject
      const { error: subErr } = await supabase
        .from("subjects")
        .upsert({ id: sub.id, name: sub.name, description: sub.description });
      
      if (subErr) throw subErr;

      // Insert chapters
      const chaptersList = sub.chapters.map(ch => ({
        id: ch.id,
        subject_id: sub.id,
        title: ch.title,
        description: ch.description,
        syllabus: JSON.stringify(ch.syllabus),
        content: ch.content
      }));

      const { error: chErr } = await supabase
        .from("chapters")
        .upsert(chaptersList);

      if (chErr) throw chErr;
    }

    // 2. Seed Tests and Questions
    for (const key in testsData) {
      const test = testsData[key];
      console.log(`Inserting test: ${test.title}...`);

      // Upsert test
      const { error: testErr } = await supabase
        .from("tests")
        .upsert({
          id: test.id,
          title: test.title,
          subject: test.subject,
          time: test.time,
          duration_seconds: test.durationSeconds
        });

      if (testErr) throw testErr;

      // Insert questions
      const questionsList = test.questions.map(q => ({
        test_id: test.id,
        question: q.question,
        options: JSON.stringify(q.options),
        correct_answer: q.correctAnswer,
        explanation: q.explanation
      }));

      const { error: qErr } = await supabase
        .from("questions")
        .insert(questionsList);

      if (qErr) throw qErr;
    }

    console.log("Supabase seeding completed successfully!");
  } catch (err) {
    console.error("Seeding failed:", err.message || err);
  }
}

seed();
