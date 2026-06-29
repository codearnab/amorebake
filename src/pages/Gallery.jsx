import React from 'react';
import SectionHeader from '../components/section/SectionHeader';
import GalleryGrid from '../components/common/GalleryGrid';

export const Gallery = () => {
  return (
    <div className="gallery-page bg-dark pb-5">
      {/* Page Banner */}
      <header
        className="page-banner"
        style={{
          backgroundImage: 'linear-gradient(rgba(15, 17, 21, 0.75), rgba(15, 17, 21, 0.85)), url("https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=1200")'
        }}
      >
        <div className="page-banner-content text-center">
          <span className="text-gold text-uppercase fw-semibold tracking-widest d-block mb-2" style={{ letterSpacing: '0.2em', fontSize: '0.85rem' }}>Visual Journey</span>
          <h1 className="display-4 font-serif text-white fw-bold mb-0">Our Gallery</h1>
        </div>
      </header>

      {/* Gallery Grid Section */}
      <section className="py-5">
        <div className="container py-4">
          <SectionHeader
            title="Sights of Ambience & Cuisine"
            subtitle="The Manor & The Plate"
            align="center"
          />
          
          <GalleryGrid />
        </div>
      </section>
    </div>
  );
};

export default Gallery;
