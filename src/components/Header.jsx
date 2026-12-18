import { useDispatch, useSelector } from "react-redux";
import { NavLink, Link } from "react-router-dom";
import { closeMenu, toggleMenu } from "../store.js";
import Brand from "./Brand.jsx";
import HeaderSearch from "./HeaderSearch.jsx";
import Icon from "./Icon.jsx";

const navItems = [
  ["Home", "/", "nav-home"],
  ["About", "/about", "nav-about"],
  ["Services", "/services", "nav-services"],
  ["Contact", "/contact", "nav-contact"],
];

export default function Header() {
  const dispatch = useDispatch();
  const menuOpen = useSelector((state) => state.ui.menuOpen);

  function navigate() {
    dispatch(closeMenu());
  }

  return (
    <header className="site-header" data-testid="site-header">
      <div className="container header__inner">
        <Brand />
        <HeaderSearch />
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          data-testid="mobile-menu-toggle"
          onClick={() => dispatch(toggleMenu())}
        >
          <Icon name={menuOpen ? "close" : "menu"} size={22} />
        </button>
        <nav
          id="main-navigation"
          className={`nav${menuOpen ? " nav--open" : ""}`}
          aria-label="Main navigation"
          data-testid="main-navigation"
        >
          {navItems.map(([label, to, testId]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={navigate}
              data-testid={testId}
            >
              {label}
            </NavLink>
          ))}
          <Link
            className="button button--nav"
            to="/contact"
            onClick={navigate}
            data-testid="nav-contact-cta"
          >
            Let&apos;s talk <Icon name="arrowUpRight" size={16} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
