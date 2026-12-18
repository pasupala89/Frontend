import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink } from "react-router-dom";
import { closeMenu, toggleMenu } from "../store.js";
import Icon from "./Icon.jsx";

const navItems = [
  ["Home", "/", "nav-home"],
  ["About", "/about", "nav-about"],
  ["Services", "/services", "nav-services"],
  ["Contact", "/contact", "nav-contact"],
  ["Overview", "/overview", "nav-overview"],
  ["Network", "/network", "nav-network"],
  ["Security", "/security", "nav-security"],
  ["Backup", "/backup", "nav-backup"],
];

export default function SideNavigation() {
  const dispatch = useDispatch();
  const menuOpen = useSelector((state) => state.ui.menuOpen);

  function navigate() {
    dispatch(closeMenu());
  }

  return (
    <div className="side-navigation" data-testid="side-navigation">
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
  );
}
