import { Link } from "react-router-dom";

const sections = [
  ["Overview", "/overview", "overview"],
  ["Network", "/network", "network"],
  ["Security", "/security", "security"],
  ["Backup", "/backup", "backup"],
];

export default function InfrastructurePanel() {
  return (
    <div className="about-visual__panel" data-testid="infrastructure-panel">
      <div className="panel__header">
        <span />
        <span />
        <span />
        <b>YOUR INFRASTRUCTURE</b>
      </div>
      <div className="panel__content">
        <nav className="panel__side" aria-label="Infrastructure pages">
          {sections.map(([label, to, testId]) => (
            <Link
              key={to}
              className="panel__tab"
              to={to}
              data-testid={`infrastructure-link-${testId}`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="panel__main">
          <div className="panel__title">Everything, in good hands.</div>
          <div className="panel__graph">
            <span className="graph__label">
              INFRASTRUCTURE SERVICES <b>All in one place</b>
            </span>
            <div className="graph__bars" aria-hidden="true">
              {Array.from({ length: 16 }, (_, index) => (
                <i key={index} />
              ))}
            </div>
          </div>
          <div className="panel__metrics">
            <span><i /> Cloud <b>Solutions</b></span>
            <span><i /> Backup <b>Recovery</b></span>
            <span><i /> Network <b>Connectivity</b></span>
          </div>
          <p className="panel__detail">
            Explore the services that keep your business moving.
          </p>
        </div>
      </div>
    </div>
  );
}
