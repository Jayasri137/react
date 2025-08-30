import React from 'react';
import {useState, useCallback} from 'react';

const Button = React.memo(({ onClick, text }) => {
  console.log("${text} button rendered");
  return <button onClick={onClick}>{text}</button>;
});

function App() {
  const [count1, setCount1] = useState(0);
  const[count2, setCount2] = useState(0);

  const click1 = useCallback(() => {
      setCount1(count1 + 1);
  }, [count1]);

 const click2 = useCallback(() => {
      setCount2(count2 + 1);
  }, [count2]);

  console.log("parent rendered");

  return (
    <>
      <h2>Callback</h2>
      <p>Count 1: {count1} </p>
      <p>Count 2: {count2} </p>
      <button onClick = {click1} text = "Button 1"></button>
      <button onClick = {click2} text = "Button 2"></button>
    </>
  );
};

export default App;
