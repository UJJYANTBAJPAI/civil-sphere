import SubjectCard from "../components/SubjectCard";

function NCERT() {
  const classes = [
    { id: "class-6", name: "Class 6", desc: "History, Geography & Civics" },
    { id: "class-7", name: "Class 7", desc: "History, Geography & Civics" },
    { id: "class-8", name: "Class 8", desc: "History, Geography & Civics" },
    { id: "class-9", name: "Class 9", desc: "History, Geography & Economics" },
    { id: "class-10", name: "Class 10", desc: "History, Geography & Economics" },
    { id: "class-11", name: "Class 11", desc: "History, Geography, Economics" },
    { id: "class-12", name: "Class 12", desc: "History, Geography, Economics" }
  ];

  return (
    <div className="page">

      <h1>NCERT Notes</h1>

      <p>
        Class 6 to Class 12 NCERT Notes.
      </p>

      <div className="subject-container">
        {classes.map((cls) => (
          <SubjectCard
            key={cls.id}
            subject={cls.name}
            description={cls.desc}
            link={`/study/ncert/${cls.id}`}
          />
        ))}
      </div>

    </div>
  );
}

export default NCERT;