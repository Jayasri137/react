import React from 'react';
import { useEffect, useState, useRef } from 'react';

const App = () => {
  const [input, setInput] = useState("");
  const inputRef = useRef();

  useEffect(() => {
    inputRef.current = input;
  },[input]);

  //console.log("rerender");
  return (
    <>
      <h1>Input</h1>
      <input 
      type = "text"
      value = {input}
      onChange = {(event) => setInput(event.target.value)}/>
      <h1>current value: {input}</h1>
      <h2>Previous value: {inputRef.current}</h2>
    </>
  );
};

export default App;