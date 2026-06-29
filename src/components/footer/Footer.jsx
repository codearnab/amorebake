import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaInstagram, FaTwitter, FaTripadvisor } from 'react-icons/fa';
import NewsletterForm from '../common/NewsletterForm';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white pt-5 mt-auto" style={{ borderTop: '2px solid var(--color-primary)' }} role="contentinfo" aria-label="Restaurant Footer">
      <div className="container py-5">
        <div className="row g-5">
          {/* Brand Info */}
          <div className="col-12 col-lg-4">
            <Link to="/" className="text-decoration-none d-block mb-3">
              <span className="h3 text-gold font-serif fw-bold mb-0 d-block" style={{ letterSpacing: '0.15em' }}>INDEPENDENT</span>
              <span className="text-white-50 small text-uppercase d-block" style={{ fontSize: '0.65rem', letterSpacing: '0.38em' }}>B E N G A L</span>
            </Link>
            <p className="text-muted mb-4" style={{ fontSize: '0.9rem', lineHeight: '1.7' }}>
              Celebrating the royal, traditional, and modern culinary narratives of Bengal. A Gastronomic journey through the timeless flavors of the Ganges Delta.
            </p>
            <div className="d-flex gap-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="btn btn-outline-light rounded-circle p-2.5 d-flex align-items-center justify-content-center" style={{ width: '38px', height: '38px' }} aria-label="Facebook">
                <FaFacebookF size={16} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="btn btn-outline-light rounded-circle p-2.5 d-flex align-items-center justify-content-center" style={{ width: '38px', height: '38px' }} aria-label="Instagram">
                <FaInstagram size={16} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="btn btn-outline-light rounded-circle p-2.5 d-flex align-items-center justify-content-center" style={{ width: '38px', height: '38px' }} aria-label="Twitter">
                <FaTwitter size={16} />
              </a>
              <a href="https://tripadvisor.com" target="_blank" rel="noopener noreferrer" className="btn btn-outline-light rounded-circle p-2.5 d-flex align-items-center justify-content-center" style={{ width: '38px', height: '38px' }} aria-label="Tripadvisor">
                <FaTripadvisor size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-12 col-md-4 col-lg-2">
            <h3 className="h5 text-gold font-serif mb-4" style={{ letterSpacing: '0.05em' }}>Explore</h3>
            <ul className="list-unstyled d-flex flex-column gap-2" style={{ fontSize: '0.9rem' }}>
              <li><Link to="/about" className="text-muted text-decoration-none hover-gold">Our Story</Link></li>
              <li><Link to="/menu" className="text-muted text-decoration-none hover-gold">The Menu</Link></li>
              <li><Link to="/chefs" className="text-muted text-decoration-none hover-gold">Our Chefs</Link></li>
              <li><Link to="/gallery" className="text-muted text-decoration-none hover-gold">Gallery</Link></li>
              <li><Link to="/blog" className="text-muted text-decoration-none hover-gold">Heritage Journal</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="col-12 col-md-4 col-lg-3">
            <h3 className="h5 text-gold font-serif mb-4" style={{ letterSpacing: '0.05em' }}>Heritage Manor</h3>
            <ul className="list-unstyled d-flex flex-column gap-3 text-muted" style={{ fontSize: '0.9rem' }}>
              <li className="d-flex align-items-start gap-2">
                <FaMapMarkerAlt className="text-gold mt-1 flex-shrink-0" />
                <span>12 Roy Mansion, Park Street, Kolkata, West Bengal 700016</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <FaPhoneAlt className="text-gold flex-shrink-0" />
                <span>+91 33 2249 9000</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <FaEnvelope className="text-gold flex-shrink-0" />
                <span>concierge@independentbengal.com</span>
              </li>
            </ul>
          </div>

          {/* Operating Hours */}
          <div className="col-12 col-md-4 col-lg-3">
            <h3 className="h5 text-gold font-serif mb-4" style={{ letterSpacing: '0.05em' }}>Dine With Us</h3>
            <div className="text-muted" style={{ fontSize: '0.9rem' }}>
              <div className="mb-3">
                <span className="fw-semibold text-white d-block">Lunch Service:</span>
                <span>Tuesday - Sunday: 12:00 PM - 3:30 PM</span>
              </div>
              <div className="mb-3">
                <span className="fw-semibold text-white d-block">Dinner Service:</span>
                <span>Tuesday - Sunday: 6:30 PM - 11:00 PM</span>
              </div>
              <span className="text-danger fw-semibold d-block" style={{ fontSize: '0.8rem' }}>Closed on Mondays</span>
            </div>
          </div>
        </div>

        <hr className="border-secondary my-5" />

        {/* Newsletter Signup Banner */}
        <div className="row align-items-center g-4 bg-dark bg-opacity-40 p-4 border border-secondary">
          <div className="col-12 col-md-6">
            <h4 className="font-serif text-white mb-1 h3" style={{ fontSize: '1.6rem' }}>Join the Culinary Guild</h4>
            <p className="text-muted mb-0 small">Receive exclusive invitations to tasting menus, seasonal launches, and historical essays.</p>
          </div>
          <div className="col-12 col-md-6">
            <NewsletterForm />
          </div>
        </div>

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mt-5 text-muted small">
          <span>&copy; {currentYear} Independent Bengal Restaurant. All rights reserved.</span>
          <div className="d-flex gap-3 mt-3 mt-md-0">
            <a href="#" className="text-muted text-decoration-none hover-gold">Privacy Policy</a>
            <a href="#" className="text-muted text-decoration-none hover-gold">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
