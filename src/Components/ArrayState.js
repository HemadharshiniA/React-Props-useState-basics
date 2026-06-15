import { useState } from "react";

function ArrayState() {
  const allSubjects = [
    "Tamil",
    "English",
    "Maths",
    "Science",
    "Social",
    "Computer"
  ];

  const [Subjects, setSubjects] = useState(["Tamil"]);
  const [index, setIndex] = useState(1);

  const addSubjects = () => {
    if (index < allSubjects.length) 
    {
      setSubjects([...Subjects, allSubjects[index]]);
      setIndex(index + 1);
    }
  };

  return (
    <>
      <h2>Subjects</h2>

      {Subjects.map((subject, i) => (
        <h3 key={i}>{subject}</h3>
      ))}

      <button onClick={addSubjects}>
        Add Subject
      </button>
    </>
  );
}

export default ArrayState;

