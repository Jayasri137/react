import React from 'react';
import {useEffect} from 'react';
import {useState} from 'react';

const App = () => {

  const [num, setNum] = useState(100)

  useEffect(() => {
    //setNum(200);
    console.log("useEffect");

    /* return() => {         // its purpose of cleaning memory space
    setNum(100);       // set initial value or null  
    console.log("memory clean");         
  };*/ 

  },[num]);  // when array has variable, useEffect calls/runs whenever the variable value updated...
  
  //when array will be empty [], useEffect runs only once when the page reload...


  //console.log(num);

  return (
    <>
    <div>{num}</div>
    <button onClick={() => setNum((cur) => cur + 1)}>Add</button>
    </>
  )
}

export default App;