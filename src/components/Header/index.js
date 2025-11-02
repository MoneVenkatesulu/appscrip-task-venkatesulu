import { NavLink } from "react-router-dom";

import "./index.css";

function Header() {
  return (
    <header className="header-container responsive-padding">
      <NavLink to="/" className="app-logo-link">
        <span className="app-logo">Product Listing Page</span>
      </NavLink>

      <nav className="header-nav-container">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `header-nav-link ${isActive ? "active" : ""}`
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/products"
          className={({ isActive }) =>
            `header-nav-link ${isActive ? "active" : ""}`
          }
        >
          Products
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
