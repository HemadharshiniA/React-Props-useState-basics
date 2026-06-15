function ArrayProps({ subjects }) 
{
  return (
    <ul>
      {subjects.map((subject, index) => (
        <li key={index}>{subject}</li>
      ))}
    </ul>
  );
}

export default ArrayProps;