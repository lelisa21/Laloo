import { useEffect, useRef, useState } from "react";

const NAV_ITEMS = [
  { label: "About", href: "/about", key: "about" },
  { label: "Work", href: "/projects", key: "projects" },
  { label: "Experience", href: "/experience", key: "experience" },
  { label: "Certs & writing", href: "/cert-blogs", key: "certBlogs" },
  { label: "Contact", href: "/#contact", key: "contact" },
];

function isActive(route, item) {
  if (item.key === "projects") return route?.name === "projects" || route?.name === "project";
  if (item.key === "contact") return false;
  return route?.name === item.key;
}

export default function SiteHeader({ navigate, theme, onToggleTheme, route }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth > 760) setMenuOpen(false);
    };
    const onPointerDown = (event) => {
      if (!menuOpen) return;
      if (navRef.current && !navRef.current.contains(event.target)) setMenuOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("resize", closeOnResize);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("resize", closeOnResize);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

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
    <header className="site-header">
      <div className="nahero">
        <nav ref={navRef}>
          <a className="logo" href="/" onClick={follow("/")} aria-label="Lelisa Hailu home">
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
            {NAV_ITEMS.map((item) => {
              const active = isActive(route, item);
              return (
                <li key={item.key}>
                  <a href={item.href} onClick={follow(item.href)} aria-current={active ? "page" : undefined} className={active ? "nav-active" : undefined}>
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li className="nav-theme-item">
              <button
                className="tg"
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
                aria-pressed={theme === "light"}
              >
                {theme === "light" ? "Dark mode" : "Light mode"}
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
