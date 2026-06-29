import React, { useState } from 'react';
import { useForm } from '../../hooks/useForm';
import Input from '../ui/Input';
import Button from '../ui/Button';

const validateNewsletter = (values) => {
  const errors = {};
  if (!values.email) {
    errors.email = 'Email address is required';
  } else if (!/\S+@\S+\.\S+/.test(values.email)) {
    errors.email = 'Please enter a valid email address';
  }
  return errors;
};

export const NewsletterForm = () => {
  const [success, setSuccess] = useState(false);

  const {
    values,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    resetForm
  } = useForm({ email: '' }, validateNewsletter);

  const handleSubscribeSubmit = (formValues) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setSuccess(true);
        resetForm();
        resolve(true);
      }, 1200);
    });
  };

  return (
    <div className="w-100" style={{ maxWidth: '500px', margin: '0 auto' }}>
      {success ? (
        <div className="text-center p-3 border border-success bg-success bg-opacity-10 text-white fade-in-up">
          <h4 className="font-serif text-success mb-1">Welcome to the Inner Circle</h4>
          <p className="small mb-0 opacity-75">You have successfully subscribed to the Independent Bengal culinary journal.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit(handleSubscribeSubmit)} noValidate>
          <div className="d-flex flex-column flex-sm-row gap-2 align-items-start">
            <div className="flex-grow-1 w-100">
              <Input
                id="newsletter-email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                error={errors.email}
                placeholder="Enter your email address"
                disabled={isSubmitting}
                className="mb-0"
                aria-label="Newsletter email address"
              />
            </div>
            <Button
              type="submit"
              disabled={isSubmitting}
              variant="gold"
              className="py-3 px-4 w-100 w-sm-auto"
              style={{ minWidth: '140px', marginTop: errors.email ? '0' : '0' }}
            >
              {isSubmitting ? 'Subscribing...' : 'Subscribe'}
            </Button>
          </div>
          <p className="text-muted mt-2 text-center text-sm-start" style={{ fontSize: '0.75rem' }}>
            We respect your privacy. Unsubscribe at any time.
          </p>
        </form>
      )}
    </div>
  );
};

export default NewsletterForm;
