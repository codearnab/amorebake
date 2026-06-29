import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaClock, FaCheckCircle, FaExclamationTriangle, FaGlassCheers, FaArrowLeft, FaStar } from 'react-icons/fa';
import { menuItems } from '../data/menu';
import SectionHeader from '../components/section/SectionHeader';

export const MenuDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [activeTab, setActiveTab] = useState('story');

  useEffect(() => {
    const foundItem = menuItems.find((m) => m.id === id);
    if (foundItem) {
      setItem(foundItem);
    } else {
      setItem(null);
    }
  }, [id]);

  if (!item) {
    return (
      <div className="container py-5 text-center my-5">
        <FaExclamationTriangle className="text-gold mb-3" size={60} />
        <h1 className="font-serif text-white display-4">Dish Not Found</h1>
        <p className="text-muted mb-4">The delicacy you are searching for is not present in our current royal ledger.</p>
        <Link to="/menu" className="btn btn-gold px-4 py-2 text-uppercase font-serif">
          Return to Menu
        </Link>
      </div>
    );
  }

  const {
    name,
    description,
    price,
    category,
    dietary,
    tags,
    image,
    prepTime,
    ingredients,
    pairing
  } = item;

  return (
    <div className="menu-details-page bg-dark py-5">
      <div className="container my-4">
        {/* Back Button */}
        <Link to="/menu" className="btn text-gold d-inline-flex align-items-center gap-2 mb-4 p-0 text-decoration-none text-uppercase fw-semibold" style={{ fontSize: '0.8rem', letterSpacing: '0.1em' }} aria-label="Back to full menu">
          <FaArrowLeft /> Back to Menu
        </Link>

        {/* Hero Details Grid */}
        <div className="row g-5 align-items-center bg-black border border-secondary p-4 p-md-5">
          {/* Dish Image */}
          <div className="col-12 col-lg-6">
            <div className="img-lazy-wrapper border border-gold" style={{ height: '420px' }}>
              <img
                src={image}
                alt={name}
                className="w-100 h-100 object-fit-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Dish Specs */}
          <div className="col-12 col-lg-6">
            <div className="d-flex flex-wrap gap-2 mb-3">
              <span className="badge bg-gold text-dark px-2.5 py-1.5 text-uppercase fw-bold" style={{ fontSize: '0.7rem' }}>
                {category}
              </span>
              <span className={`badge rounded-0 px-2.5 py-1.5 text-uppercase fw-bold ${dietary === 'Vegetarian' ? 'bg-success bg-opacity-20 text-success' : 'bg-danger bg-opacity-20 text-danger'}`} style={{ fontSize: '0.7rem' }}>
                {dietary}
              </span>
            </div>

            <h1 className="display-4 font-serif text-white mb-2">{name}</h1>
            <span className="text-gold h2 font-serif d-block mb-3">${price.toFixed(2)}</span>
            <p className="text-muted lead mb-4" style={{ fontSize: '1.05rem', lineHeight: '1.7' }}>
              {description}
            </p>

            <div className="row g-4 mb-4 border-top border-bottom border-secondary py-4">
              <div className="col-6 col-md-4">
                <span className="text-muted d-block small mb-1">PREP TIME</span>
                <span className="text-white d-inline-flex align-items-center gap-1 fw-semibold">
                  <FaClock className="text-gold" /> {prepTime}
                </span>
              </div>
              <div className="col-6 col-md-4">
                <span className="text-muted d-block small mb-1">ALLERGEN INFO</span>
                <span className="text-white fw-semibold d-inline-flex align-items-center gap-1 text-uppercase" style={{ fontSize: '0.85rem' }}>
                  <FaExclamationTriangle className="text-gold" /> Contains Nuts
                </span>
              </div>
              <div className="col-12 col-md-4">
                <span className="text-muted d-block small mb-1">EST. CALORIES</span>
                <span className="text-white fw-semibold">~480 kcal</span>
              </div>
            </div>

            <div className="d-flex flex-column flex-sm-row gap-3">
              <Link to="/reservation" className="btn btn-gold py-3 px-4 font-serif text-uppercase flex-grow-1" style={{ fontSize: '0.8rem', letterSpacing: '0.1em' }}>
                Reserve a Table to Order
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Details Tabs */}
        <div className="row mt-5">
          <div className="col-12">
            <div className="nav nav-tabs border-bottom border-secondary mb-4" role="tablist">
              <button
                onClick={() => setActiveTab('story')}
                className={`btn border-0 rounded-0 px-3 py-2 text-uppercase fw-semibold ${activeTab === 'story' ? 'text-gold border-bottom border-gold' : 'text-muted'}`}
                style={{ fontSize: '0.8rem', letterSpacing: '0.1em', borderBottom: activeTab === 'story' ? '2px solid var(--color-primary) !important' : 'none' }}
                role="tab"
                aria-selected={activeTab === 'story'}
              >
                The Gastronomic Story
              </button>
              <button
                onClick={() => setActiveTab('ingredients')}
                className={`btn border-0 rounded-0 px-3 py-2 text-uppercase fw-semibold ${activeTab === 'ingredients' ? 'text-gold border-bottom border-gold' : 'text-muted'}`}
                style={{ fontSize: '0.8rem', letterSpacing: '0.1em', borderBottom: activeTab === 'ingredients' ? '2px solid var(--color-primary) !important' : 'none' }}
                role="tab"
                aria-selected={activeTab === 'ingredients'}
              >
                Ingredients & Pairings
              </button>
            </div>

            <div className="p-4 glass-panel fade-in-up" key={activeTab}>
              {activeTab === 'story' ? (
                <div>
                  <h3 className="h5 text-white font-serif mb-3">Origins & Cultural Significance</h3>
                  <p className="text-muted mb-0" style={{ lineHeight: '1.8' }}>
                    Bengali cuisine is heavily defined by its geography—the fertile delta plains and the abundance of rivers. This dish is prepared following historical culinary archives. We use authentic stone-ground spices and traditional clay ovens to extract the exact taste profile crafted by the zamindari royal kitchens. Every ingredient represents a local agricultural cycle, paying homage to the culinary craftsmen of historical Bengal.
                  </p>
                </div>
              ) : (
                <div className="row g-4">
                  <div className="col-12 col-md-6">
                    <h3 className="h5 text-white font-serif mb-3">Master Ingredients</h3>
                    <ul className="list-unstyled d-flex flex-column gap-2 text-muted">
                      {ingredients.map((ing, i) => (
                        <li key={i} className="d-flex align-items-center gap-2">
                          <FaCheckCircle className="text-gold" size={14} />
                          <span>{ing}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="col-12 col-md-6 border-start border-secondary ps-md-4">
                    <h3 className="h5 text-white font-serif mb-3">Beverage Sommelier recommendation</h3>
                    <div className="d-flex align-items-start gap-3 bg-dark p-3 border border-secondary">
                      <FaGlassCheers className="text-gold mt-1 flex-shrink-0" size={24} />
                      <div>
                        <h4 className="h6 text-white fw-bold mb-1">Sommelier Pairings</h4>
                        <p className="text-muted mb-0 small" style={{ lineHeight: '1.6' }}>{pairing}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuDetails;
