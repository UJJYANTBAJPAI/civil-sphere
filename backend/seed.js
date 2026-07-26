const mongoose = require("mongoose");
const Subject = require("./models/Subject");
const Test = require("./models/Test");
const subjectsData = require("./subjectsData");
const testsData = require("./testsData");

// Read MONGODB_URI from environment or command line argument or default to local mongodb
const mongoURI = process.argv[2] || process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/civilsphere";

console.log("Connecting to MongoDB for seeding...");
console.log(`URI: ${mongoURI}`);

mongoose
  .connect(mongoURI)
  .then(async () => {
    console.log("Connected to MongoDB successfully.");

    // --- SEED SUBJECTS ---
    console.log("Seeding subjects data...");
    await Subject.deleteMany({});
    const subjectsList = Object.keys(subjectsData).map((key) => subjectsData[key]);
    await Subject.insertMany(subjectsList);
    console.log(`Seeded ${subjectsList.length} subjects successfully.`);

    // --- SEED TESTS ---
    console.log("Seeding mock tests data...");
    await Test.deleteMany({});
    const testsList = Object.keys(testsData).map((key) => testsData[key]);
    await Test.insertMany(testsList);
    console.log(`Seeded ${testsList.length} mock tests successfully.`);

    console.log("Database seeding completed successfully!");
    process.exit(0);
  })
  .catch((err) => {
    console.error("Database connection or seeding failed:", err);
    process.exit(1);
  });
