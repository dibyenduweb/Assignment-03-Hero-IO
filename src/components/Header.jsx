import { useState } from "react";
import { Link, NavLink } from "react-router";
import logo from "../assets/images/logo.png";
import github from "../assets/images/25231.png";

function HeroLogo({ textClass = "text-gray-900" }) {
  return (
    <div className="flex items-center gap-2">
      <img src={logo} alt="logo" className="h-8 w-auto"/>
      <span className={`font-bold text-lg tracking-wider ${textClass}`}>HERO.IO</span>
    </div>
  );
}

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/apps", label: "Apps" },
  { to: "/installation", label: "Installation" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" onClick={() => setMenuOpen(false)}>
            <HeroLogo />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-purple-600 underline underline-offset-4 decoration-2"
                      : "text-gray-700 hover:text-purple-600"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Contribute Button */}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] hover:bg-fuchsia-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            <img src={github} alt="GitHub" className="w-4 h-4" />
            Contribute
          </a>

          {/* Mobile: hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <span className="text-2xl">✕</span>
            ) : (
              <span className="text-2xl">☰</span>
            )}
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 py-3 space-y-1">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-purple-50 text-purple-600"
                      : "text-gray-700 hover:bg-gray-50 hover:text-purple-600"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-purple-600 text-white text-sm font-semibold px-4 py-2 rounded-lg mx-3 mt-2"
            >
              <img src={github} alt="GitHub" className="w-4 h-4" />
              Contribute
            </a>
          </div>
        )}
      </div>
    </header>
  );
}