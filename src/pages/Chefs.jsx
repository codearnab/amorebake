import React from 'react';
import SectionHeader from '../components/section/SectionHeader';
import ChefCard from '../components/cards/ChefCard';
import { chefs } from '../data/chefs';
import { FaQuoteLeft, FaCheck } from 'react-icons/fa';

export const Chefs = () => {
  return (
    <div className="chefs-page bg-dark pb-5">
      {/* Page Banner */}
      <header
        className="page-banner"
        style={{
          backgroundImage: 'linear-gradient(rgba(15, 17, 21, 0.75), rgba(15, 17, 21, 0.85)), url("https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=1200")'
        }}
      >
        <div className="page-banner-content text-center">
          <span className="text-gold text-uppercase fw-semibold tracking-widest d-block mb-2" style={{ letterSpacing: '0.2em', fontSize: '0.85rem' }}>Culinary Masters</span>
          <h1 className="display-4 font-serif text-white fw-bold mb-0">Meet Our Chefs</h1>
        </div>
      </header>

      {/* Intro Philosophy Section */}
      <section className="py-5 bg-black border-bottom border-secondary">
        <div className="container py-3">
          <div className="row g-5 align-items-center">
            <div className="col-12 col-lg-6">
              <span className="section-subtitle d-block mb-2">Kitchen Ethos</span>
              <h2 className="display-6 font-serif text-white mb-4">Precision, Heritage, and Gastronomy Art</h2>
              <p className="text-muted" style={{ lineHeight: '1.8' }}>
                At Independent Bengal, our culinary team is more than just cooks; they are food historians and artists. They study ancient palm-leaf manuscripts and family estate ledgers to understand how regional spices were roasted, ground, and cooked.
              </p>
              
              <ul className="list-unstyled d-flex flex-column gap-3 text-white-50 mt-4" style={{ fontSize: '0.95rem' }}>
                <li className="d-flex align-items-center gap-2">
                  <FaCheck className="text-gold" />
                  <span>100% Freshly Stone-Ground Spice Pastes Daily</span>
                </li>
                <li className="d-flex align-items-center gap-2">
                  <FaCheck className="text-gold" />
                  <span>Strict Organic Sourcing from Delta Cooperatives</span>
                </li>
                <li className="d-flex align-items-center gap-2">
                  <FaCheck className="text-gold" />
                  <span>Revival of Centuries-Old Mutton & Prawn Recipes</span>
                </li>
              </ul>
            </div>
            
            <div className="col-12 col-lg-6">
              <div className="glass-panel p-4 p-md-5 border-gold">
                <FaQuoteLeft className="text-gold h2 mb-3 d-block" />
                <blockquote className="blockquote">
                  <p className="font-serif text-white fst-italic mb-3" style={{ fontSize: '1.25rem', lineHeight: '1.7' }}>
                    "The kitchen is a laboratory of memory. We do not alter historical recipes; we give them a modern canvas using state-of-the-art culinary techniques."
                  </p>
                  <cite className="blockquote-footer text-gold font-serif mt-2 fw-semibold" style={{ fontSize: '0.9rem' }}>
                    Chef Sourav Ganguly, Executive Culinary Director
                  </cite>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chefs Grid Section */}
      <section className="py-5 bg-dark">
        <div className="container">
          <SectionHeader
            title="The Custodians of Flavor"
            subtitle="Culinary Team"
            align="center"
          />
          
          <div className="row g-4 justify-content-center">
            {chefs.map((chef) => (
              <div key={chef.id} className="col-12 col-md-6 col-lg-4">
                <ChefCard chef={chef} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Chefs;
