import { useState } from "react";

function ObjectState() 
{
  const [student, setStudent] =
    useState({
      name: "Hema",
      age: 22
    });

  const updateStudent = () => {
    setStudent({
      ...student,
      age: student.age + 1
    });
  };

  return (
    <>
      <h2>{student.name}</h2>
      <h2>{student.age}</h2>

      <button
        onClick={updateStudent}
      >
        Increase Age
      </button>
    </>
  );
}

export default ObjectState;