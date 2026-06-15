// import Home from './Components/Home';

// function App() {
//   return (
//     <div className="App">

//     <h1><Home/></h1>
  
//     </div>
//   );
// }

// export default App;

// props

import StringProps from "./Components/StringProps";
import NumberProps from "./Components/NumberProps";
import BooleanProps from "./Components/BooleanProps";
import ArrayProps from "./Components/ArrayProps";
import ObjectProps from "./Components/ObjectProps";

// state

import StringState from "./Components/StringState";
import NumberState from "./Components/NumberState";
import BooleanState from "./Components/BooleanState";
import ArrayState from "./Components/ArrayState";
import ObjectState from "./Components/ObjectState";


function App() 
{
  return (
    <div>
      <h1>Props Examples</h1>

      <StringProps name="Hema" />
      <NumberProps age={22} />
      <BooleanProps isPlaced={true} />
      <ArrayProps subjects={[ "React", "PHP", "JavaScript" ]}/>
      <ObjectProps student={{ name: "Hema", age: 22, city: "Chennai" }} />

      <hr />

      <h1>useState  Examples</h1>

      <StringState />
      <NumberState />
      <BooleanState />
      <ArrayState />
      <ObjectState />

    </div>
  );
}

export default App;
