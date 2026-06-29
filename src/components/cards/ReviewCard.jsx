import React from 'react';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';

export const ReviewCard = ({ review }) => {
  const { name, role, review: text, rating, date, avatar } = review;

  return (
    <article className="card premium-card h-100 p-4 d-flex flex-column position-relative">
      <div className="position-absolute top-4 end-4 text-gold opacity-10" style={{ fontSize: '3rem', top: '10px', right: '20px' }}>
        <FaQuoteLeft />
      </div>
      <div className="d-flex gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <FaStar
            key={i}
            className={i < rating ? 'text-gold' : 'text-secondary'}
            size={16}
          />
        ))}
      </div>
      <blockquote className="blockquote flex-grow-1 mb-4">
        <p className="text-white-50" style={{ fontSize: '0.95rem', fontStyle: 'italic', lineHeight: '1.7' }}>
          "{text}"
        </p>
      </blockquote>
      <hr className="border-secondary mb-3 mt-auto" />
      <div className="d-flex align-items-center gap-3">
        <div className="img-lazy-wrapper rounded-circle" style={{ width: '50px', height: '50px' }}>
          <img
            src={avatar}
            alt={name}
            className="rounded-circle w-100 h-100 object-fit-cover"
            loading="lazy"
          />
        </div>
        <div>
          <h4 className="h6 text-white mb-0 font-serif fw-bold" style={{ fontSize: '1.05rem' }}>
            {name}
          </h4>
          <span className="text-gold" style={{ fontSize: '0.75rem', fontWeight: 500 }}>
            {role}
          </span>
          <span className="text-muted d-block" style={{ fontSize: '0.7rem' }}>
            {date}
          </span>
        </div>
      </div>
    </article>
  );
};

export default ReviewCard;
