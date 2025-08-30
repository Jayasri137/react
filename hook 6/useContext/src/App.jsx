import React, {useState, createContext} from 'react';
import Name from './Name';

export const ThemeContext = createContext();

const App = () => {
  const [theme, setTheme] = useState("light");


  const toggleTheme = () => {
    setTheme((cur) => (cur === "light" ? "dark" : "light" ));
  };
  
  return (
    <ThemeContext.Provider 
    value = {{theme,}}>
      <h1>User Info</h1>
      <Name/>
      <button onClick={toggleTheme}>Toggle theme</button>
      </ThemeContext.Provider>
  );
};

export default App;