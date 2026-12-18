import { Link } from "react-router-dom";

export default function Brand({ footer = false }) {
  return (
    <Link
      className={`brand${footer ? " brand--footer" : ""}`}
      to="/"
      aria-label="Babu Data Center home"
      data-testid={footer ? "footer-brand" : "header-brand"}
    >
      <span className="brand__mark" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
      <span className="brand__name">
        BABU<span>DATA CENTER</span>
      </span>
    </Link>
  );
}
