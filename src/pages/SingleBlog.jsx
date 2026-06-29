import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaCalendarAlt, FaUser, FaTag, FaArrowLeft, FaHeart, FaShareAlt, FaComments } from 'react-icons/fa';
import { blogs } from '../data/blogs';
import { useForm } from '../hooks/useForm';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const validateComment = (values) => {
  const errors = {};
  if (!values.name || values.name.trim() === '') {
    errors.name = 'Name is required';
  }
  if (!values.email) {
    errors.email = 'Email is required';
  } else if (!/\S+@\S+\.\S+/.test(values.email)) {
    errors.email = 'Please enter a valid email';
  }
  if (!values.comment || values.comment.trim() === '') {
    errors.comment = 'Comment cannot be empty';
  }
  return errors;
};

export const SingleBlog = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [likes, setLikes] = useState(24);
  const [hasLiked, setHasLiked] = useState(false);
  const [comments, setComments] = useState([
    { name: 'Amitav Ghosh', date: 'June 16, 2026', text: 'This was an incredibly researched article. Sourcing historical spice paths is what makes cuisine truly fine-dining.' },
    { name: 'Jhumpa Lahiri', date: 'June 17, 2026', text: 'Beautiful narrative style! I cannot wait to try the fresh coconut milk simmered Prawn Curry next weekend.' }
  ]);
  const [commentSuccess, setCommentSuccess] = useState(false);

  const {
    values,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    resetForm
  } = useForm({ name: '', email: '', comment: '' }, validateComment);

  // Load blog item
  useEffect(() => {
    const foundBlog = blogs.find(b => b.id === id);
    setBlog(foundBlog || null);
    setHasLiked(false);
    setLikes(Math.floor(10 + Math.random() * 50));
    setCommentSuccess(false);
  }, [id]);

  // Scroll Progress indicator
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const scrolled = (window.scrollY / totalScroll) * 100;
        setScrollProgress(scrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!blog) {
    return (
      <div className="container py-5 text-center my-5">
        <h1 className="font-serif text-white display-4">Article Not Found</h1>
        <p className="text-muted mb-4">The journal article you requested does not exist in our historical archive.</p>
        <Link to="/blog" className="btn btn-gold px-4 py-2 text-uppercase font-serif">
          Return to Journal
        </Link>
      </div>
    );
  }

  const { title, content, date, category, readTime, author, image, tags } = blog;
  const relatedBlogs = blogs.filter(b => b.id !== id).slice(0, 2);

  const handleLike = () => {
    if (!hasLiked) {
      setLikes(prev => prev + 1);
      setHasLiked(true);
    } else {
      setLikes(prev => prev - 1);
      setHasLiked(false);
    }
  };

  const handleCommentSubmit = (formValues) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newComm = {
          name: formValues.name,
          date: 'Just now',
          text: formValues.comment
        };
        setComments(prev => [...prev, newComm]);
        setCommentSuccess(true);
        resetForm();
        resolve(true);
      }, 1000);
    });
  };

  return (
    <div className="single-blog bg-dark pb-5">
      {/* Scroll Progress Bar */}
      <div
        className="position-fixed top-0 start-0 bg-gold"
        style={{
          height: '4px',
          width: `${scrollProgress}%`,
          zIndex: 1050,
          transition: 'width 0.1s ease-out',
          marginTop: 'var(--header-height)'
        }}
        role="progressbar"
        aria-label="Reading progress"
        aria-valuenow={scrollProgress}
        aria-valuemin="0"
        aria-valuemax="100"
      />

      <div className="container py-5">
        <Link to="/blog" className="btn text-gold d-inline-flex align-items-center gap-2 mb-4 p-0 text-decoration-none text-uppercase fw-semibold" style={{ fontSize: '0.8rem', letterSpacing: '0.1em' }}>
          <FaArrowLeft /> Back to Journal
        </Link>

        <div className="row g-5">
          {/* Main Article Content */}
          <main className="col-12 col-lg-8">
            <article>
              {/* Header */}
              <span className="badge bg-gold text-dark px-2.5 py-1.5 text-uppercase fw-semibold mb-3" style={{ fontSize: '0.7rem' }}>
                {category}
              </span>
              <h1 className="display-4 font-serif text-white mb-3" style={{ lineHeight: '1.2' }}>{title}</h1>
              
              <div className="d-flex flex-wrap gap-4 text-muted mb-4 pb-4 border-bottom border-secondary" style={{ fontSize: '0.85rem' }}>
                <span className="d-inline-flex align-items-center gap-1.5">
                  <FaUser className="text-gold" /> Written by {author}
                </span>
                <span className="d-inline-flex align-items-center gap-1.5">
                  <FaCalendarAlt className="text-gold" /> {date}
                </span>
                <span>{readTime}</span>
              </div>

              {/* Cover Image */}
              <div className="img-lazy-wrapper border border-gold mb-5" style={{ height: '400px' }}>
                <img
                  src={image}
                  alt={title}
                  className="w-100 h-100 object-fit-cover"
                  loading="lazy"
                />
              </div>

              {/* Rich Text Body */}
              <div className="text-white-50 fs-5 mb-5" style={{ lineHeight: '1.9', fontSize: '1.05rem', whiteSpace: 'pre-line' }}>
                {content}
              </div>

              {/* Article Footer (Tags and Social actions) */}
              <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-4 py-4 border-top border-bottom border-secondary mb-5">
                <div className="d-flex flex-wrap align-items-center gap-2">
                  <FaTag className="text-gold me-2" />
                  {tags.map((tag) => (
                    <span key={tag} className="badge bg-transparent border border-secondary text-muted rounded-0 px-2 py-1 small">
                      #{tag}
                    </span>
                  ))}
                </div>
                
                <div className="d-flex gap-3">
                  <button onClick={handleLike} className={`btn btn-sm d-inline-flex align-items-center gap-1.5 border-0 ${hasLiked ? 'text-gold' : 'text-muted'}`}>
                    <FaHeart size={16} /> Like ({likes})
                  </button>
                  <button className="btn btn-sm d-inline-flex align-items-center gap-1.5 text-muted border-0" aria-label="Share article link">
                    <FaShareAlt size={16} /> Share
                  </button>
                </div>
              </div>

              {/* Comments Section */}
              <section className="mb-5">
                <h3 className="h4 font-serif text-white mb-4 d-inline-flex align-items-center gap-2">
                  <FaComments className="text-gold" /> Discussion ({comments.length})
                </h3>

                <div className="d-flex flex-column gap-4 mb-5">
                  {comments.map((comm, idx) => (
                    <div key={idx} className="p-4 bg-black border border-secondary">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <h4 className="h6 text-gold mb-0 font-serif fw-bold">{comm.name}</h4>
                        <span className="text-muted small" style={{ fontSize: '0.75rem' }}>{comm.date}</span>
                      </div>
                      <p className="text-white-50 mb-0 small" style={{ lineHeight: '1.6' }}>{comm.text}</p>
                    </div>
                  ))}
                </div>

                {/* Add Comment Form */}
                <div className="glass-panel p-4 p-md-5">
                  {commentSuccess ? (
                    <div className="text-center text-success">
                      <h4 className="font-serif mb-2 text-success">Comment Dispatched</h4>
                      <p className="text-muted small mb-0">Your commentary is published successfully below.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit(handleCommentSubmit)} noValidate>
                      <h4 className="h5 text-gold font-serif mb-4">Add Your Perspective</h4>
                      
                      <div className="row">
                        <div className="col-12 col-md-6">
                          <Input
                            label="Full Name"
                            id="comm-name"
                            name="name"
                            value={values.name}
                            onChange={handleChange}
                            error={errors.name}
                            placeholder="E.g. Jhumpa Lahiri"
                            required
                            disabled={isSubmitting}
                          />
                        </div>
                        <div className="col-12 col-md-6">
                          <Input
                            label="Email Address"
                            id="comm-email"
                            name="email"
                            type="email"
                            value={values.email}
                            onChange={handleChange}
                            error={errors.email}
                            placeholder="E.g. jhumpa@mit.edu"
                            required
                            disabled={isSubmitting}
                          />
                        </div>
                      </div>

                      <div className="mb-4">
                        <label htmlFor="comm-text" className="form-label-premium">Commentary <span className="text-danger">*</span></label>
                        <textarea
                          id="comm-text"
                          name="comment"
                          value={values.comment}
                          onChange={handleChange}
                          rows="4"
                          className={`form-control-premium w-100 ${errors.comment ? 'border-danger' : ''}`}
                          placeholder="Type your review, inquiry, or discussion point here..."
                          required
                          disabled={isSubmitting}
                        />
                        {errors.comment && (
                          <div className="text-danger mt-1 small" style={{ fontSize: '0.8rem' }}>
                            {errors.comment}
                          </div>
                        )}
                      </div>

                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        variant="gold"
                        className="w-100 py-3"
                      >
                        {isSubmitting ? 'Posting Comment...' : 'Post Commentary'}
                      </Button>
                    </form>
                  )}
                </div>
              </section>
            </article>
          </main>

          {/* Right Sidebar: Related Articles */}
          <aside className="col-12 col-lg-4">
            <div className="sticky-top" style={{ top: '100px', zIndex: 10 }}>
              <h3 className="h5 text-gold font-serif mb-4 pb-2 border-bottom border-secondary">Related Chronicles</h3>
              
              <div className="d-flex flex-column gap-4">
                {relatedBlogs.map((rel) => (
                  <Link key={rel.id} to={`/blog/${rel.id}`} className="text-decoration-none group d-block bg-black border border-secondary p-3 hover-gold-border transition-smooth">
                    <div className="img-lazy-wrapper mb-3" style={{ height: '150px' }}>
                      <img
                        src={rel.image}
                        alt={rel.title}
                        className="w-100 h-100 object-fit-cover"
                        loading="lazy"
                      />
                    </div>
                    <span className="text-gold text-uppercase fw-semibold mb-1 d-block" style={{ fontSize: '0.65rem' }}>
                      {rel.category}
                    </span>
                    <h4 className="h6 text-white font-serif fw-bold mb-2 hover-gold" style={{ lineHeight: '1.4' }}>
                      {rel.title}
                    </h4>
                    <span className="text-muted small" style={{ fontSize: '0.75rem' }}>{rel.date}</span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default SingleBlog;
