import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaAward, FaShieldAlt, FaSeedling, FaGlassCheers } from 'react-icons/fa';
import SectionHeader from '../components/section/SectionHeader';

export const About = () => {
  const [activeTab, setActiveTab] = useState('sourcing');

  const philosophyTabs = {
    sourcing: {
      title: "Sustainable Local Sourcing",
      icon: <FaSeedling className="text-gold mb-3" size={32} />,
      content: "We believe that premium flavor begins at the soil level. Our freshwater fish, especially Hilsa and tiger prawns, are caught daily by local fishermen. Our vegetables are grown organically in the local rural cooperatives, and our aromatic Gobindobhog rice is sourced from heritage grain farms in Bardhaman. By preserving local sourcing cycles, we maintain absolute freshness and support community agriculture."
    },
    crafting: {
      title: "Stone-Ground & Wok-Fried Craftsmanship",
      icon: <FaShieldAlt className="text-gold mb-3" size={32} />,
      content: "In our kitchens, speed is secondary to flavor extraction. We reject pre-packaged spice mixes and powder concentrates. Our masalas are ground daily on traditional stone slabs (sheel-nora) to preserve the volatile essential oils that give Bengali food its aromatic depth. We slow-cook in traditional heavy brass pans and seasoned iron woks, coaxing out sugars and proteins through hours of patient braising."
    },
    plating: {
      title: "Contemporary Royal Plating",
      icon: <FaGlassCheers className="text-gold mb-3" size={32} />,
      content: "Bengali food has historically been served in family-style platters. At Independent Bengal, we adapt these rich recipes into individual portions, showcasing each ingredient's unique texture and color. Using custom-designed brass dishes, smoke cloches, and natural elements like banana leaf wrappings, we create a multi-sensory visual and taste progression."
    }
  };

  const awards = [
    { year: "2025", title: "Best Fine Dining Restaurant in Bengal", org: "Times Food & Nightlife Awards" },
    { year: "2024", title: "Heritage Revival Award", org: "National Gastronomy Guild" },
    { year: "2023", title: "Outstanding Sustainable Sourcing", org: "Green Plate Association" }
  ];

  return (
    <div className="about-page">
      {/* Page Banner */}
      <header
        className="page-banner"
        style={{
          backgroundImage: 'linear-gradient(rgba(15, 17, 21, 0.75), rgba(15, 17, 21, 0.85)), url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200")'
        }}
      >
        <div className="page-banner-content text-center">
          <span className="text-gold text-uppercase fw-semibold tracking-widest d-block mb-2" style={{ letterSpacing: '0.2em', fontSize: '0.85rem' }}>Our Heritage</span>
          <h1 className="display-4 font-serif text-white fw-bold mb-0">The Story of Independent Bengal</h1>
        </div>
      </header>

      {/* Narrative Section */}
      <section className="py-5 my-4 bg-dark">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-12 col-lg-6">
              <span className="section-subtitle d-block mb-2">Our Origins</span>
              <h2 className="display-6 font-serif text-white mb-4">Born from a passion to restore historical gastronomy</h2>
              <p className="text-muted" style={{ lineHeight: '1.8' }}>
                Independent Bengal was conceived by Chef Sourav Ganguly in 2022. Having spent two decades cooking in Michelin-starred French and contemporary kitchens across Paris, London, and Tokyo, Chef Sourav noticed a common pattern: while European and East Asian cuisines were presented with high art and absolute technical precision, the deep, historic cuisines of Eastern India remained boxed in casual dining structures.
              </p>
              <p className="text-muted" style={{ lineHeight: '1.8' }}>
                He returned to Kolkata with a single mission: to dive into forgotten royal family recipe archives, culinary historical books, and local coastal cooking methods, elevating them to a level fitting of international haute gastronomy. The name "Independent Bengal" is a tribute to the free, creative, and exploratory culinary spirit of the Bengal delta, unfettered by modern fast-food constraints.
              </p>
            </div>
            
            <div className="col-12 col-lg-6">
              <div className="border border-gold p-2">
                <div className="img-lazy-wrapper" style={{ height: '400px' }}>
                  <img
                    src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=600"
                    alt="Chef Sourav selecting fresh ingredients"
                    className="w-100 h-100 object-fit-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Culinary Philosophy Section */}
      <section className="py-5 bg-black border-top border-bottom border-secondary">
        <div className="container">
          <SectionHeader
            title="Our Culinary Pillars"
            subtitle="Philosophy of the Kitchen"
            align="center"
          />
          
          {/* Tabs Navigation */}
          <div className="d-flex justify-content-center border-bottom border-secondary mb-5">
            <div className="nav nav-tabs border-0 flex-column flex-sm-row gap-2 gap-sm-4 pb-2" role="tablist">
              {Object.keys(philosophyTabs).map((tabKey) => (
                <button
                  key={tabKey}
                  onClick={() => setActiveTab(tabKey)}
                  className={`btn border-0 rounded-0 px-3 py-2 text-uppercase fw-semibold ${
                    activeTab === tabKey ? 'text-gold border-bottom border-gold' : 'text-muted'
                  }`}
                  style={{
                    fontSize: '0.85rem',
                    letterSpacing: '0.1em',
                    borderBottom: activeTab === tabKey ? '2px solid var(--color-primary) !important' : 'none'
                  }}
                  role="tab"
                  aria-selected={activeTab === tabKey}
                >
                  {tabKey === 'sourcing' ? 'Sourcing' : tabKey === 'crafting' ? 'Craftsmanship' : 'Presentation'}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="row justify-content-center text-center">
            <div className="col-12 col-lg-8 fade-in-up" key={activeTab}>
              <div className="p-4 p-md-5 glass-panel">
                {philosophyTabs[activeTab].icon}
                <h3 className="h4 font-serif text-white mb-3">{philosophyTabs[activeTab].title}</h3>
                <p className="text-muted mb-0" style={{ lineHeight: '1.8' }}>
                  {philosophyTabs[activeTab].content}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-5 bg-dark">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-12 col-lg-5">
              <SectionHeader
                title="Accolades & Milestones"
                subtitle="Guild Recognitions"
                align="left"
              />
              <p className="text-muted" style={{ lineHeight: '1.8' }}>
                We do not cook for awards; we cook to preserve heritage. However, we are deeply honored when the culinary guild recognizes the dedication and technical craftsmanship of our kitchen and service team.
              </p>
              <Link to="/reservation" className="btn btn-gold py-2.5 px-4 font-serif text-uppercase mt-3" style={{ fontSize: '0.8rem' }}>
                Experience It Yourself
              </Link>
            </div>
            
            <div className="col-12 col-lg-7">
              <div className="d-flex flex-column gap-3">
                {awards.map((award, index) => (
                  <div key={index} className="d-flex gap-4 p-4 align-items-center bg-black border border-secondary transition-smooth" style={{ borderLeft: '3px solid var(--color-primary) !important' }}>
                    <div className="text-gold">
                      <FaAward size={36} />
                    </div>
                    <div>
                      <span className="text-gold fw-bold d-block font-serif" style={{ fontSize: '1.1rem' }}>{award.year} - {award.title}</span>
                      <span className="text-muted small">{award.org}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
