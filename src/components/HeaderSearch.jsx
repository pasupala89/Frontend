import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import services from "../data/services.js";
import Icon from "./Icon.jsx";

export default function HeaderSearch() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const matchingServices = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    if (!searchTerm) return [];

    return services.filter((service) =>
      `${service.title} ${service.description} ${service.link}`
        .toLowerCase()
        .includes(searchTerm),
    );
  }, [query]);

  useEffect(() => {
    setQuery(new URLSearchParams(location.search).get("search") ?? "");
    setIsOpen(false);
  }, [location.search]);

  function handleSubmit(event) {
    event.preventDefault();
    const searchTerm = query.trim();
    if (!searchTerm) return;

    setIsOpen(false);
    navigate(`/services?search=${encodeURIComponent(searchTerm)}`);
  }

  return (
    <form
      className="header-search"
      role="search"
      onSubmit={handleSubmit}
      data-testid="header-search"
    >
      <label className="visually-hidden" htmlFor="header-search-input">
        Search services
      </label>
      <input
        id="header-search-input"
        type="search"
        value={query}
        placeholder="Search services"
        autoComplete="off"
        aria-label="Search services"
        aria-controls="header-search-results"
        aria-expanded={isOpen && query.trim().length > 0}
        data-testid="header-search-input"
        onChange={(event) => {
          setQuery(event.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setIsOpen(false);
        }}
      />
      <button
        type="submit"
        aria-label="Submit search"
        data-testid="header-search-submit"
      >
        <Icon name="search" size={17} />
      </button>
      {isOpen && query.trim() && (
        <div
          className="header-search__results"
          id="header-search-results"
          data-testid="header-search-results"
        >
          {matchingServices.length > 0 ? (
            matchingServices.map((service) => (
              <Link
                key={service.title}
                to={`/services?search=${encodeURIComponent(service.title)}`}
                data-testid={`search-result-${service.title
                  .toLowerCase()
                  .replaceAll("&", "and")
                  .replaceAll(/\s+/g, "-")}`}
                onClick={() => setIsOpen(false)}
              >
                <span>{service.title}</span>
                <Icon name="arrowUpRight" size={15} />
              </Link>
            ))
          ) : (
            <p role="status">No matching services. Press Enter to search.</p>
          )}
        </div>
      )}
    </form>
  );
}
