import React from 'react';
import { useForm } from '../../hooks/useForm';
import { useReservation } from '../../context/ReservationContext';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';

const validateReservation = (values) => {
  const errors = {};

  if (!values.name || values.name.trim() === '') {
    errors.name = 'Full name is required';
  }

  if (!values.email) {
    errors.email = 'Email address is required';
  } else if (!/\S+@\S+\.\S+/.test(values.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!values.phone) {
    errors.phone = 'Phone number is required';
  } else if (!/^[+]?[(]?[0-9]{3}[)]?[-s.]?[0-9]{3}[-s.]?[0-9]{4,6}$/im.test(values.phone)) {
    errors.phone = 'Please enter a valid phone number (minimum 10 digits)';
  }

  if (!values.date) {
    errors.date = 'Reservation date is required';
  } else {
    const selectedDate = new Date(values.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      errors.date = 'Reservation date cannot be in the past';
    }
  }

  if (!values.time) {
    errors.time = 'Preferred seating time is required';
  }

  if (!values.guests) {
    errors.guests = 'Number of guests is required';
  }

  if (!values.seating) {
    errors.seating = 'Please choose a seating area preference';
  }

  return errors;
};

export const ReservationForm = ({ successCallback }) => {
  const { createBooking } = useReservation();

  const {
    values,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit
  } = useForm({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '',
    seating: '',
    specialRequests: ''
  }, validateReservation);

  const handleBookingSubmit = (formValues) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const booking = createBooking(formValues);
        resolve(booking);
        if (successCallback) successCallback(booking);
      }, 1500); // Mock API latency
    });
  };

  const seatingOptions = [
    { value: 'zamindar-hall', label: 'Royal Zamindar Hall (Grand Indoors)' },
    { value: 'royal-courtyard', label: 'Royal Courtyard (Al Fresco Fountain view)' },
    { value: 'riverside-lounge', label: 'Riverside Lounge (Scenic Water views)' }
  ];

  const guestOptions = Array.from({ length: 10 }, (_, i) => ({
    value: String(i + 1),
    label: `${i + 1} ${i === 0 ? 'Guest' : 'Guests'}`
  }));

  const timeOptions = [
    { value: '12:00 PM', label: '12:00 PM (Lunch)' },
    { value: '1:00 PM', label: '1:00 PM (Lunch)' },
    { value: '2:00 PM', label: '2:00 PM (Lunch)' },
    { value: '6:30 PM', label: '6:30 PM (Dinner)' },
    { value: '7:30 PM', label: '7:30 PM (Dinner)' },
    { value: '8:30 PM', label: '8:30 PM (Dinner)' },
    { value: '9:30 PM', label: '9:30 PM (Dinner)' }
  ];

  return (
    <form onSubmit={handleSubmit(handleBookingSubmit)} className="p-4 p-md-5 glass-panel" noValidate>
      <h3 className="h3 font-serif text-gold text-center mb-4" style={{ fontSize: '1.8rem' }}>Secure A Table</h3>
      
      <div className="row">
        <div className="col-12 col-md-6">
          <Input
            label="Full Name"
            id="name"
            name="name"
            value={values.name}
            onChange={handleChange}
            error={errors.name}
            placeholder="E.g. Rabindranath Tagore"
            required
            disabled={isSubmitting}
          />
        </div>
        <div className="col-12 col-md-6">
          <Input
            label="Email Address"
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            error={errors.email}
            placeholder="E.g. tagore@heritage.com"
            required
            disabled={isSubmitting}
          />
        </div>
      </div>

      <div className="row">
        <div className="col-12 col-md-6">
          <Input
            label="Phone Number"
            id="phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={handleChange}
            error={errors.phone}
            placeholder="E.g. +91 98765 43210"
            required
            disabled={isSubmitting}
          />
        </div>
        <div className="col-12 col-md-6">
          <Input
            label="Reservation Date"
            id="date"
            name="date"
            type="date"
            value={values.date}
            onChange={handleChange}
            error={errors.date}
            required
            disabled={isSubmitting}
          />
        </div>
      </div>

      <div className="row">
        <div className="col-12 col-md-4">
          <Select
            label="Time Slot"
            id="time"
            name="time"
            value={values.time}
            onChange={handleChange}
            error={errors.time}
            options={timeOptions}
            placeholder="Choose Time"
            required
            disabled={isSubmitting}
          />
        </div>
        <div className="col-12 col-md-4">
          <Select
            label="Guests count"
            id="guests"
            name="guests"
            value={values.guests}
            onChange={handleChange}
            error={errors.guests}
            options={guestOptions}
            placeholder="Choose Guests"
            required
            disabled={isSubmitting}
          />
        </div>
        <div className="col-12 col-md-4">
          <Select
            label="Seating Preference"
            id="seating"
            name="seating"
            value={values.seating}
            onChange={handleChange}
            error={errors.seating}
            options={seatingOptions}
            placeholder="Choose Seating"
            required
            disabled={isSubmitting}
          />
        </div>
      </div>

      <div className="mb-4">
        <label htmlFor="specialRequests" className="form-label-premium">Special Requests / Dietary Notes</label>
        <textarea
          id="specialRequests"
          name="specialRequests"
          value={values.specialRequests}
          onChange={handleChange}
          rows="3"
          className="form-control-premium w-100"
          placeholder="E.g. Anniversary celebration, food allergies, wheelchair access..."
          disabled={isSubmitting}
        />
      </div>

      <div className="text-center mt-4">
        <Button
          type="submit"
          disabled={isSubmitting}
          variant="gold"
          className="px-5 w-100 py-3"
          aria-label="Confirm Table Booking"
        >
          {isSubmitting ? 'Verifying Table Availability...' : 'Confirm Table Booking'}
        </Button>
      </div>
    </form>
  );
};

export default ReservationForm;
