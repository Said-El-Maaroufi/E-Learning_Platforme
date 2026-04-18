import React from 'react';
import { BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import Register from '../auth/register';

const Navbar = () => {

  return (
    <header className="navbar">
      <div className="container nav-container">
        <a href="/" className="brand">
          <BookOpen className="brand-icon" />
          <span className="brand-text">LearnHub</span>
        </a>
        
        

        <div>
          <Link to='/register' className='btn btn-primary'>Get Started</Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
