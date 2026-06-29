import React from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaUser } from 'react-icons/fa';

export const BlogCard = ({ blog }) => {
  const { id, title, summary, date, category, readTime, author, image } = blog;

  return (
    <article className="card premium-card h-100 d-flex flex-column">
      <Link to={`/blog/${id}`} className="overflow-hidden img-lazy-wrapper d-block" style={{ height: '220px' }} aria-label={`Read article: ${title}`}>
        <img
          src={image}
          alt={title}
          className="card-img-top w-100 h-100 object-fit-cover transition-transform"
          loading="lazy"
          style={{ transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        />
      </Link>
      <div className="card-body p-4 d-flex flex-column">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <span className="badge bg-transparent text-gold border border-gold-light px-2.5 py-1 text-uppercase fw-semibold" style={{ fontSize: '0.65rem', letterSpacing: '0.08em' }}>
            {category}
          </span>
          <span className="text-muted small" style={{ fontSize: '0.75rem' }}>{readTime}</span>
        </div>
        <h3 className="h4 font-serif text-white mb-3" style={{ fontSize: '1.4rem', lineHeight: '1.3' }}>
          <Link to={`/blog/${id}`} className="text-decoration-none text-white hover-gold">
            {title}
          </Link>
        </h3>
        <p className="card-text text-muted flex-grow-1 mb-4" style={{ fontSize: '0.9rem', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {summary}
        </p>
        <hr className="border-secondary mt-auto mb-3" />
        <div className="d-flex justify-content-between align-items-center text-muted" style={{ fontSize: '0.8rem' }}>
          <span className="d-inline-flex align-items-center gap-1">
            <FaCalendarAlt className="text-gold me-1" /> {date}
          </span>
          <span className="d-inline-flex align-items-center gap-1">
            <FaUser className="text-gold me-1" /> {author.split(' ').pop()}
          </span>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
