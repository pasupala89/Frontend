import { Link } from "react-router-dom";
import Brand from "./Brand.jsx";
import Icon from "./Icon.jsx";

export default function Footer() {
  return (
    <footer className="site-footer" data-testid="site-footer">
      <div className="container">
        <div className="footer__main">
          <div className="footer__brand">
            <Brand footer />
            <p>
              Thoughtful technology. Dependable people.
              <br />A partner for what comes next.
            </p>
          </div>
          <div className="footer__links">
            <div>
              <b>Explore</b>
              <Link to="/" data-testid="footer-home-link">Home</Link>
              <Link to="/about" data-testid="footer-about-link">About us</Link>
            </div>
            <div>
              <b>What we do</b>
              <Link to="/services">Cloud solutions</Link>
              <Link to="/services">Colocation</Link>
              <Link to="/services">Managed IT</Link>
            </div>
            <div>
              <b>Get in touch</b>
              <Link to="/contact" data-testid="footer-contact-link">Contact us</Link>
              <a href="mailto:hello@babudatacenter.com">Email our team</a>
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} Babu Data Center. All rights reserved.
          </span>
          <span>
            <Icon name="pin" size={14} /> Here for your business, wherever you
            are.
          </span>
        </div>
      </div>
    </footer>
  );
}
