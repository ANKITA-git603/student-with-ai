import React, { useState } from 'react';
import { Star, Plus, Sparkles, Heart, Percent } from 'lucide-react';
import './BookCard.css';

const BookCard = ({ book, onViewDetails, onToggleWishlist, isWishlisted }) => {
  const localUser = localStorage.getItem('eduverse_user');
  const currentUser = localUser ? JSON.parse(localUser) : null;
  
  const isOwner = currentUser && book.owner && (
    book.owner._id === currentUser.id || 
    book.owner === currentUser.id ||
    book.owner.email === currentUser.email
  );

  const discountedPrice = book.discount > 0 
    ? (book.price * (100 - book.discount) / 100).toFixed(0) 
    : book.price;

  return (
    <div className="book-card" onClick={() => onViewDetails && onViewDetails(book)}>
      <div className="book-cover-container" style={{ position: 'relative' }}>
        <img src={book.coverImage} alt={book.title} className="book-cover" />
        
        {/* Wishlist toggle */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist && onToggleWishlist(book);
          }}
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: 'rgba(17, 22, 34, 0.75)',
            border: 'none',
            color: isWishlisted ? 'var(--color-pink)' : 'white',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 10,
            backdropFilter: 'blur(4px)',
            transition: 'transform 0.2s',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
          }}
          className="wishlist-btn-hover"
        >
          <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
        </button>

        {isOwner && (
          <div className="owner-badge" style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            background: 'var(--color-indigo)',
            color: 'white',
            fontSize: '0.7rem',
            padding: '4px 8px',
            borderRadius: '6px',
            fontWeight: 700,
            zIndex: 5,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            Your Listing
          </div>
        )}

        {book.discount > 0 && (
          <div className="discount-badge" style={{
            position: 'absolute',
            bottom: '12px',
            left: '12px',
            background: 'var(--color-pink)',
            color: 'white',
            fontSize: '0.7rem',
            padding: '4px 8px',
            borderRadius: '6px',
            fontWeight: 800,
            zIndex: 5,
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            display: 'flex',
            alignItems: 'center',
            gap: '2px'
          }}>
            <Percent size={10} /> {book.discount}% OFF
          </div>
        )}

        {book.aiMatch && !isOwner && (
          <div className="ai-match-badge" style={{ top: '12px', right: '52px' }}>
            <Sparkles size={12} />
            {book.aiMatch}% Match
          </div>
        )}
      </div>
      
      <div className="book-meta">
        <span className="book-author">{book.author} | <strong style={{ color: 'var(--color-indigo)' }}>{book.subject || 'General'}</strong></span>
        <h4 className="book-title">{book.title}</h4>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="book-rating">
            <Star size={14} fill="currentColor" />
            <strong>{book.rating || 5.0}</strong>
            <span>({book.reviews || 0})</span>
          </div>
          <span style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.05)', padding: '2px 8px', borderRadius: '4px', color: 'var(--text-muted)' }}>
            {book.schoolClass || 'General'}
          </span>
        </div>
      </div>

      <div className="book-footer">
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {book.discount > 0 ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span className="book-price">₹{discountedPrice}</span>
              <span style={{ fontSize: '0.85rem', textDecoration: 'line-through', color: 'var(--text-muted)' }}>₹{book.price}</span>
            </div>
          ) : (
            <span className="book-price">₹{book.price}</span>
          )}
        </div>
        <button 
          className="add-to-cart-btn" 
          aria-label="Add to cart" 
          style={{ cursor: 'pointer' }}
          onClick={(e) => {
            e.stopPropagation();
            onViewDetails && onViewDetails(book);
          }}
        >
          <Plus size={18} />
        </button>
      </div>
    </div>
  );
};

export default BookCard;
