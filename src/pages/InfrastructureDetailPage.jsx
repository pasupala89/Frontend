import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import SectionHeading from "../components/SectionHeading.jsx";

export default function InfrastructureDetailPage({ page, testId }) {
  return (
    <section
      className="infrastructure-page section-pad"
      data-testid={testId}
    >
      <div className="container">
        <div className="infrastructure-page__intro">
          <SectionHeading
            eyebrow={page.eyebrow}
            title={page.title}
            description={page.description}
          />
          <Link
            className="button button--primary"
            to="/contact"
            data-testid={`${testId}-contact-link`}
          >
            Talk to our team <Icon name="arrow" size={17} />
          </Link>
        </div>
        <div className="infrastructure-page__features">
          {page.features.map((feature, index) => (
            <article
              className="infrastructure-feature"
              key={feature.title}
              data-testid={`${testId}-feature-${index + 1}`}
            >
              <span className="infrastructure-feature__number">
                0{index + 1}
              </span>
              <h2>{feature.title}</h2>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
        <Link
          className="infrastructure-page__back"
          to="/overview"
          data-testid={`${testId}-overview-link`}
        >
          View infrastructure overview
          <Icon name="arrowUpRight" size={16} />
        </Link>
      </div>
    </section>
  );
}
