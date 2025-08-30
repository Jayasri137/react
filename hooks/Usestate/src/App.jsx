import React, { useState } from 'react';

const App = () => {
  let  [num, setnum] = useState(1);

  let x = 1;

   const add = () => {

     setnum((value) => {
      return value + 1;
     });
   }
   
  return (
    <div>
      <h1>{num}</h1>
    <button onClick = {add}>Add</button>
    </div>
  );
};

export default App;