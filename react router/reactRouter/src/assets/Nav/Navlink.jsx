import React from 'react';
import { Link } from 'react-router-dom';

const Navlink = () => {
  return (
    <nav>
        <h1>KGF</h1>
        <ul>
            <Link to="/">Home</Link>
            <Link to="/User">User</Link>
            <Link to="/About">About</Link>
            <Link to="/Contact">Contact</Link>
        </ul>
    </nav>
  );
};

export default Navlink;