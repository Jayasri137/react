import React, {useContext} from 'react';
import { ThemeContext } from './App';

const Email = () => {
    const {theme} = useContext(ThemeContext);
    //console.log("contextValue", contextValue);

    const style = {
        backgroundColor: theme === "light" ? "white" : "black",
        color: theme === "light" ? "black" : "white",
    };
  return (
    <div>
        <h1 style={style}>Email</h1>
    </div>
  );
};

export default Email;