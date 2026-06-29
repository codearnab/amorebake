import React, { useState } from 'react';
import SectionHeader from '../components/section/SectionHeader';
import BlogCard from '../components/cards/BlogCard';
import { FaSearch } from 'react-icons/fa';
import { blogs } from '../data/blogs';

export const Blog = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Culinary History', 'Ingredients Focus', 'Culinary Techniques'];

  const filteredBlogs = blogs.filter((blog) => {
    // Category check
    if (activeCategory !== 'All' && blog.category !== activeCategory) {
      return false;
    }
    // Search check
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchTitle = blog.title.toLowerCase().includes(q);
      const matchSummary = blog.summary.toLowerCase().includes(q);
      const matchTags = blog.tags.some(tag => tag.toLowerCase().includes(q));
      if (!matchTitle && !matchSummary && !matchTags) {
        return false;
      }
    }
    return true;
  });

  return (
    <div className="blog-page bg-dark pb-5">
      {/* Page Banner */}
      <header
        className="page-banner"
        style={{
          backgroundImage: 'linear-gradient(rgba(15, 17, 21, 0.75), rgba(15, 17, 21, 0.85)), url("https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=1200")'
        }}
      >
        <div className="page-banner-content text-center">
          <span className="text-gold text-uppercase fw-semibold tracking-widest d-block mb-2" style={{ letterSpacing: '0.2em', fontSize: '0.85rem' }}>Heritage Journal</span>
          <h1 className="display-4 font-serif text-white fw-bold mb-0">The Bengal Culinary Journal</h1>
        </div>
      </header>

      <section className="py-5">
        <div className="container py-4">
          <div className="row g-4 align-items-center mb-5">
            {/* Search */}
            <div className="col-12 col-md-4 order-md-2">
              <div className="position-relative">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="form-control-premium w-100"
                  aria-label="Search articles"
                />
                <FaSearch className="position-absolute end-3 text-gold" style={{ top: '15px', right: '15px' }} />
              </div>
            </div>

            {/* Category selection */}
            <div className="col-12 col-md-8 order-md-1">
              <div className="d-flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`btn px-4 py-2 text-uppercase fw-semibold rounded-0 border-0 ${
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
            </div>
          </div>

          {/* Blogs Grid */}
          {filteredBlogs.length > 0 ? (
            <div className="row g-4 fade-in-up">
              {filteredBlogs.map((blog) => (
                <div key={blog.id} className="col-12 col-md-6 col-lg-4">
                  <BlogCard blog={blog} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-5 glass-panel">
              <h3 className="font-serif text-gold mb-2">No Articles Found</h3>
              <p className="text-muted mb-4">Adjust your search term or select another category.</p>
              <button onClick={() => { setSearchQuery(''); setActiveCategory('All'); }} className="btn btn-gold px-4 py-2">
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Blog;
