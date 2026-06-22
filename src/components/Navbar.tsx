import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Our Home", path: "/" },
    { name: "Our Album", path: "/gallery" },
    { name: "Our Playlist", path: "/songs" },
    { name: "Our Letter", path: "/letter" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-white/65 backdrop-blur-md border-b border-white/40 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <NavLink
          id="nav-logo"
          to="/"
          className="flex items-center gap-2 text-xl font-bold tracking-tight text-mauve hover:text-brand-rose transition-colors"
        >
          <span>OUR BAE</span>
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
          </motion.span>
        </NavLink>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <NavLink
              key={link.path}
              id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
              to={link.path}
              className={({ isActive }) =>
                `relative py-2 text-sm font-semibold tracking-wide transition-colors duration-200 cursor-pointer ${isActive
                  ? "text-brand-rose font-bold"
                  : "text-mauve/70 hover:text-brand-rose"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-rose rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Hamburger Toggler */}
        <button
          id="mobile-nav-toggle"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-mauve/80 hover:text-brand-rose transition-colors cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-drawer"
            className="md:hidden border-t border-brand-rose/10 bg-white/95 backdrop-blur-lg overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="flex flex-col py-4 px-6 space-y-4">
              {links.map((link) => (
                <NavLink
                  key={link.path}
                  id={`nav-link-mobile-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `py-2 text-base font-semibold border-b border-slate-50/50 transition-colors ${isActive
                      ? "text-brand-rose border-brand-rose/20 pl-2 font-bold"
                      : "text-mauve/70 hover:text-brand-rose pl-0"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
