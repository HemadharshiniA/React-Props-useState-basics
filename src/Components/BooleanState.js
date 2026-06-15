import { useState } from "react";

function BooleanState() 
{
  const [isLoggedIn, setIsLoggedIn] =
    useState(false);

  return (
    <>
      <h2>
        {isLoggedIn
          ? "Welcome"
          : "Please Login"}
      </h2>

      <button
        onClick={() =>
          setIsLoggedIn(!isLoggedIn)
        }
      >
        Toggle
      </button>
    </>
  );
}

export default BooleanState;