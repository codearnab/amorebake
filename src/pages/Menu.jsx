import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaSearch, FaFilter, FaTimes } from 'react-icons/fa';
import SectionHeader from '../components/section/SectionHeader';
import MenuCard from '../components/cards/MenuCard';

// Data
import { menuItems, categories } from '../data/menu';

export const Menu = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'All';

  const [activeCategory, setActiveCategory] = useState(categoryParam);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Dietary filters
  const [filters, setFilters] = useState({
    vegetarian: false,
    nonVeg: false,
    signature: false,
    glutenFree: false
  });

  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  // Sync state with SearchParams
  useEffect(() => {
    setActiveCategory(categoryParam);
  }, [categoryParam]);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setSearchParams(cat === 'All' ? {} : { category: cat });
  };

  const handleFilterToggle = (filterKey) => {
    setFilters((prev) => ({
      ...prev,
      [filterKey]: !prev[filterKey]
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      vegetarian: false,
      nonVeg: false,
      signature: false,
      glutenFree: false
    });
    setSearchQuery('');
    setActiveCategory('All');
    setSearchParams({});
  };

  // Filter logic
  const filteredMenuItems = menuItems.filter((item) => {
    // 1. Category Filter
    if (activeCategory !== 'All' && item.category !== activeCategory) {
      return false;
    }

    // 2. Search Query Filter
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      const matchName = item.name.toLowerCase().includes(query);
      const matchDesc = item.description.toLowerCase().includes(query);
      const matchIngredient = item.ingredients.some(ing => ing.toLowerCase().includes(query));
      if (!matchName && !matchDesc && !matchIngredient) {
        return false;
      }
    }

    // 3. Dietary / Custom Tag Filters
    if (filters.vegetarian && item.dietary !== 'Vegetarian') return false;
    if (filters.nonVeg && item.dietary !== 'Non-Veg') return false;
    if (filters.signature && !item.tags.includes('Signature') && !item.tags.includes("Chef's Special")) return false;
    if (filters.glutenFree && !item.tags.includes('Gluten-Free')) return false;

    return true;
  });

  return (
    <div className="menu-page">
      {/* Page Banner */}
      <header
        className="page-banner"
        style={{
          backgroundImage: 'linear-gradient(rgba(15, 17, 21, 0.75), rgba(15, 17, 21, 0.85)), url("https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1200")'
        }}
      >
        <div className="page-banner-content text-center">
          <span className="text-gold text-uppercase fw-semibold tracking-widest d-block mb-2" style={{ letterSpacing: '0.2em', fontSize: '0.85rem' }}>Gastronomy</span>
          <h1 className="display-4 font-serif text-white fw-bold mb-0">The Royal Menu</h1>
        </div>
      </header>

      <section className="py-5 bg-dark">
        <div className="container">
          <div className="row g-4">
            {/* Left Sidebar: Filters (Desktop) */}
            <aside className="col-12 col-lg-3 d-none d-lg-block">
              <div className="glass-panel p-4 sticky-top" style={{ top: '100px', zIndex: 10 }}>
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h3 className="h5 text-white font-serif fw-bold mb-0">Refine Menu</h3>
                  <button onClick={handleClearFilters} className="btn btn-link text-gold p-0 text-decoration-none small text-uppercase" style={{ fontSize: '0.75rem' }}>
                    Reset All
                  </button>
                </div>

                {/* Text Search */}
                <div className="mb-4 position-relative">
                  <input
                    type="text"
                    placeholder="Search dishes or ingredients..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="form-control-premium w-100 pe-5"
                    style={{ fontSize: '0.85rem' }}
                    aria-label="Search dishes or ingredients"
                  />
                  <FaSearch className="position-absolute end-3 text-gold" style={{ top: '15px', right: '15px' }} />
                </div>

                {/* Dietary Tags */}
                <div className="mb-4">
                  <h4 className="form-label-premium mb-3">Dietary Profiles</h4>
                  <div className="d-flex flex-column gap-2">
                    <label className="d-flex align-items-center gap-2 cursor-pointer" style={{ fontSize: '0.9rem' }}>
                      <input
                        type="checkbox"
                        checked={filters.vegetarian}
                        onChange={() => handleFilterToggle('vegetarian')}
                        style={{ accentColor: 'var(--color-primary)' }}
                      />
                      <span>Vegetarian</span>
                    </label>
                    <label className="d-flex align-items-center gap-2 cursor-pointer" style={{ fontSize: '0.9rem' }}>
                      <input
                        type="checkbox"
                        checked={filters.nonVeg}
                        onChange={() => handleFilterToggle('nonVeg')}
                        style={{ accentColor: 'var(--color-primary)' }}
                      />
                      <span>Non-Vegetarian</span>
                    </label>
                  </div>
                </div>

                {/* Specialty Tags */}
                <div className="mb-2">
                  <h4 className="form-label-premium mb-3">Chef Signatures</h4>
                  <div className="d-flex flex-column gap-2">
                    <label className="d-flex align-items-center gap-2 cursor-pointer" style={{ fontSize: '0.9rem' }}>
                      <input
                        type="checkbox"
                        checked={filters.signature}
                        onChange={() => handleFilterToggle('signature')}
                        style={{ accentColor: 'var(--color-primary)' }}
                      />
                      <span>Signature Specialities</span>
                    </label>
                    <label className="d-flex align-items-center gap-2 cursor-pointer" style={{ fontSize: '0.9rem' }}>
                      <input
                        type="checkbox"
                        checked={filters.glutenFree}
                        onChange={() => handleFilterToggle('glutenFree')}
                        style={{ accentColor: 'var(--color-primary)' }}
                      />
                      <span>Gluten-Free</span>
                    </label>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Main Area: Categories and Menu Grid */}
            <main className="col-12 col-lg-9">
              {/* Mobile Filter & Search Toggle Panel */}
              <div className="d-flex d-lg-none gap-2 mb-4">
                <div className="position-relative flex-grow-1">
                  <input
                    type="text"
                    placeholder="Search menu..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="form-control-premium w-100"
                    aria-label="Search menu mobile"
                  />
                  <FaSearch className="position-absolute end-3 text-gold" style={{ top: '15px', right: '15px' }} />
                </div>
                <button
                  onClick={() => setShowFiltersMobile(true)}
                  className="btn btn-gold-outline d-flex align-items-center justify-content-center gap-2 px-3"
                  aria-label="Toggle filters menu"
                >
                  <FaFilter /> Filters
                </button>
              </div>

              {/* Categories Tabs */}
              <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-2 mb-4 pb-2 border-bottom border-secondary">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategoryChange(cat)}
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

              {/* Menu Grid */}
              {filteredMenuItems.length > 0 ? (
                <div className="row g-4 fade-in-up">
                  {filteredMenuItems.map((item) => (
                    <div key={item.id} className="col-12 col-sm-6 col-md-6 col-lg-6 col-xl-4">
                      <MenuCard item={item} />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-5 glass-panel">
                  <h3 className="font-serif text-gold mb-2">No Delicacies Match Your Query</h3>
                  <p className="text-muted mb-4">Adjust your filter options or search term and try again.</p>
                  <button onClick={handleClearFilters} className="btn btn-gold px-4 py-2">
                    Reset Selection
                  </button>
                </div>
              )}
            </main>
          </div>
        </div>
      </section>

      {/* Mobile Filters Modal */}
      {showFiltersMobile && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 bg-black bg-opacity-95 d-flex flex-column"
          style={{ zIndex: 1060 }}
          role="dialog"
          aria-modal="true"
        >
          <div className="d-flex justify-content-between align-items-center p-4 border-bottom border-secondary">
            <h3 className="h5 text-white font-serif fw-bold mb-0">Refine Menu</h3>
            <button
              onClick={() => setShowFiltersMobile(false)}
              className="btn text-gold bg-transparent border-0"
              style={{ fontSize: '1.5rem' }}
              aria-label="Close filters panel"
            >
              <FaTimes />
            </button>
          </div>

          <div className="p-4 flex-grow-1 overflow-auto">
            {/* Dietary */}
            <div className="mb-4">
              <h4 className="form-label-premium mb-3">Dietary Profiles</h4>
              <div className="d-flex flex-column gap-3">
                <label className="d-flex align-items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.vegetarian}
                    onChange={() => handleFilterToggle('vegetarian')}
                    style={{ width: '20px', height: '20px', accentColor: 'var(--color-primary)' }}
                  />
                  <span>Vegetarian Only</span>
                </label>
                <label className="d-flex align-items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.nonVeg}
                    onChange={() => handleFilterToggle('nonVeg')}
                    style={{ width: '20px', height: '20px', accentColor: 'var(--color-primary)' }}
                  />
                  <span>Non-Vegetarian Only</span>
                </label>
              </div>
            </div>

            {/* Specialty */}
            <div className="mb-4">
              <h4 className="form-label-premium mb-3">Chef Signatures</h4>
              <div className="d-flex flex-column gap-3">
                <label className="d-flex align-items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.signature}
                    onChange={() => handleFilterToggle('signature')}
                    style={{ width: '20px', height: '20px', accentColor: 'var(--color-primary)' }}
                  />
                  <span>Signature Specials</span>
                </label>
                <label className="d-flex align-items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.glutenFree}
                    onChange={() => handleFilterToggle('glutenFree')}
                    style={{ width: '20px', height: '20px', accentColor: 'var(--color-primary)' }}
                  />
                  <span>Gluten-Free</span>
                </label>
              </div>
            </div>
          </div>

          <div className="p-4 border-top border-secondary bg-black d-flex gap-2">
            <button onClick={handleClearFilters} className="btn btn-gold-outline w-50 py-3 text-uppercase font-serif" style={{ fontSize: '0.8rem' }}>
              Reset
            </button>
            <button onClick={() => setShowFiltersMobile(false)} className="btn btn-gold w-50 py-3 text-uppercase font-serif" style={{ fontSize: '0.8rem' }}>
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Menu;
