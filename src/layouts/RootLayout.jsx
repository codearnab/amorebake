import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/navbar/Navbar';
import Footer from '../components/footer/Footer';
import { ReservationProvider } from '../context/ReservationContext';

export const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export const RootLayout = ({ children }) => {
  return (
    <ReservationProvider>
      <ScrollToTop />
      <div className="d-flex flex-column min-vh-100 bg-dark text-white">
        <Navbar />
        {/* Main Content Area */}
        <main id="main-content" tabIndex="-1" className="flex-grow-1" style={{ paddingTop: 'var(--header-height)' }}>
          {children}
        </main>
        <Footer />
      </div>
    </ReservationProvider>
  );
};

export default RootLayout;
