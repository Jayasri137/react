import React, {useState, useReducer} from 'react';

function reducerfn(state, action) {
  switch (action.type) {
    case "increment":
      return {count: state.count + 1};
      case "decrement":
        return {count: state.count - 1};
        default: 
        return state;
  };
};

const App = () => {
  const [state, dispatch] = useReducer(reducerfn, {count:1});
  const [count, setCount] = useState(1);
  
  const increment = () => {
    //setCount((cur) => cur + 1);
    dispatch({type: "increment"});
  };
  const decrement = () => {
    //setCount((cur) => cur - 1);
    dispatch({type: "decrement"});
  };
  console.log(state);

  return (
    <div>
      <button onClick = {decrement}>-</button>
      <h1>{count}</h1>
      <button onClick = {increment}>+</button>
    </div>
  );
};

export default App;