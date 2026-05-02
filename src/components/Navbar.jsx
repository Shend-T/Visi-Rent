import { NavLink } from "react-router-dom";
import "./Navbar.css";

import logo from "../assets/logo-white.png";
import { FaHome } from "react-icons/fa";
import { PiCarSimpleFill } from "react-icons/pi";

function Navbar() {
  return (
    <header className="vr-navbar">
      <div className="vr-navbar-inner">
        <NavLink to="/" className="vr-logo">
          <span className="vr-logo-mark">
            <img className="vr-logo-img" src={logo} alt="Rent A Car Kosovo" />
          </span>
          <span className="vr-logo-text">Visi-Rent</span>
        </NavLink>
        <nav className="vr-nav-links">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `vr-nav-link ${isActive ? " vr-nav-link-active" : ""}`
            }
          >
            <FaHome />
            Ballina
          </NavLink>
          {/* <NavLink
            to="/about"
            className={({ isActive }) =>
              `vr-nav-link${isActive ? " vr-nav-link-active" : ""}`
            }
          >
            Rreth Nesh
          </NavLink> */}
          <NavLink
            to="/veturat"
            className={({ isActive }) =>
              `vr-nav-link${isActive ? " vr-nav-link-active" : ""}`
            }
          >
            <PiCarSimpleFill />
            Makinat
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
