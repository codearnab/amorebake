import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import SectionHeader from '../components/section/SectionHeader';
import ContactForm from '../components/common/ContactForm';

export const Contact = () => {
  return (
    <div className="contact-page bg-dark pb-5">
      {/* Page Banner */}
      <header
        className="page-banner"
        style={{
          backgroundImage: 'linear-gradient(rgba(15, 17, 21, 0.75), rgba(15, 17, 21, 0.85)), url("https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=1200")'
        }}
      >
        <div className="page-banner-content text-center">
          <span className="text-gold text-uppercase fw-semibold tracking-widest d-block mb-2" style={{ letterSpacing: '0.2em', fontSize: '0.85rem' }}>Connect</span>
          <h1 className="display-4 font-serif text-white fw-bold mb-0">Contact & Inquiries</h1>
        </div>
      </header>

      <section className="py-5">
        <div className="container py-4">
          <div className="row g-5">
            {/* Left: Contact Info details */}
            <div className="col-12 col-lg-5">
              <SectionHeader
                title="Establish Communication"
                subtitle="The Manor concierge"
                align="left"
              />
              <p className="text-muted mb-5" style={{ lineHeight: '1.8' }}>
                Whether you wish to reserve a special tasting table, plan a royal banquet in our Zamindar Hall, or discuss catering requirements, our concierge team is at your disposal.
              </p>

              <div className="d-flex flex-column gap-4 text-muted">
                {/* 1. Address */}
                <div className="d-flex gap-3 align-items-start">
                  <div className="text-gold mt-1 flex-shrink-0">
                    <FaMapMarkerAlt size={22} />
                  </div>
                  <div>
                    <h3 className="h6 text-white font-serif fw-bold mb-1">Our Location</h3>
                    <p className="mb-0">12 Roy Mansion, Park Street, Kolkata, West Bengal 700016</p>
                  </div>
                </div>

                {/* 2. Phone */}
                <div className="d-flex gap-3 align-items-start">
                  <div className="text-gold mt-1 flex-shrink-0">
                    <FaPhoneAlt size={20} />
                  </div>
                  <div>
                    <h3 className="h6 text-white font-serif fw-bold mb-1">Concierge Lines</h3>
                    <p className="mb-0">+91 33 2249 9000</p>
                    <p className="mb-0">+91 33 2249 9001</p>
                  </div>
                </div>

                {/* 3. Email */}
                <div className="d-flex gap-3 align-items-start">
                  <div className="text-gold mt-1 flex-shrink-0">
                    <FaEnvelope size={20} />
                  </div>
                  <div>
                    <h3 className="h6 text-white font-serif fw-bold mb-1">Electronic Mail</h3>
                    <p className="mb-0">concierge@independentbengal.com (Reservations)</p>
                    <p className="mb-0">events@independentbengal.com (Private Events)</p>
                  </div>
                </div>

                {/* 4. Hours */}
                <div className="d-flex gap-3 align-items-start">
                  <div className="text-gold mt-1 flex-shrink-0">
                    <FaClock size={20} />
                  </div>
                  <div>
                    <h3 className="h6 text-white font-serif fw-bold mb-1">Operating Hours</h3>
                    <p className="mb-1"><span className="text-white">Lunch:</span> Tue - Sun, 12:00 PM - 3:30 PM</p>
                    <p className="mb-1"><span className="text-white">Dinner:</span> Tue - Sun, 6:30 PM - 11:00 PM</p>
                    <p className="mb-0 text-danger fw-semibold">Closed on Mondays</p>
                  </div>
                </div>
              </div>

              {/* Styled map box */}
              <div className="border border-gold overflow-hidden mt-5 position-relative" style={{ height: '240px' }}>
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800"
                  alt="Manor Location map sketch"
                  className="w-100 h-100 object-fit-cover"
                  style={{ filter: 'grayscale(1) contrast(1.1) brightness(0.5)' }}
                  loading="lazy"
                />
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold position-absolute top-50 start-50 translate-middle py-2 px-3 text-uppercase font-serif small shadow-lg"
                  style={{ fontSize: '0.75rem' }}
                >
                  Open in Google Maps
                </a>
              </div>
            </div>

            {/* Right: Contact Form */}
            <main className="col-12 col-lg-7">
              <ContactForm />
            </main>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
