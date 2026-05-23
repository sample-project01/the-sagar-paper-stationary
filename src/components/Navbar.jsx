import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FiMenu, FiX, FiMapPin, FiGrid } from 'react-icons/fi';
import { PiPaintBrushBroadDuotone } from 'react-icons/pi';

const navItems = [
  { to: '/', label: 'Home', icon: PiPaintBrushBroadDuotone },
  { to: '/catalog', label: 'Catalog', icon: FiGrid },
  { to: '/visit', label: 'Visit', icon: FiMapPin },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
      isActive
        ? 'bg-graphite text-canvas shadow-lg shadow-graphite/10'
        : 'text-graphite/75 hover:bg-white/80 hover:text-graphite'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-graphite/10 bg-canvas/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <NavLink to="/" className="group flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-graphite text-2xl text-amber-brush shadow-lg shadow-graphite/15 transition-transform group-hover:rotate-6">
            <PiPaintBrushBroadDuotone />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-black tracking-tight sm:text-lg">The Sagar</span>
            <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-teal-artist">Paper & Stationary</span>
          </span>
        </NavLink>

        <div className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.to} to={item.to} className={linkClass}>
                <Icon />
                {item.label}
              </NavLink>
            );
          })}
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          className="grid h-11 w-11 place-items-center rounded-full border border-graphite/10 bg-white/70 text-xl text-graphite md:hidden"
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-graphite/10 bg-canvas px-5 py-4 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink key={item.to} to={item.to} className={linkClass} onClick={() => setIsOpen(false)}>
                  <Icon />
                  {item.label}
                </NavLink>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
