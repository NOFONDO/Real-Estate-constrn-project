import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/properties', label: 'Properties' },
  { to: '/projects', label: 'Projects' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur border-b border-stone-200' : 'bg-white'
      }`}
    >
      <div className="container-max flex items-center justify-between px-6 md:px-10 lg:px-16 h-20">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold text-forest-900">
          <span className="w-8 h-8 border-2 border-forest-800 flex items-center justify-center text-forest-800 text-sm rotate-45">
            <span className="-rotate-45">S</span>
          </span>
          SCHALOM
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium tracking-wide transition-colors ${
                  isActive ? 'text-forest-800' : 'text-stone-600 hover:text-forest-800'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/contact" className="hidden lg:inline-flex btn-primary text-sm">
          Start a Project <ArrowUpRight size={16} />
        </Link>

        <button
          className="lg:hidden text-forest-900"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-stone-200 bg-white px-6 py-6 flex flex-col gap-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `py-3 text-base font-medium border-b border-stone-100 ${
                  isActive ? 'text-forest-800' : 'text-stone-600'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn-primary mt-4 justify-center">
            Start a Project <ArrowUpRight size={16} />
          </Link>
        </div>
      )}
    </header>
  );
}
