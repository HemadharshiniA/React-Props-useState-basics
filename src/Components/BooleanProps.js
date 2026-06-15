
// destructuring props

function BooleanProps({ isPlaced }) 
{
  return (
    <h2>
      {isPlaced ? "Skills" : "Not Skilled in"}
    </h2>
  );
}

export default BooleanProps;