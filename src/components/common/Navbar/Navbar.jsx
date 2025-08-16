import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.logo}>React Assessment</div>
        <ul className={styles.navLinks}>
          <li>
            <NavLink
              to="/users"
              className={({ isActive }) =>
                isActive ? styles.activeLink : styles.link
              }
            >
              Users Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/products"
              className={({ isActive }) =>
                isActive ? styles.activeLink : styles.link
              }
            >
              E-Commerce
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
