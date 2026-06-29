import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';

// Lazy loading pages for bundle performance optimization (avoids CLS)
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Menu = lazy(() => import('./pages/Menu'));
const MenuDetails = lazy(() => import('./pages/MenuDetails'));
const Reservation = lazy(() => import('./pages/Reservation'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Chefs = lazy(() => import('./pages/Chefs'));
const Testimonials = lazy(() => import('./pages/Testimonials'));
const Blog = lazy(() => import('./pages/Blog'));
const SingleBlog = lazy(() => import('./pages/SingleBlog'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Premium Loader Component for Suspense Fallbacks
const PageLoader = () => (
  <div
    className="d-flex flex-column align-items-center justify-content-center bg-black text-white"
    style={{ height: '70vh', minHeight: '400px' }}
  >
    <div
      className="spinner-border text-gold mb-3"
      role="status"
      style={{ width: '3.5rem', height: '3.5rem', color: 'var(--color-primary)' }}
    >
      <span className="visually-hidden">Loading...</span>
    </div>
    <span
      className="text-uppercase font-serif tracking-widest text-gold small"
      style={{ letterSpacing: '0.25em', fontSize: '0.8rem' }}
    >
      CRAFTING EXPERIENCE...
    </span>
  </div>
);

export const App = () => {
  return (
    <RootLayout>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/menu/:id" element={<MenuDetails />} />
          <Route path="/reservation" element={<Reservation />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/chefs" element={<Chefs />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<SingleBlog />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </RootLayout>
  );
};

export default App;
