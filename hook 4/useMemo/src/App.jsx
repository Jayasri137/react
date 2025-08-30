import React from 'react';
import {useState, useMemo} from 'react';

const App = () => {
  const [num, setNum] = useState(0);
  const[dark, setDark] = useState(false);

  const doubleNumber = useMemo(() => {
      return slowfunction(num);
  }, [num]);

  const theme = useMemo(() => {
    return{
    backgroundColor: dark ? "black" : "white",
    color: dark ? "white" : "black",
  };
}, [dark]);

  return (
    <>
      <input 
      type="number"
      value={num}
      onChange={(e) => setNum(e.target.value)}/>
      <button onClick={() => setDark((curr) => !curr)}>Toggle Theme</button>
      <div style={theme}>{doubleNumber}</div>
    </>
  );
};

export default App;

function slowfunction(num){
  console.log("running slow");
  for (let i=0; i<1000000000; i++) {}
  return num * 2;
}