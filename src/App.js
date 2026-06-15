// import Home from './Components/Home';

// function App() {
//   return (
//     <div className="App">

//     <h1><Home/></h1>
  
//     </div>
//   );
// }

// export default App;

import "./App.css";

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

function App() {
  return (
    <div className="container">
      <h1 className="main-title">React Props & useState Examples</h1>

      <div className="card">
        <h2>Props Examples</h2>

        <StringProps name="Hema" />
        <NumberProps age={22} />
        <BooleanProps isPlaced={true} />
        <ArrayProps subjects={["React", "PHP", "JavaScript"]} />
        <ObjectProps
          student={{
            name: "Hema",
            age: 22,
            city: "Chennai",
          }}
        />
      </div>

      <div className="card">
        <h2>useState Examples</h2>

        <StringState />
        <NumberState />
        <BooleanState />
        <ArrayState />
        <ObjectState />
      </div>
    </div>
  );
}

export default App;
