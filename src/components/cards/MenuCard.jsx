import React from 'react';
import { Link } from 'react-router-dom';
import Badge from '../ui/Badge';
import { FaClock } from 'react-icons/fa';

export const MenuCard = ({ item }) => {
  const { id, name, description, price, dietary, tags, image, prepTime } = item;

  return (
    <article className="card premium-card h-100 d-flex flex-column">
      <Link to={`/menu/${id}`} className="position-relative overflow-hidden img-lazy-wrapper d-block" style={{ height: '240px' }} aria-label={`View details of ${name}`}>
        <img
          src={image}
          alt={name}
          className="card-img-top w-100 h-100 object-fit-cover transition-transform"
          loading="lazy"
          style={{ transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        />
        <div className="position-absolute top-3 start-3 d-flex flex-wrap gap-2" style={{ top: '15px', left: '15px', zIndex: 2 }}>
          <Badge variant={dietary === 'Vegetarian' ? 'veg' : 'nonveg'}>{dietary}</Badge>
          {tags.map((tag) => (
            <Badge key={tag} variant={tag === 'Signature' || tag === "Chef's Special" ? 'signature' : 'default'}>
              {tag}
            </Badge>
          ))}
        </div>
      </Link>
      <div className="card-body d-flex flex-column p-4">
        <div className="d-flex justify-content-between align-items-baseline mb-2">
          <h3 className="h4 font-serif text-white mb-0" style={{ fontSize: '1.4rem' }}>
            <Link to={`/menu/${id}`} className="text-decoration-none text-white hover-gold">
              {name}
            </Link>
          </h3>
          <span className="text-gold fw-bold h5 font-serif mb-0">${price.toFixed(2)}</span>
        </div>
        <p className="card-text text-muted flex-grow-1" style={{ fontSize: '0.9rem', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {description}
        </p>
        <hr className="border-secondary my-3" />
        <div className="d-flex justify-content-between align-items-center">
          <span className="text-muted d-inline-flex align-items-center gap-1.5" style={{ fontSize: '0.8rem' }}>
            <FaClock className="text-gold me-1" /> {prepTime}
          </span>
          <Link to={`/menu/${id}`} className="text-gold fw-semibold text-decoration-none small text-uppercase hover-underline">
            View Details &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
};

export default MenuCard;
