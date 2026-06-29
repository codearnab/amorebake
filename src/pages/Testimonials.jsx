import React, { useState } from 'react';
import SectionHeader from '../components/section/SectionHeader';
import ReviewCard from '../components/cards/ReviewCard';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import { useForm } from '../hooks/useForm';
import { reviews as initialReviews, reviewStats } from '../data/reviews';
import { FaStar, FaPen } from 'react-icons/fa';

const validateReviewForm = (values) => {
  const errors = {};
  if (!values.name || values.name.trim() === '') {
    errors.name = 'Name is required';
  }
  if (!values.role || values.role.trim() === '') {
    errors.role = 'Role / Occupation is required';
  }
  if (!values.rating) {
    errors.rating = 'Please select a rating';
  }
  if (!values.review || values.review.trim() === '') {
    errors.review = 'Review message is required';
  } else if (values.review.length < 10) {
    errors.review = 'Review must be at least 10 characters';
  }
  return errors;
};

export const Testimonials = () => {
  const [reviewsList, setReviewsList] = useState(initialReviews);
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
    role: '',
    rating: '',
    review: ''
  }, validateReviewForm);

  const handleReviewSubmit = (formValues) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newReview = {
          id: reviewsList.length + 1,
          name: formValues.name,
          role: formValues.role,
          rating: Number(formValues.rating),
          review: formValues.review,
          date: 'Just now',
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150' // Placeholder avatar
        };
        setReviewsList((prev) => [newReview, ...prev]);
        setSuccess(true);
        resetForm();
        resolve(true);
      }, 1000);
    });
  };

  const ratingOptions = [
    { value: '5', label: '5 Stars (Exceptional)' },
    { value: '4', label: '4 Stars (Very Good)' },
    { value: '3', label: '3 Stars (Average)' },
    { value: '2', label: '2 Stars (Below Average)' },
    { value: '1', label: '1 Star (Poor)' }
  ];

  return (
    <div className="testimonials-page bg-dark pb-5">
      {/* Page Banner */}
      <header
        className="page-banner"
        style={{
          backgroundImage: 'linear-gradient(rgba(15, 17, 21, 0.75), rgba(15, 17, 21, 0.85)), url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200")'
        }}
      >
        <div className="page-banner-content text-center">
          <span className="text-gold text-uppercase fw-semibold tracking-widest d-block mb-2" style={{ letterSpacing: '0.2em', fontSize: '0.85rem' }}>Guest Opinions</span>
          <h1 className="display-4 font-serif text-white fw-bold mb-0">Patron Chronicles</h1>
        </div>
      </header>

      {/* Stats Dashboard */}
      <section className="py-5 bg-black border-bottom border-secondary">
        <div className="container py-3">
          <div className="row g-4 align-items-center">
            <div className="col-12 col-md-4 text-center">
              <span className="text-muted d-block small mb-1">AVERAGE PATRON RATING</span>
              <span className="display-3 text-gold font-serif fw-bold d-block mb-2">
                {reviewStats.averageRating}
              </span>
              <div className="d-flex justify-content-center gap-1 text-gold mb-2">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} size={18} />
                ))}
              </div>
              <span className="text-muted small">Based on {reviewStats.totalReviews} verified dining reviews</span>
            </div>

            <div className="col-12 col-md-8">
              <h3 className="h6 text-muted text-uppercase mb-3">Rating Distribution</h3>
              <div className="d-flex flex-column gap-2">
                {reviewStats.distribution.map((dist) => (
                  <div key={dist.stars} className="d-flex align-items-center gap-3">
                    <span className="small text-muted" style={{ width: '50px' }}>{dist.stars} Stars</span>
                    <div className="progress flex-grow-1 bg-dark rounded-0" style={{ height: '8px' }}>
                      <div
                        className="progress-bar bg-gold"
                        role="progressbar"
                        style={{ width: `${dist.percentage}%` }}
                        aria-valuenow={dist.percentage}
                        aria-valuemin="0"
                        aria-valuemax="100"
                        aria-label={`${dist.stars} star reviews: ${dist.percentage}%`}
                      />
                    </div>
                    <span className="small text-muted" style={{ width: '40px' }}>{dist.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid of Reviews and Review Submission Form */}
      <section className="py-5">
        <div className="container">
          <div className="row g-5">
            {/* Reviews List */}
            <main className="col-12 col-lg-7">
              <SectionHeader
                title="Verified Culinary Appraisals"
                subtitle="Chronicles Feed"
                align="left"
              />
              <div className="row g-4">
                {reviewsList.map((rev) => (
                  <div key={rev.id} className="col-12">
                    <ReviewCard review={rev} />
                  </div>
                ))}
              </div>
            </main>

            {/* Guest Book Form */}
            <aside className="col-12 col-lg-5">
              <div className="glass-panel p-4 p-md-5 sticky-top" style={{ top: '100px', zIndex: 10 }}>
                {success ? (
                  <div className="text-center py-4 text-white fade-in-up">
                    <FaCheckCircle className="text-success mb-3" size={48} />
                    <h3 className="font-serif text-success mb-2">Chronicle Saved</h3>
                    <p className="text-muted small mb-4">Your dining chronicle has been recorded and listed. Thank you for your feedback.</p>
                    <Button onClick={() => setSuccess(false)} variant="gold-outline" className="px-4 py-2">
                      Submit Another Review
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(handleReviewSubmit)} noValidate>
                    <h3 className="h4 font-serif text-gold mb-3 d-flex align-items-center gap-2">
                      <FaPen size={18} /> Add Your Chronicle
                    </h3>
                    <p className="text-muted small mb-4">Share your dining experience at Independent Bengal with the culinary community.</p>

                    <Input
                      label="Full Name"
                      id="rev-name"
                      name="name"
                      value={values.name}
                      onChange={handleChange}
                      error={errors.name}
                      placeholder="E.g. Satyajit Ray"
                      required
                      disabled={isSubmitting}
                    />

                    <Input
                      label="Your Designation / Role"
                      id="rev-role"
                      name="role"
                      value={values.role}
                      onChange={handleChange}
                      error={errors.role}
                      placeholder="E.g. Food Lover / Artist"
                      required
                      disabled={isSubmitting}
                    />

                    <Select
                      label="Your Rating Score"
                      id="rev-rating"
                      name="rating"
                      value={values.rating}
                      onChange={handleChange}
                      error={errors.rating}
                      options={ratingOptions}
                      placeholder="Select Star Rating"
                      required
                      disabled={isSubmitting}
                    />

                    <div className="mb-4">
                      <label htmlFor="rev-message" className="form-label-premium">Review Message <span className="text-danger">*</span></label>
                      <textarea
                        id="rev-message"
                        name="review"
                        value={values.review}
                        onChange={handleChange}
                        rows="4"
                        className={`form-control-premium w-100 ${errors.review ? 'border-danger' : ''}`}
                        placeholder="Write details about the food preparation, textures, service and ambience..."
                        required
                        disabled={isSubmitting}
                      />
                      {errors.review && (
                        <div className="text-danger mt-1 small" style={{ fontSize: '0.8rem' }}>
                          {errors.review}
                        </div>
                      )}
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      variant="gold"
                      className="w-100 py-3 text-uppercase font-serif"
                    >
                      {isSubmitting ? 'Recording Chronicle...' : 'Record Chronicle'}
                    </Button>
                  </form>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
