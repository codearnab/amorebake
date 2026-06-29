import React from 'react';
import { Link } from 'react-router-dom';
import { FaExclamationTriangle } from 'react-icons/fa';

export const NotFound = () => {
  return (
    <div
      className="d-flex flex-column align-items-center justify-content-center text-center bg-dark text-white px-3"
      style={{ minHeight: '80vh' }}
    >
      <div className="glass-panel p-5 border-gold text-center" style={{ maxWidth: '500px' }}>
        <FaExclamationTriangle className="text-gold mb-4 animate-bounce" size={64} />
        
        <h1 className="display-4 font-serif text-white mb-2 fw-bold" style={{ fontSize: '2.5rem' }}>
          404 - Lost in Flavor
        </h1>
        
        <p className="text-muted mb-5" style={{ lineHeight: '1.7' }}>
          The page or gastronomic recipe you are searching for is not present in our kitchen logs. It might have been retired or moved.
        </p>
        
        <div className="d-flex flex-column gap-3">
          <Link to="/" className="btn btn-gold py-2.5 px-4 text-uppercase font-serif small w-100" style={{ fontSize: '0.8rem' }}>
            Return to Manor Home
          </Link>
          <Link to="/menu" className="btn btn-gold-outline py-2.5 px-4 text-uppercase font-serif small w-100" style={{ fontSize: '0.8rem' }}>
            Explore Our Menu
          </Link>
        </div>
      </div>
      
      <style>{`
        .animate-bounce {
          animation: bounce 2s infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
};

export default NotFound;
