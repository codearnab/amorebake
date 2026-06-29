import React from 'react';
import { Link } from 'react-router-dom';
import { FaUtensils, FaQuoteLeft, FaClock, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';
import SectionHeader from '../components/section/SectionHeader';
import Button from '../components/ui/Button';
import MenuCard from '../components/cards/MenuCard';
import ChefCard from '../components/cards/ChefCard';
import BlogCard from '../components/cards/BlogCard';
import ReviewCard from '../components/cards/ReviewCard';
import GalleryGrid from '../components/common/GalleryGrid';

// Datasets
import { menuItems } from '../data/menu';
import { chefs } from '../data/chefs';
import { reviews } from '../data/reviews';
import { blogs } from '../data/blogs';

export const Home = () => {
  // Get today's special & featured dishes
  const todaySpecial = menuItems.find(item => item.id === 'chingri-malai-curry') || menuItems[0];
  const featuredDishes = menuItems.filter(item => item.tags.includes('Signature')).slice(0, 3);
  const popularDishes = menuItems.filter(item => item.tags.includes('Chef\'s Special') || item.tags.includes('Heritage')).slice(0, 4);
  const latestBlogs = blogs.slice(0, 3);
  const featuredReviews = reviews.slice(0, 3);

  const categories = [
    { name: 'Starters', image: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&q=80&w=400', desc: 'Shorbas & crispy heritage croquettes' },
    { name: 'Mains', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400', desc: 'Rich curries & slow-cooked claypot dishes' },
    { name: 'Desserts', image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=400', desc: 'Baked sweets & chilled cardamom creams' },
    { name: 'Beverages', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400', desc: 'Aromatic teas & refreshing citrus mocktails' }
  ];

  return (
    <div className="home-page">
      {/* 1. HERO SECTION */}
      <header
        className="hero-section position-relative d-flex align-items-center"
        style={{
          height: '92vh',
          backgroundImage: 'linear-gradient(rgba(15, 17, 21, 0.75), rgba(15, 17, 21, 0.85)), url("https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=1600")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="container text-center text-lg-start z-1">
          <div className="row align-items-center">
            <div className="col-12 col-lg-8 fade-in-up">
              <span className="text-gold text-uppercase fw-semibold mb-2 d-inline-block tracking-widest" style={{ letterSpacing: '0.25em', fontSize: '0.9rem' }}>
                Gastronomy Redefined
              </span>
              <h1 className="display-2 font-serif text-white fw-bold mb-4" style={{ lineHeight: '1.1' }}>
                The Royal Culinary Legacy of <span className="text-gold">Bengal</span>
              </h1>
              <p className="lead text-white-50 mb-5 max-w-2xl" style={{ fontSize: '1.15rem', maxWidth: '650px', lineHeight: '1.8' }}>
                Embark on an epicurean expedition. Discover centuries-old recipes originating from zamindari courts, curated with contemporary presentation.
              </p>
              <div className="d-flex flex-column flex-sm-row justify-content-center justify-content-lg-start gap-3">
                <Link to="/reservation" className="btn btn-gold btn-lg px-4 py-3 font-serif text-uppercase" style={{ fontSize: '0.85rem', letterSpacing: '0.1em' }} aria-label="Book a table now">
                  Reserve a Table
                </Link>
                <Link to="/menu" className="btn btn-gold-outline btn-lg px-4 py-3 font-serif text-uppercase" style={{ fontSize: '0.85rem', letterSpacing: '0.1em' }}>
                  Explore the Menu
                </Link>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="position-absolute bottom-4 start-50 translate-middle-x text-center z-1 d-none d-md-block" style={{ bottom: '30px' }}>
          <span className="text-muted text-uppercase small d-block mb-1" style={{ fontSize: '0.7rem', letterSpacing: '0.2em' }}>Scroll Down</span>
          <div className="border border-gold mx-auto" style={{ width: '24px', height: '40px', borderRadius: '12px', padding: '5px' }}>
            <div className="bg-gold rounded-circle" style={{ width: '6px', height: '10px', margin: '0 auto', animation: 'scroll-dot 1.8s infinite' }} />
          </div>
        </div>
        
        <style>{`
          @keyframes scroll-dot {
            0% { transform: translateY(0); opacity: 1; }
            50% { transform: translateY(12px); opacity: 0.3; }
            100% { transform: translateY(0); opacity: 1; }
          }
        `}</style>
      </header>

      {/* 2. ABOUT SUMMARY SECTION */}
      <section className="py-5 my-5 bg-dark">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-6">
              <div className="position-relative">
                <div className="img-lazy-wrapper border border-gold" style={{ height: '450px', width: '85%' }}>
                  <img
                    src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=600"
                    alt="Elegant Dining Table"
                    className="w-100 h-100 object-fit-cover"
                    loading="lazy"
                  />
                </div>
                <div 
                  className="position-absolute bottom-0 end-0 img-lazy-wrapper border border-gold d-none d-sm-block shadow-premium" 
                  style={{ height: '280px', width: '45%', transform: 'translate(10px, 30px)' }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=500"
                    alt="Cozy interior ambiance"
                    className="w-100 h-100 object-fit-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
            
            <div className="col-12 col-lg-6 px-lg-5">
              <SectionHeader
                title="A Chronicle of Taste & Tradition"
                subtitle="The Bengal Heritage"
                align="left"
              />
              <p className="text-muted" style={{ lineHeight: '1.8' }}>
                Independent Bengal is born out of a desire to preserve and glorify the vast culinary history of the Ganges Delta. From the complex spice paths of East Bengal to the delicate European influences on local aristocratic dining, our food tells a story of heritage, culture, and absolute luxury.
              </p>
              <p className="text-muted mb-4" style={{ lineHeight: '1.8' }}>
                We work directly with local organic spice cultivators and master fishermen to source ingredients that carry the authentic terroir of Bengal, ensuring every plate served is a memory of historical gastronomy.
              </p>
              <Link to="/about" className="btn btn-gold-outline py-2.5 px-4 font-serif text-uppercase" style={{ fontSize: '0.8rem' }}>
                Our Full Narrative &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOOD CATEGORIES SECTION */}
      <section className="py-5 bg-black">
        <div className="container">
          <SectionHeader
            title="Curated Dining Experiences"
            subtitle="The Chapters of Flavor"
            align="center"
          />
          <div className="row g-4">
            {categories.map((cat) => (
              <div key={cat.name} className="col-12 col-sm-6 col-lg-3">
                <Link to={`/menu?category=${cat.name}`} className="text-decoration-none group d-block position-relative overflow-hidden border border-gold-light" style={{ height: '300px' }}>
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-100 h-100 object-fit-cover transition-transform"
                    loading="lazy"
                    style={{ transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)', filter: 'brightness(0.5)' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.08)';
                      e.currentTarget.style.filter = 'brightness(0.7)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                      e.currentTarget.style.filter = 'brightness(0.5)';
                    }}
                  />
                  <div className="position-absolute bottom-0 start-0 p-4 w-100 text-center">
                    <h3 className="h4 text-gold font-serif mb-1">{cat.name}</h3>
                    <p className="text-white-50 small mb-0 opacity-75">{cat.desc}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TODAY'S SPECIAL SECTION */}
      <section className="py-5 bg-dark">
        <div className="container">
          <div className="row align-items-center g-5 bg-black border border-gold p-4 p-md-5">
            <div className="col-12 col-lg-6">
              <div className="img-lazy-wrapper" style={{ height: '380px' }}>
                <img
                  src={todaySpecial.image}
                  alt={todaySpecial.name}
                  className="w-100 h-100 object-fit-cover border border-secondary"
                  loading="lazy"
                />
              </div>
            </div>
            
            <div className="col-12 col-lg-6">
              <span className="badge bg-gold text-dark px-3 py-1.5 text-uppercase fw-bold mb-3" style={{ fontSize: '0.75rem', letterSpacing: '0.1em' }}>
                Today's Masterpiece
              </span>
              <h2 className="display-5 font-serif text-white mb-2">{todaySpecial.name}</h2>
              <span className="text-gold h3 font-serif d-block mb-3">${todaySpecial.price.toFixed(2)}</span>
              <p className="text-muted mb-4" style={{ lineHeight: '1.8' }}>
                {todaySpecial.description}
              </p>
              
              <div className="row g-3 mb-4">
                <div className="col-6">
                  <span className="text-muted d-block small">PREPARATION TIME</span>
                  <span className="text-white d-inline-flex align-items-center gap-1.5 fw-semibold mt-1">
                    <FaClock className="text-gold me-1" /> {todaySpecial.prepTime}
                  </span>
                </div>
                <div className="col-6">
                  <span className="text-muted d-block small">DIETARY PROFILE</span>
                  <span className="text-white fw-semibold d-block mt-1">{todaySpecial.dietary}</span>
                </div>
              </div>
              
              <div className="d-flex gap-3">
                <Link to={`/menu/${todaySpecial.id}`} className="btn btn-gold py-2.5 px-4 font-serif text-uppercase" style={{ fontSize: '0.8rem' }}>
                  Deconstruct Dish
                </Link>
                <Link to="/reservation" className="btn btn-gold-outline py-2.5 px-4 font-serif text-uppercase" style={{ fontSize: '0.8rem' }}>
                  Reserve Table
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED DISHES SECTION */}
      <section className="py-5 bg-black">
        <div className="container">
          <SectionHeader
            title="Royal Gastronomy Highlights"
            subtitle="The Signature Plates"
            align="center"
          />
          <div className="row g-4">
            {featuredDishes.map((item) => (
              <div key={item.id} className="col-12 col-md-4">
                <MenuCard item={item} />
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link to="/menu" className="btn btn-gold-outline px-4 py-3 font-serif text-uppercase" style={{ fontSize: '0.8rem' }}>
              Explore Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* 6. POPULAR MENU SECTION */}
      <section className="py-5 bg-dark">
        <div className="container">
          <SectionHeader
            title="The Grand Stand Menu"
            subtitle="Acclaimed Delicacies"
            align="center"
          />
          <div className="row g-4">
            {popularDishes.map((item) => (
              <div key={item.id} className="col-12 col-md-6 col-lg-3">
                <MenuCard item={item} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CHEF SECTION */}
      <section className="py-5 bg-black">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-6">
              <SectionHeader
                title="The Architects of Heritage Cuisine"
                subtitle="The Master Chefs"
                align="left"
              />
              <p className="text-muted mb-4" style={{ lineHeight: '1.8' }}>
                Our kitchen is directed by masters who hold a deep reverence for the history and culinary craftsmanship of Bengal. Under the supervision of Chef Sourav Ganguly, they trace ancient manuscripts, experiment with contemporary plate structures, and prepare every course with absolute precision.
              </p>
              <div className="d-flex align-items-center gap-4 mb-5 border-start border-gold ps-4 py-2">
                <FaQuoteLeft className="text-gold h2 mb-0 align-self-start" />
                <p className="font-serif text-white-50 fst-italic mb-0" style={{ fontSize: '1.1rem' }}>
                  "Food is a living chronicle of people, lands, and cultures. We do not just cook; we tell the history of Bengal on a plate."
                </p>
              </div>
              <Link to="/chefs" className="btn btn-gold py-2.5 px-4 font-serif text-uppercase" style={{ fontSize: '0.8rem' }}>
                Meet the Kitchen Masters
              </Link>
            </div>
            
            <div className="col-12 col-lg-6">
              <div className="row g-4">
                {chefs.slice(0, 2).map((chef) => (
                  <div key={chef.id} className="col-12 col-sm-6">
                    <ChefCard chef={chef} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. RESERVATION CALLOUT */}
      <section 
        className="py-5 position-relative"
        style={{
          backgroundImage: 'linear-gradient(rgba(8, 32, 21, 0.9), rgba(8, 32, 21, 0.9)), url("https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=1200")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          borderTop: '1px solid rgba(212, 175, 55, 0.25)',
          borderBottom: '1px solid rgba(212, 175, 55, 0.25)'
        }}
      >
        <div className="container py-5 text-center">
          <span className="text-gold text-uppercase fw-semibold tracking-widest d-block mb-3" style={{ letterSpacing: '0.2em' }}>Sensory Dining</span>
          <h2 className="display-4 font-serif text-white mb-4 fw-bold">Curate Your Gastronomic Evening</h2>
          <p className="text-white-50 mx-auto mb-5" style={{ maxWidth: '650px', fontSize: '1.05rem', lineHeight: '1.8' }}>
            Allow us to curate your fine-dining experience. Choose from our grand Zamindar Hall or the refreshing open Courtyard and enjoy our signature hospitality.
          </p>
          <Link to="/reservation" className="btn btn-gold btn-lg px-5 py-3 font-serif text-uppercase" style={{ fontSize: '0.85rem', letterSpacing: '0.15em' }}>
            Book Your Table Now
          </Link>
        </div>
      </section>

      {/* 9. GALLERY SECTION */}
      <section className="py-5 bg-black">
        <div className="container">
          <SectionHeader
            title="Snapshots of Heritage"
            subtitle="The Visual Diary"
            align="center"
          />
          <GalleryGrid limit={4} />
          <div className="text-center mt-5">
            <Link to="/gallery" className="btn btn-gold-outline px-4 py-3 font-serif text-uppercase" style={{ fontSize: '0.8rem' }}>
              View Gallery Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* 10. TESTIMONIALS SECTION */}
      <section className="py-5 bg-dark">
        <div className="container">
          <SectionHeader
            title="Acclaim from Culinary Guilds"
            subtitle="Patron Chronicles"
            align="center"
          />
          <div className="row g-4">
            {featuredReviews.map((rev) => (
              <div key={rev.id} className="col-12 col-md-4">
                <ReviewCard review={rev} />
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link to="/testimonials" className="btn btn-gold-outline px-4 py-3 font-serif text-uppercase" style={{ fontSize: '0.8rem' }}>
              Read All Chronicles
            </Link>
          </div>
        </div>
      </section>

      {/* 11. LATEST BLOGS SECTION */}
      <section className="py-5 bg-black">
        <div className="container">
          <SectionHeader
            title="The Bengal Culinary Journal"
            subtitle="Gastronomy & History"
            align="center"
          />
          <div className="row g-4">
            {latestBlogs.map((blog) => (
              <div key={blog.id} className="col-12 col-md-4">
                <BlogCard blog={blog} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. LOCATION & MAP */}
      <section className="py-5 bg-dark border-top border-secondary">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-12 col-lg-5">
              <SectionHeader
                title="Find Our Heritage Manor"
                subtitle="Location & Hours"
                align="left"
              />
              <div className="d-flex flex-column gap-4 text-muted" style={{ fontSize: '0.95rem' }}>
                <div className="d-flex align-items-start gap-3">
                  <FaMapMarkerAlt className="text-gold mt-1 flex-shrink-0" size={20} />
                  <div>
                    <h3 className="text-white h6 font-serif mb-1 fw-bold">Address</h3>
                    <p className="mb-0">12 Roy Mansion, Park Street, Kolkata, West Bengal 700016</p>
                  </div>
                </div>
                
                <div className="d-flex align-items-start gap-3">
                  <FaPhoneAlt className="text-gold mt-1 flex-shrink-0" size={18} />
                  <div>
                    <h3 className="text-white h6 font-serif mb-1 fw-bold">Concierge Desk</h3>
                    <p className="mb-0">+91 33 2249 9000</p>
                    <p className="mb-0">concierge@independentbengal.com</p>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3">
                  <FaClock className="text-gold mt-1 flex-shrink-0" size={18} />
                  <div>
                    <h3 className="text-white h6 font-serif mb-1 fw-bold">Weekly Timing</h3>
                    <p className="mb-1"><span className="text-white">Tuesday - Sunday:</span> 12:00 PM - 3:30 PM, 6:30 PM - 11:00 PM</p>
                    <p className="mb-0 text-danger fw-semibold">Closed on Mondays</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-12 col-lg-7">
              {/* Premium Looking Styled Map Box */}
              <div className="position-relative border border-gold overflow-hidden" style={{ height: '380px' }}>
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800"
                  alt="Stylized Map Location Placeholders"
                  className="w-100 h-100 object-fit-cover filter-grayscale"
                  style={{ filter: 'grayscale(1) contrast(1.1) brightness(0.6)' }}
                  loading="lazy"
                />
                <div 
                  className="position-absolute top-50 start-50 translate-middle p-4 glass-panel text-center shadow-premium border border-gold" 
                  style={{ width: '80%', maxWidth: '340px' }}
                >
                  <h4 className="text-gold font-serif mb-2 fw-bold">Park Street Heritage Manor</h4>
                  <p className="text-white-50 small mb-3">Convenient valet parking and lounge seating available.</p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold py-2 px-3 text-uppercase font-serif small w-100"
                    style={{ fontSize: '0.75rem', letterSpacing: '0.1em' }}
                  >
                    Launch Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
