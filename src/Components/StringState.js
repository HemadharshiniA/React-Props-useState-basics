import { useState } from "react";

function StringState() 
{
  const [name, setName] = useState("Hema");

  return (
    <>
      <h2>{name}</h2>

      <button
        onClick={() =>
          setName("Priya")
        }
      >
        Change Name
      </button>
    </>
  );
}

export default StringState;