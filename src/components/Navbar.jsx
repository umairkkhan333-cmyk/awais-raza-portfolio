
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Services", href: "#services" },
    { name: "Reviews", href: "#reviews" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <a href="#home" className="navbar-brand" onClick={closeMenu}>
        <span className="brand-monogram">AR.</span>

        <span className="brand-details">
          <strong>AWAIS RAZA</strong>
          <small>DIGITAL MEDIA PROFESSIONAL</small>
        </span>
      </a>

      <button
        className="mobile-menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={23} /> : <Menu size={23} />}
      </button>

      <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={closeMenu}
          >
            {link.name}
          </a>
        ))}

        <a
          href="#contact"
          className="nav-hire-button"
          onClick={closeMenu}
        >
          Hire Me <ArrowUpRight size={15} />
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
