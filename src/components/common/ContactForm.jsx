import React, { useState } from 'react';
import { useForm } from '../../hooks/useForm';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';

const validateContact = (values) => {
  const errors = {};

  if (!values.name || values.name.trim() === '') {
    errors.name = 'Full name is required';
  }

  if (!values.email) {
    errors.email = 'Email address is required';
  } else if (!/\S+@\S+\.\S+/.test(values.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!values.subject) {
    errors.subject = 'Subject selection is required';
  }

  if (!values.message || values.message.trim() === '') {
    errors.message = 'Please enter a message';
  } else if (values.message.length < 15) {
    errors.message = 'Message must be at least 15 characters long';
  }

  return errors;
};

export const ContactForm = () => {
  const [success, setSuccess] = useState(false);

  const {
    values,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    resetForm
  } = useForm({
    name: '',
    email: '',
    subject: '',
    message: ''
  }, validateContact);

  const handleContactSubmit = (formValues) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setSuccess(true);
        resetForm();
        resolve(true);
      }, 1500);
    });
  };

  const subjectOptions = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'private-events', label: 'Private Dining & Special Events' },
    { value: 'catering', label: 'Artisanal Catering Services' },
    { value: 'feedback', label: 'Guest Feedback' }
  ];

  return (
    <div className="glass-panel p-4 p-md-5">
      {success ? (
        <div className="text-center p-4 border border-success bg-success bg-opacity-10 text-white fade-in-up">
          <h3 className="font-serif text-success mb-2">Message Dispatched</h3>
          <p className="mb-3 opacity-90">Thank you for reaching out. A guest relation representative from Independent Bengal will connect with you within 24 hours.</p>
          <Button onClick={() => setSuccess(false)} variant="gold-outline" className="px-4 py-2">
            Send Another Message
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(handleContactSubmit)} noValidate>
          <h3 className="h4 font-serif text-gold mb-4" style={{ fontSize: '1.6rem' }}>Inquiry Portal</h3>
          
          <Input
            label="Full Name"
            id="contact-name"
            name="name"
            value={values.name}
            onChange={handleChange}
            error={errors.name}
            placeholder="E.g. Rabindranath Tagore"
            required
            disabled={isSubmitting}
          />

          <Input
            label="Email Address"
            id="contact-email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            error={errors.email}
            placeholder="E.g. tagore@heritage.com"
            required
            disabled={isSubmitting}
          />

          <Select
            label="Department / Inquiry Type"
            id="contact-subject"
            name="subject"
            value={values.subject}
            onChange={handleChange}
            error={errors.subject}
            options={subjectOptions}
            placeholder="Select Subject"
            required
            disabled={isSubmitting}
          />

          <div className="mb-4">
            <label htmlFor="contact-message" className="form-label-premium">Your Message <span className="text-danger">*</span></label>
            <textarea
              id="contact-message"
              name="message"
              value={values.message}
              onChange={handleChange}
              rows="4"
              className={`form-control-premium w-100 ${errors.message ? 'border-danger' : ''}`}
              placeholder="Tell us how we can curate your experience..."
              required
              disabled={isSubmitting}
            />
            {errors.message && (
              <div className="text-danger mt-1 small" style={{ fontSize: '0.8rem' }}>
                {errors.message}
              </div>
            )}
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            variant="gold"
            className="w-100 py-3"
            aria-label="Submit Contact Inquiry"
          >
            {isSubmitting ? 'Dispatching Message...' : 'Dispatch Message'}
          </Button>
        </form>
      )}
    </div>
  );
};

export default ContactForm;
