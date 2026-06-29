import React from 'react';
import { useReservation } from '../context/ReservationContext';
import { FaCheckCircle, FaCalendarAlt, FaClock, FaUsers, FaChair, FaTicketAlt } from 'react-icons/fa';
import ReservationForm from '../components/common/ReservationForm';
import SectionHeader from '../components/section/SectionHeader';

export const Reservation = () => {
  const { currentBooking, isConfirmed, clearBookingStatus } = useReservation();

  const getSeatingName = (val) => {
    switch (val) {
      case 'zamindar-hall':
        return 'Royal Zamindar Hall (Grand Indoors)';
      case 'royal-courtyard':
        return 'Royal Courtyard (Al Fresco Fountain view)';
      case 'riverside-lounge':
        return 'Riverside Lounge (Scenic Water views)';
      default:
        return val;
    }
  };

  return (
    <div className="reservation-page bg-dark pb-5">
      {/* Page Banner */}
      <header
        className="page-banner"
        style={{
          backgroundImage: 'linear-gradient(rgba(15, 17, 21, 0.75), rgba(15, 17, 21, 0.85)), url("https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=1200")'
        }}
      >
        <div className="page-banner-content text-center">
          <span className="text-gold text-uppercase fw-semibold tracking-widest d-block mb-2" style={{ letterSpacing: '0.2em', fontSize: '0.85rem' }}>Reservations</span>
          <h1 className="display-4 font-serif text-white fw-bold mb-0">Secure a Dining Table</h1>
        </div>
      </header>

      <section className="py-5">
        <div className="container">
          <div className="row g-5 justify-content-center">
            {/* Booking Confirmation / Receipt view */}
            {isConfirmed && currentBooking ? (
              <div className="col-12 col-md-8 col-lg-6 fade-in-up">
                <div className="glass-panel p-4 p-md-5 text-center border-success" style={{ borderLeft: '4px solid var(--color-primary) !important' }}>
                  <FaCheckCircle className="text-success mb-3" size={60} />
                  <h2 className="font-serif text-white mb-2">Reservation Confirmed</h2>
                  <p className="text-muted mb-4">We are preparing to welcome you to the Heritage Manor.</p>
                  
                  {/* Reservation Ticket card */}
                  <div className="bg-black p-4 text-start border border-secondary mb-4 position-relative overflow-hidden">
                    <div className="position-absolute" style={{ top: '-10px', right: '-10px', fontSize: '5rem', opacity: 0.05, color: '#fff' }}>
                      <FaTicketAlt />
                    </div>
                    <h3 className="h6 text-gold text-uppercase fw-semibold mb-3 border-bottom border-secondary pb-2">Booking Receipt</h3>
                    
                    <div className="d-flex flex-column gap-3" style={{ fontSize: '0.9rem' }}>
                      <div className="d-flex justify-content-between">
                        <span className="text-muted">GUEST NAME</span>
                        <strong className="text-white">{currentBooking.name}</strong>
                      </div>
                      <div className="d-flex justify-content-between">
                        <span className="text-muted">BOOKING ID</span>
                        <strong className="text-gold font-serif">{currentBooking.id}</strong>
                      </div>
                      <div className="d-flex justify-content-between">
                        <span className="text-muted">DATE</span>
                        <strong className="text-white d-inline-flex align-items-center gap-1.5">
                          <FaCalendarAlt size={14} className="text-gold" /> {currentBooking.date}
                        </strong>
                      </div>
                      <div className="d-flex justify-content-between">
                        <span className="text-muted">TIME SLOT</span>
                        <strong className="text-white d-inline-flex align-items-center gap-1.5">
                          <FaClock size={14} className="text-gold" /> {currentBooking.time}
                        </strong>
                      </div>
                      <div className="d-flex justify-content-between">
                        <span className="text-muted">PARTY SIZE</span>
                        <strong className="text-white d-inline-flex align-items-center gap-1.5">
                          <FaUsers size={14} className="text-gold" /> {currentBooking.guests} {currentBooking.guests === '1' ? 'Guest' : 'Guests'}
                        </strong>
                      </div>
                      <div className="d-flex justify-content-between">
                        <span className="text-muted">SEATING AREA</span>
                        <strong className="text-white d-inline-flex align-items-center gap-1.5">
                          <FaChair size={14} className="text-gold" /> {getSeatingName(currentBooking.seating)}
                        </strong>
                      </div>
                      {currentBooking.specialRequests && (
                        <div className="border-top border-secondary pt-3 mt-1">
                          <span className="text-muted d-block mb-1">SPECIAL NOTES</span>
                          <p className="text-white-50 mb-0 small" style={{ fontStyle: 'italic' }}>"{currentBooking.specialRequests}"</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-muted small mb-4">A confirmation copy has been sent to <span className="text-white">{currentBooking.email}</span>.</p>
                  
                  <button onClick={clearBookingStatus} className="btn btn-gold px-4 py-3 font-serif text-uppercase w-100" style={{ fontSize: '0.8rem' }}>
                    Book Another Table
                  </button>
                </div>
              </div>
            ) : (
              // Booking Form Layout
              <>
                <div className="col-12 col-lg-7">
                  <ReservationForm />
                </div>
                
                {/* Right: Seating area guide */}
                <div className="col-12 col-lg-5">
                  <div className="glass-panel p-4 p-md-5 h-100">
                    <h3 className="h4 font-serif text-white mb-4">Dining Zones Guide</h3>
                    
                    <div className="d-flex flex-column gap-4">
                      <div className="border-bottom border-secondary pb-3">
                        <h4 className="h6 text-gold font-serif fw-bold mb-1">Royal Zamindar Hall (Grand Indoors)</h4>
                        <p className="text-muted small mb-0" style={{ lineHeight: '1.6' }}>
                          Our premium dining hall features high ceilings, crystal chandeliers, historical oil paintings, and live classical sitar melodies. Recommended for heritage dining.
                        </p>
                      </div>

                      <div className="border-bottom border-secondary pb-3">
                        <h4 className="h6 text-gold font-serif fw-bold mb-1">Royal Courtyard (Al Fresco)</h4>
                        <p className="text-muted small mb-0" style={{ lineHeight: '1.6' }}>
                          Dine around our central marble fountain under standard garden umbrellas and twinkling fairy lights. Recommended for romantic dinners.
                        </p>
                      </div>

                      <div>
                        <h4 className="h6 text-gold font-serif fw-bold mb-1">Riverside Lounge (Scenic Views)</h4>
                        <p className="text-muted small mb-0" style={{ lineHeight: '1.6' }}>
                          A cozy wooden deck facing the serene riverfront. Enjoy gentle breezes and premium signature beverages. Recommended for private gatherings.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Reservation;
