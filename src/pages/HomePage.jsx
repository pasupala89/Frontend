import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";

function Hero() {
  return (
    <section className="hero" id="home" data-testid="home-page">
      <div className="container hero__layout">
        <div className="hero__copy">
          <div className="eyebrow">
            <span className="eyebrow__dot" />
            YOUR TECHNOLOGY. OUR COMMITMENT.
          </div>
          <h1>
            Infrastructure
            <br />
            you can <span>count on.</span>
          </h1>
          <p>
            The right technology partner makes everything feel simpler. We
            keep your systems secure, your data close, and your business moving
            forward.
          </p>
          <div className="hero__actions">
            <Link
              className="button button--primary"
              to="/services"
              data-testid="hero-services-link"
            >
              Discover our services <Icon name="arrow" size={18} />
            </Link>
            <Link className="text-link" to="/about" data-testid="hero-about-link">
              Get to know us <Icon name="arrowUpRight" size={16} />
            </Link>
          </div>
          <div className="hero__trust">
            <div className="trust__avatars" aria-hidden="true">
              <span>J</span>
              <span>M</span>
              <span>A</span>
              <span>+</span>
            </div>
            <p>
              A real team, ready to help
              <span>Technology support that feels personal.</span>
            </p>
          </div>
        </div>

        <div
          className="hero-art"
          aria-label="Illustration of secure data center infrastructure"
        >
          <div className="hero-art__glow" />
          <div className="orbit orbit--one" />
          <div className="orbit orbit--two" />
          <div className="orbit orbit--three" />
          <div className="hero-art__label">
            <span className="status-dot" /> SYSTEMS ONLINE
          </div>
          <div className="data-core">
            <div className="data-core__halo" />
            <div className="data-core__cube">
              <span className="cube__top" />
              <span className="cube__left" />
              <span className="cube__right" />
              <span className="cube__symbol">B</span>
            </div>
          </div>
          <div className="server-stack">
            <div className="server-unit"><span /><i /><i /><i /><b>01</b></div>
            <div className="server-unit"><span /><i /><i /><i /><b>02</b></div>
            <div className="server-unit"><span /><i /><i /><i /><b>03</b></div>
          </div>
          <div className="floating-card floating-card--secure">
            <span className="floating-card__icon">
              <Icon name="shield" size={18} />
            </span>
            <span>
              <b>Built-in security</b>
              <small>Protection at every layer</small>
            </span>
          </div>
          <div className="floating-card floating-card--uptime">
            <span className="uptime__icon">
              <Icon name="check" size={15} />
            </span>
            <span>
              <b>Always on</b>
              <small>Ready when you are</small>
            </span>
          </div>
          <span className="hero-art__spark hero-art__spark--one">✳</span>
          <span className="hero-art__spark hero-art__spark--two">✳</span>
        </div>
      </div>
    </section>
  );
}

function TrustStrip() {
  return (
    <section
      className="trust-strip"
      aria-label="Our commitments"
      data-testid="trust-strip"
    >
      <div className="container trust-strip__inner">
        <span><Icon name="check" size={17} /> People-first support</span>
        <span><Icon name="check" size={17} /> Security by design</span>
        <span><Icon name="check" size={17} /> Built to grow with you</span>
        <span><Icon name="check" size={17} /> Clear, honest advice</span>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
    </>
  );
}
