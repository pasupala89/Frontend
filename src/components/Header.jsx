import Brand from "./Brand.jsx";
import HeaderSearch from "./HeaderSearch.jsx";

export default function Header() {
  return (
    <header className="site-header" data-testid="site-header">
      <div className="container header__inner">
        <Brand />
        <HeaderSearch />
      </div>
    </header>
  );
}
