import { Link, useSearchParams } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import services from "../data/services.js";

export default function ServicesPage() {
  const [searchParams] = useSearchParams();
  const searchTerm = (searchParams.get("search") ?? "").trim().toLowerCase();
  const filteredServices = services.filter((service) =>
    `${service.title} ${service.description} ${service.link}`
      .toLowerCase()
      .includes(searchTerm),
  );

  return (
    <section
      className="services section-pad"
      id="services"
      data-testid="services-page"
    >
      <div className="container">
        <div className="services__top">
          <SectionHeading
            eyebrow="What we do"
            title={<>Technology that works <span>for you.</span></>}
            description="The essentials for a resilient business, brought together by one team that knows your name."
          />
          <Link className="text-link services__all" to="/contact" data-testid="services-contact-link">
            Talk through your needs <Icon name="arrowUpRight" size={16} />
          </Link>
        </div>
        <div className="service-grid" data-testid="service-list">
          {filteredServices.map((service, index) => {
            const testId = service.title
              .toLowerCase()
              .replaceAll("&", "and")
              .replaceAll(/\s+/g, "-");

            return (
              <article
                className="service-card"
                key={service.title}
                data-testid={`service-card-${testId}`}
              >
                <div className="service-card__top">
                  <span className="service-icon">
                    <Icon name={service.icon} size={22} />
                  </span>
                  <span className="service-card__number">0{index + 1}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link
                  className="service-card__link"
                  data-testid={`service-contact-${testId}`}
                  to="/contact"
                >
                  {service.link} <Icon name="arrowUpRight" size={16} />
                </Link>
              </article>
            );
          })}
          {filteredServices.length === 0 && (
            <p
              className="service-search-empty"
              role="status"
              data-testid="service-search-empty"
            >
              No services match &ldquo;{searchParams.get("search")}&rdquo;.
              Try another search.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
