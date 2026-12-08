import { useEffect, useState } from "react";

const NAV_ITEMS = [
  ["About", "/about"],
  ["Work", "/projects"],
  ["Experience", "/experience"],
  ["Blogs & Certifications", "/cert-blogs"],
  ["Contact", "/#contact"],
];

export default function SiteHeader({ navigate, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth > 760) setMenuOpen(false);
    };
    window.addEventListener("resize", closeOnResize);
    return () => window.removeEventListener("resize", closeOnResize);
  }, []);

  const follow = (to) => (event) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    )
      return;
    event.preventDefault();
    setMenuOpen(false);
    navigate(to);
  };

  return (
    <header>
      <div className="nahero">
        <nav className="">
          <a className="logo" href="/" onClick={follow("/")}>
            Lelisa
          </a>
          <button
            className="nav-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>
            <i aria-hidden="true" />
          </button>
          <ul id="primary-navigation" data-open={menuOpen ? "true" : "false"}>
            {NAV_ITEMS.map(([label, href]) => (
              <li key={label}>
                <a href={href} onClick={follow(href)}>
                  {label}
                </a>
              </li>
            ))}
            <button
              className="tg"
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            >
              Theme
            </button>
          </ul>
        </nav>
      </div>
    </header>
  );
}
