
import { useState } from "react";
import {
  FaBars,
  FaTimes,
  FaMoon,
  FaSun,
} from "react-icons/fa";

import "../styles/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark");
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">

      <div className="logo">
        <span className="stay">Stay</span>
        <span className="nest">Nest</span>
      </div>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>

        <li>
          <a href="#home" onClick={closeMenu}>
            Home
          </a>
        </li>

       

        <li>
          <a href="#property-types" onClick={closeMenu}>
            Property Types
          </a>
        </li>

      

       

        <li>
          <a href="#faq" onClick={closeMenu}>
            FAQ
          </a>
        </li>

        <li>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
        </li>

        <button className="mobile-signin">
          Sign In
        </button>

        <button className="mobile-enroll">
          Enroll Property
        </button>

      </ul>

      <div className="nav-right">

        <button
          className="theme-btn"
          onClick={toggleTheme}
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

        <button className="signin-btn">
          Sign In
        </button>

        <button className="enroll-btn">
          Enroll Property
        </button>

        <div
          className="menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

      </div>

    </nav>
  );
}

export default Navbar;
