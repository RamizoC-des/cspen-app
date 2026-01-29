import React, {useState} from 'react';
import {NavLink} from 'react-router-dom';
import logo from '../assets/cspen-logo.png';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        {/* Logo with white background */}
        <div className={styles.logoWrapper}>
          <img src={logo} alt="cspen-logo" className={styles.logo} />
        </div>

        {/* Desktop Navigation */}
        <nav
          className={`${styles.navLinks} ${isMenuOpen ? styles.active : ''}`}
        >
          <NavLink
            to="/"
            className={({isActive}) =>
              `${styles.navLink} ${isActive ? styles.activeLink : ''}`
            }
            onClick={closeMenu}
          >
            Home
          </NavLink>
          <NavLink
            to="about"
            className={({isActive}) =>
              `${styles.navLink} ${isActive ? styles.activeLink : ''}`
            }
            onClick={closeMenu}
          >
            About
          </NavLink>

          <NavLink
            to="help"
            className={({isActive}) =>
              `${styles.navLink} ${isActive ? styles.activeLink : ''}`
            }
            onClick={closeMenu}
          >
            Help
          </NavLink>
          <NavLink
            to="advocacy"
            className={({isActive}) =>
              `${styles.navLink} ${isActive ? styles.activeLink : ''}`
            }
            onClick={closeMenu}
          >
            Advocacy
          </NavLink>
          <NavLink
            to="resources"
            className={({isActive}) =>
              `${styles.navLink} ${isActive ? styles.activeLink : ''}`
            }
            onClick={closeMenu}
          >
            Resources
          </NavLink>
          <NavLink
            to="contact"
            className={({isActive}) =>
              `${styles.navLink} ${isActive ? styles.activeLink : ''}`
            }
            onClick={closeMenu}
          >
            Contact
          </NavLink>
        </nav>

        {/* Hamburger Menu Button */}
        <button
          className={`${styles.hamburger} ${isMenuOpen ? styles.active : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && <div className={styles.overlay} onClick={closeMenu} />}
      </div>
    </header>
  );
};

export default Navbar;
