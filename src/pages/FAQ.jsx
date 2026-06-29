import React, { useState } from 'react';
import SectionHeader from '../components/section/SectionHeader';
import { faqs } from '../data/faqs';
import { FaChevronDown, FaChevronUp, FaSearch, FaQuestionCircle } from 'react-icons/fa';

export const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  
  // Track open questions: key = "category-index"
  const [expandedKeys, setExpandedKeys] = useState({});

  const categories = ['All', 'Reservations', 'Dining Experience', 'Services & Amenities'];

  const toggleQuestion = (category, index) => {
    const key = `${category}-${index}`;
    setExpandedKeys((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const filteredFaqs = faqs.map(cat => {
    const questions = cat.questions.filter(q => {
      // 1. Search Query check
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchQ = q.q.toLowerCase().includes(query);
        const matchA = q.a.toLowerCase().includes(query);
        if (!matchQ && !matchA) return false;
      }
      return true;
    });

    return {
      ...cat,
      questions
    };
  }).filter(cat => {
    // 2. Category check
    if (activeCategory !== 'All' && cat.category !== activeCategory) {
      return false;
    }
    // Only return categories that have matched questions
    return cat.questions.length > 0;
  });

  return (
    <div className="faq-page bg-dark pb-5">
      {/* Page Banner */}
      <header
        className="page-banner"
        style={{
          backgroundImage: 'linear-gradient(rgba(15, 17, 21, 0.75), rgba(15, 17, 21, 0.85)), url("https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=1200")'
        }}
      >
        <div className="page-banner-content text-center">
          <span className="text-gold text-uppercase fw-semibold tracking-widest d-block mb-2" style={{ letterSpacing: '0.2em', fontSize: '0.85rem' }}>Clarifications</span>
          <h1 className="display-4 font-serif text-white fw-bold mb-0">Frequently Asked Queries</h1>
        </div>
      </header>

      <section className="py-5">
        <div className="container py-4">
          <div className="row g-4 justify-content-center mb-5">
            {/* Search Bar */}
            <div className="col-12 col-md-6">
              <div className="position-relative">
                <input
                  type="text"
                  placeholder="Search frequently asked questions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="form-control-premium w-100 pe-5"
                  aria-label="Search FAQs"
                />
                <FaSearch className="position-absolute end-3 text-gold" style={{ top: '15px', right: '15px' }} />
              </div>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="d-flex flex-wrap justify-content-center gap-2 mb-5 border-bottom border-secondary pb-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`btn px-4 py-2.5 text-uppercase fw-semibold rounded-0 border-0 ${
                  activeCategory === cat ? 'text-gold border-bottom border-gold' : 'text-muted'
                }`}
                style={{
                  fontSize: '0.8rem',
                  letterSpacing: '0.1em',
                  borderBottom: activeCategory === cat ? '2px solid var(--color-primary) !important' : 'none'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Accordion Layout */}
          <div className="row justify-content-center">
            <div className="col-12 col-lg-8">
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((cat) => (
                  <div key={cat.category} className="mb-5 fade-in-up">
                    <h2 className="h4 text-gold font-serif mb-4 pb-2 border-bottom border-secondary">
                      {cat.category}
                    </h2>
                    
                    <div className="d-flex flex-column gap-3">
                      {cat.questions.map((q, idx) => {
                        const key = `${cat.category}-${idx}`;
                        const isOpen = !!expandedKeys[key];
                        
                        return (
                          <div
                            key={idx}
                            className="bg-black border border-secondary transition-smooth"
                            style={{ borderColor: isOpen ? 'var(--color-primary) !important' : 'rgba(255,255,255,0.1)' }}
                          >
                            <button
                              onClick={() => toggleQuestion(cat.category, idx)}
                              className="btn w-100 text-start p-4 d-flex justify-content-between align-items-center bg-transparent border-0 text-white"
                              aria-expanded={isOpen}
                            >
                              <span className="font-serif fw-bold d-flex align-items-center gap-2.5" style={{ fontSize: '1.1rem' }}>
                                <FaQuestionCircle className="text-gold flex-shrink-0" size={18} />
                                {q.q}
                              </span>
                              <span className="text-gold flex-shrink-0">
                                {isOpen ? <FaChevronUp /> : <FaChevronDown />}
                              </span>
                            </button>
                            
                            {isOpen && (
                              <div className="px-4 pb-4 pt-1 border-top border-secondary text-white-50 fade-in-up" style={{ fontSize: '0.95rem', lineHeight: '1.7' }}>
                                {q.a}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-5 glass-panel">
                  <h3 className="font-serif text-gold mb-2">No Matching FAQs Found</h3>
                  <p className="text-muted mb-0">Try search queries like "dress code", "parking" or "valet".</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
