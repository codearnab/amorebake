import React from 'react';
import { FaInstagram, FaTwitter, FaFacebook } from 'react-icons/fa';

export const ChefCard = ({ chef }) => {
  const { name, role, bio, specialty, signatureDish, image, socials } = chef;

  return (
    <article className="card premium-card h-100 d-flex flex-column text-center">
      <div className="overflow-hidden img-lazy-wrapper" style={{ height: '320px' }}>
        <img
          src={image}
          alt={name}
          className="card-img-top w-100 h-100 object-fit-cover transition-transform"
          loading="lazy"
          style={{ transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        />
      </div>
      <div className="card-body p-4 d-flex flex-column">
        <span className="text-gold text-uppercase fw-semibold mb-1" style={{ fontSize: '0.8rem', letterSpacing: '0.1em' }}>
          {role}
        </span>
        <h3 className="h4 font-serif text-white mb-3" style={{ fontSize: '1.5rem' }}>
          {name}
        </h3>
        <p className="card-text text-muted flex-grow-1 mb-4" style={{ fontSize: '0.9rem' }}>
          {bio}
        </p>
        <div className="mb-4 bg-dark py-2 px-3 border border-secondary" style={{ fontSize: '0.85rem' }}>
          <span className="text-muted d-block small text-uppercase">Signature Dish</span>
          <span className="text-white font-serif fw-bold">{signatureDish}</span>
        </div>
        <div className="d-flex justify-content-center gap-3">
          <a href={socials.instagram} target="_blank" rel="noopener noreferrer" className="text-muted hover-gold" aria-label={`${name}'s Instagram`}>
            <FaInstagram size={20} />
          </a>
          <a href={socials.twitter} target="_blank" rel="noopener noreferrer" className="text-muted hover-gold" aria-label={`${name}'s Twitter`}>
            <FaTwitter size={20} />
          </a>
          <a href={socials.facebook} target="_blank" rel="noopener noreferrer" className="text-muted hover-gold" aria-label={`${name}'s Facebook`}>
            <FaFacebook size={20} />
          </a>
        </div>
      </div>
    </article>
  );
};

export default ChefCard;
