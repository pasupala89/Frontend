import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import SectionHeading from "../components/SectionHeading.jsx";

function AboutVisual() {
  return (
    <div className="about-visual" data-testid="about-visual">
      <div className="about-visual__grid" />
      <div className="about-visual__panel">
        <div className="panel__header">
          <span />
          <span />
          <span /> <b>YOUR INFRASTRUCTURE</b>
        </div>
        <div className="panel__content">
          <div className="panel__side">
            <span>OVERVIEW</span>
            <span>NETWORK</span>
            <span>SECURITY</span>
            <span>BACKUP</span>
          </div>
          <div className="panel__main">
            <div className="panel__title">Everything, in good hands.</div>
            <div className="panel__graph">
              <span className="graph__label">
                SYSTEM HEALTH <b>Excellent</b>
              </span>
              <div className="graph__bars">
                {Array.from({ length: 16 }, (_, index) => (
                  <i key={index} />
                ))}
              </div>
            </div>
            <div className="panel__metrics">
              <span><i /> Cloud <b>Connected</b></span>
              <span><i /> Backup <b>Protected</b></span>
              <span><i /> Network <b>Healthy</b></span>
            </div>
          </div>
        </div>
      </div>
      <div className="about-note">
        <span className="about-note__mark"><Icon name="check" size={18} /></span>
        <span>
          <b>Here when you need us.</b>
          <small>Real people. Real answers.</small>
        </span>
      </div>
      <span className="about-visual__caption">
        YOUR IT, WITHOUT THE HEADACHES.
      </span>
    </div>
  );
}

export default function AboutPage() {
  return (
    <section className="about section-pad" id="about" data-testid="about-page">
      <div className="container about__layout">
        <AboutVisual />
        <div className="about__copy">
          <SectionHeading
            eyebrow="A little about us"
            title={<>Good technology starts with <span>good people.</span></>}
            description="Babu Data Center is here to make technology feel less complicated. We listen first, make a plan that fits, and stick around to make sure it works."
          />
          <p className="about__detail">
            Whether you are moving to the cloud, protecting important files, or
            figuring out what comes next, our team brings steady support and
            straight answers—without the jargon.
          </p>
          <ul className="about__list">
            <li><span><Icon name="check" size={15} /></span> Solutions shaped around your business</li>
            <li><span><Icon name="check" size={15} /></span> A security-minded approach from day one</li>
            <li><span><Icon name="check" size={15} /></span> A partner you can actually get hold of</li>
          </ul>
          <Link
            className="button button--outline"
            to="/contact"
            data-testid="about-contact-link"
          >
            Meet your technology partner <Icon name="arrow" size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
