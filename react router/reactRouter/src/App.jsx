import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './assets/Pages/Home';
import User from './assets/Pages/User';
import About from './assets/Pages/About';
import Contact from './assets/Pages/Contact';
import Navlink from './assets/Nav/Navlink';
import Error from './assets/Pages/Error';


function App() {
  return (
    <BrowserRouter>
    <Navlink/>
    <Routes>
      <Route path = "/" element = {<Home/>} />
      <Route path = "/User/:Username" element = {<User/>} />
      <Route path = "/About" element = {<About/>} />
      <Route path = "/Contact" element = {<Contact/>} />
      <Route path = "*" element = {<Error/>}/>
    </Routes>
    </BrowserRouter>
  );
};

export default App;
