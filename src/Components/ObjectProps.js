
// destructuring props

function ObjectProps({ student }) 
{
  return (
    <>
      <h2>{student.name}</h2>
      <h3>{student.age}</h3>
      <h3>{student.city}</h3>
    </>
  );
}

export default ObjectProps;