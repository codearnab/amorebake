import React, { createContext, useContext, useState } from 'react';

const ReservationContext = createContext();

export const ReservationProvider = ({ children }) => {
  const [bookings, setBookings] = useState([]);
  const [currentBooking, setCurrentBooking] = useState(null);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const createBooking = (bookingData) => {
    const newBooking = {
      id: `RES-${Math.floor(100000 + Math.random() * 900000)}`,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
      ...bookingData
    };
    setBookings((prev) => [...prev, newBooking]);
    setCurrentBooking(newBooking);
    setIsConfirmed(true);
    return newBooking;
  };

  const clearBookingStatus = () => {
    setIsConfirmed(false);
    setCurrentBooking(null);
  };

  return (
    <ReservationContext.Provider value={{
      bookings,
      currentBooking,
      isConfirmed,
      createBooking,
      clearBookingStatus
    }}>
      {children}
    </ReservationContext.Provider>
  );
};

export const useReservation = () => {
  const context = useContext(ReservationContext);
  if (!context) {
    throw new Error('useReservation must be used within a ReservationProvider');
  }
  return context;
};
