import { useState } from "react";

function NumberState() 
{
  const [count, setCount] =
    useState(0);

  return (
    <>
      <h2>{count}</h2>

      <button
        onClick={() =>
          setCount(count + 1)
        }
      >
        Increment
      </button>
    </>
  );
}

export default NumberState;