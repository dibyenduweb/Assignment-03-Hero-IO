import { Link } from "react-router";
import logo from "../assets/images/logo.png";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Product",
      links: [
        { name: "Home", to: "/" },
        { name: "Apps", to: "/apps" },
        { name: "Installation", to: "/installation" },
        { name: "Features", to: "/features" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Documentation", to: "/docs" },
        { name: "Support", to: "/support" },
        { name: "FAQ", to: "/faq" },
        { name: "Blog", to: "/blog" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About Us", to: "/about" },
        { name: "Contact", to: "/contact" },
        { name: "Careers", to: "/careers" },
        { name: "Press", to: "/press" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", to: "/privacy" },
        { name: "Terms of Service", to: "/terms" },
        { name: "Cookie Policy", to: "/cookies" },
        { name: "GDPR", to: "/gdpr" },
      ],
    },
  ];

  return (
    <footer className="bg-[#0d1b2a] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6">
        {/* Main Footer Content - Logo, Social, and Links */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 pb-10 border-b border-gray-700">
          {/* Brand Column - Logo + Description + Social */}
          <div className="lg:col-span-1 space-y-4">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="relative">
                <img
                  src={logo}
                  alt="Hero Logo"
                  className="h-8 w-auto sm:h-10 md:h-12 lg:h-10 object-contain"
                />
              </div>

              <span className="font-bold text-xl tracking-wider text-white">
                HERO.IO
              </span>
            </Link>

            <p className="text-sm text-gray-400 leading-relaxed">
              Empowering developers to build amazing applications with
              cutting-edge tools and technologies.
            </p>

            {/* Social Links - Moved here for better organization */}
            <div className="flex items-center gap-2 pt-2">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:border-purple-500 hover:bg-purple-600/20 hover:scale-110 transition-all"
                aria-label="Twitter"
              >
                <svg
                  className="w-4 h-4 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:border-purple-500 hover:bg-purple-600/20 hover:scale-110 transition-all"
                aria-label="LinkedIn"
              >
                <svg
                  className="w-4 h-4 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:border-purple-500 hover:bg-purple-600/20 hover:scale-110 transition-all"
                aria-label="Facebook"
              >
                <svg
                  className="w-4 h-4 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:border-purple-500 hover:bg-purple-600/20 hover:scale-110 transition-all"
                aria-label="GitHub"
              >
                <svg
                  className="w-4 h-4 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links Columns - Responsive grid */}
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-6">
            {footerLinks.map((column, index) => (
              <div key={index} className="space-y-3">
                <h3 className="font-semibold text-purple-400 text-sm uppercase tracking-wider">
                  {column.title}
                </h3>
                <ul className="space-y-2">
                  {column.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        to={link.to}
                        className="text-sm text-gray-400 hover:text-purple-400 hover:pl-1 transition-all block"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar - Copyright and Developer Credit */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 text-sm">
          <p className="text-gray-500 order-2 sm:order-1">
            Copyright © {currentYear} - All right reserved
          </p>

          <div className="flex items-center gap-2 order-1 sm:order-2">
            <span className="text-gray-500">Developed with</span>
            <span className="text-red-500 animate-pulse">❤️</span>
            <span className="text-gray-400">by</span>
            <a
              href="https://github.com/Dibyneud"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-1"
            >
              <span className="font-medium text-purple-400 group-hover:text-purple-300 transition-colors">
                Dibyneud Pramanik
              </span>
              <svg
                className="w-4 h-4 text-gray-500 group-hover:text-purple-400 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* Optional: Newsletter Signup (Uncomment if needed) */}
        {/* <div className="mt-8 pt-6 border-t border-gray-700">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-400">Subscribe to our newsletter for updates</p>
            <div className="flex w-full sm:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 bg-gray-800 text-white rounded-l-lg focus:outline-none focus:ring-1 focus:ring-purple-500 w-full sm:w-64"
              />
              <button className="px-4 py-2 bg-purple-600 text-white rounded-r-lg hover:bg-purple-700 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div> */}
      </div>
    </footer>
  );
}
