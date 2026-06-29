import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const menuRef = useRef(null);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    closeMenu();
  }, [location]);

  // Handle ESC key to close mobile menu
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeMenu();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/menu', label: 'Menu' },
    { path: '/chefs', label: 'Chefs' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/testimonials', label: 'Reviews' },
    { path: '/blog', label: 'Blog' },
    { path: '/faq', label: 'FAQ' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top transition-smooth ${
        isScrolled ? 'glass-panel shadow-premium py-2.5' : 'bg-transparent py-4'
      }`}
      style={{
        zIndex: 1000,
        height: 'var(--header-height)',
        transition: 'all 0.3s ease',
        borderBottom: isScrolled ? 'var(--border-gold-light)' : '1px solid rgba(255,255,255,0.03)'
      }}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container d-flex justify-content-between align-items-center">
        {/* Brand Logo */}
        <Link
          to="/"
          className="navbar-brand font-serif d-flex flex-column text-decoration-none"
          style={{ letterSpacing: '0.15em' }}
          aria-label="Amore Bake Home"
        >
          <span className="h4 text-gold fw-bold mb-0" style={{ fontSize: '1.4rem' }}>AMORE</span>
          <span className="text-white-50 small text-uppercase" style={{ fontSize: '0.65rem', letterSpacing: '0.45em' }}>B A K E</span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="collapse navbar-collapse d-none d-lg-flex justify-content-center">
          <ul className="navbar-nav gap-4">
            {navLinks.map((link) => (
              <li key={link.path} className="nav-item">
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `nav-link text-uppercase fw-semibold position-relative px-1 ${
                      isActive ? 'text-gold' : 'text-white-50'
                    }`
                  }
                  style={{
                    fontSize: '0.8rem',
                    letterSpacing: '0.1em',
                    transition: 'var(--transition-fast)'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-primary)')}
                  onMouseLeave={(e) => {
                    const isAct = e.currentTarget.classList.contains('text-gold');
                    e.currentTarget.style.color = isAct ? 'var(--color-primary)' : 'rgba(255,255,255,0.5)';
                  }}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Button */}
        <div className="d-none d-lg-block">
          <Link to="/reservation" className="btn btn-gold-outline py-2 px-4 text-uppercase font-serif" style={{ fontSize: '0.8rem', letterSpacing: '0.1em' }} aria-label="Book a table now">
            Reserve Table
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler d-lg-none btn text-gold bg-transparent border-0"
          type="button"
          onClick={toggleMenu}
          aria-controls="mobile-nav-panel"
          aria-expanded={isOpen}
          aria-label="Toggle Navigation menu"
        >
          <FaBars size={24} />
        </button>
      </div>

      {/* Mobile Sliding Navigation Panel */}
      {isOpen && (
        <div
          id="mobile-nav-panel"
          className="position-fixed top-0 start-0 w-100 h-100 bg-black bg-opacity-95 d-flex flex-column align-items-center justify-content-center"
          style={{ zIndex: 1010 }}
          ref={menuRef}
        >
          <button
            className="position-absolute top-4 end-4 btn text-gold bg-transparent border-0"
            style={{ fontSize: '2rem', top: '20px', right: '30px' }}
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <FaTimes />
          </button>
          
          <ul className="list-unstyled text-center d-flex flex-column gap-4 w-100">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  onClick={closeMenu}
                  className="text-white text-decoration-none text-uppercase h3 font-serif hover-gold d-block py-2"
                  style={{ letterSpacing: '0.1em' }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-4">
              <Link
                to="/reservation"
                onClick={closeMenu}
                className="btn btn-gold px-5 py-3 text-uppercase font-serif w-75"
                style={{ letterSpacing: '0.1em' }}
              >
                Reserve Table
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
