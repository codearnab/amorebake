import React, { useState } from 'react';
import { FaTimes, FaSearchPlus } from 'react-icons/fa';

const galleryItems = [
  { id: 1, category: 'Dishes', image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&q=80&w=800', title: 'Golden Chingri Malai Curry' },
  { id: 2, category: 'Ambiance', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800', title: 'The Royal Heritage Hall' },
  { id: 3, category: 'Dishes', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800', title: 'Slow-Cooked Kosha Mangsho' },
  { id: 4, category: 'Kitchen', image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=800', title: 'Artisanal Dessert Preparation' },
  { id: 5, category: 'Ambiance', image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=800', title: 'The Emerald Bar & Lounge' },
  { id: 6, category: 'Events', image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800', title: 'Private Heritage Banquets' },
  { id: 7, category: 'Dishes', image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800', title: 'Baked Mihidana with Rabri' },
  { id: 8, category: 'Kitchen', image: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=800', title: 'Chef Sourav in Action' }
];

export const GalleryGrid = ({ limit }) => {
  const [filter, setFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = ['All', 'Dishes', 'Ambiance', 'Events', 'Kitchen'];

  const filteredItems = filter === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === filter);

  const itemsToDisplay = limit ? filteredItems.slice(0, limit) : filteredItems;

  const handleOpenLightbox = (index) => {
    setLightboxIndex(index);
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === 0 ? itemsToDisplay.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === itemsToDisplay.length - 1 ? 0 : prev + 1));
  };

  return (
    <div>
      {/* Category Filter */}
      {!limit && (
        <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`btn px-4 py-2 text-uppercase fw-semibold rounded-0 ${
                filter === cat
                  ? 'btn-gold'
                  : 'btn-gold-outline border-transparent text-muted'
              }`}
              style={{
                fontSize: '0.8rem',
                letterSpacing: '0.1em',
                background: filter === cat ? 'var(--color-primary)' : 'rgba(255,255,255,0.03)',
                borderColor: filter === cat ? 'var(--color-primary)' : 'transparent',
                color: filter === cat ? 'var(--color-bg-dark)' : 'var(--color-text-light)'
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Grid */}
      <div className="row g-4">
        {itemsToDisplay.map((item, idx) => (
          <div key={item.id} className="col-12 col-md-6 col-lg-4 col-xl-3">
            <div
              className="position-relative overflow-hidden img-lazy-wrapper cursor-pointer"
              style={{ height: '280px', border: 'var(--border-gold-light)' }}
              onClick={() => handleOpenLightbox(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && handleOpenLightbox(idx)}
              aria-label={`Open large image of ${item.title}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-100 h-100 object-fit-cover transition-transform"
                loading="lazy"
                style={{ transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              />
              <div
                className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center text-center p-3 transition-opacity"
                style={{
                  background: 'rgba(8, 32, 21, 0.85)',
                  opacity: 0,
                  transition: 'opacity 0.4s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = 1)}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = 0)}
              >
                <FaSearchPlus className="text-gold mb-3" size={28} />
                <h3 className="h5 text-white font-serif mb-1">{item.title}</h3>
                <span className="text-gold text-uppercase fw-semibold" style={{ fontSize: '0.75rem', letterSpacing: '0.1em' }}>
                  {item.category}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center bg-black bg-opacity-95"
          style={{ zIndex: 1050 }}
          onClick={handleCloseLightbox}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="position-absolute top-4 end-4 btn text-white bg-transparent border-0"
            style={{ fontSize: '2rem', top: '20px', right: '30px', zIndex: 1051 }}
            onClick={handleCloseLightbox}
            aria-label="Close image lightbox"
          >
            <FaTimes />
          </button>
          
          <button
            className="position-absolute start-4 btn text-gold bg-transparent border-0"
            style={{ fontSize: '2.5rem', left: '20px', top: '50%', transform: 'translateY(-50%)', zIndex: 1051 }}
            onClick={handlePrev}
            aria-label="Previous image"
          >
            &#10094;
          </button>

          <div className="text-center p-3" style={{ maxWidth: '85%', maxHeight: '80vh' }}>
            <img
              src={itemsToDisplay[lightboxIndex].image}
              alt={itemsToDisplay[lightboxIndex].title}
              className="img-fluid object-fit-contain shadow-lg"
              style={{ maxHeight: '75vh', border: '1px solid rgba(212, 175, 55, 0.4)' }}
            />
            <h4 className="text-white font-serif mt-3 h5">{itemsToDisplay[lightboxIndex].title}</h4>
            <p className="text-gold text-uppercase small mb-0">{itemsToDisplay[lightboxIndex].category}</p>
          </div>

          <button
            className="position-absolute end-4 btn text-gold bg-transparent border-0"
            style={{ fontSize: '2.5rem', right: '20px', top: '50%', transform: 'translateY(-50%)', zIndex: 1051 }}
            onClick={handleNext}
            aria-label="Next image"
          >
            &#10095;
          </button>
        </div>
      )}
    </div>
  );
};

export default GalleryGrid;
