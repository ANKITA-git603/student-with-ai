import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import FloatingAIAssistant from '../../components/ai/FloatingAIAssistant';
import { Heart, ShoppingCart, Trash2, ArrowRight, BookOpen, Loader2, Sparkles } from 'lucide-react';
import './Wishlist.css';

const Wishlist = () => {
  const [books, setBooks] = useState([]);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(null);
  const navigate = useNavigate();

  // Get active session user ID
  const userStr = localStorage.getItem('eduverse_user');
  const user = userStr ? JSON.parse(userStr) : null;
  const userId = user ? user.id || user._id : 'guest';

  const showToast = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 4000);
  };

  useEffect(() => {
    // Fetch all books
    fetch('/api/books')
      .then(res => res.json())
      .then(data => {
        setBooks(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });

    // Load wishlist ids from localstorage
    const storedWishlist = localStorage.getItem(`eduverse_wishlist_${userId}`);
    if (storedWishlist) {
      setWishlistIds(JSON.parse(storedWishlist));
    }
  }, [userId]);

  const handleRemoveFromWishlist = (bookId, title) => {
    const updated = wishlistIds.filter(id => id !== bookId);
    setWishlistIds(updated);
    localStorage.setItem(`eduverse_wishlist_${userId}`, JSON.stringify(updated));
    showToast(`Removed "${title}" from wishlist.`);
  };

  const handleMoveToCart = (book, bookId) => {
    // 1. Remove from wishlist
    const updatedWish = wishlistIds.filter(id => id !== bookId);
    setWishlistIds(updatedWish);
    localStorage.setItem(`eduverse_wishlist_${userId}`, JSON.stringify(updatedWish));

    // 2. Add to cart
    const storedCart = localStorage.getItem(`eduverse_cart_${userId}`);
    let cart = storedCart ? JSON.parse(storedCart) : [];
    
    const exists = cart.find(item => item._id === bookId || item.id === bookId);
    if (!exists) {
      cart.push({ ...book, quantity: 1 });
      localStorage.setItem(`eduverse_cart_${userId}`, JSON.stringify(cart));
      showToast(`Moved "${book.title}" to your Cart!`);
    } else {
      showToast(`"${book.title}" is already in your Cart.`);
    }
  };

  const handleAddAllToCart = () => {
    const storedCart = localStorage.getItem(`eduverse_cart_${userId}`);
    let cart = storedCart ? JSON.parse(storedCart) : [];
    let addedCount = 0;

    wishlistItems.forEach(book => {
      const bookId = book._id || book.id;
      const exists = cart.find(item => item._id === bookId || item.id === bookId);
      if (!exists) {
        cart.push({ ...book, quantity: 1 });
        addedCount++;
      }
    });

    if (addedCount > 0) {
      localStorage.setItem(`eduverse_cart_${userId}`, JSON.stringify(cart));
      // Clear wishlist
      setWishlistIds([]);
      localStorage.setItem(`eduverse_wishlist_${userId}`, JSON.stringify([]));
      showToast(`Added ${addedCount} items to your Cart & cleared wishlist!`);
    } else {
      showToast("All items are already in your Cart!");
    }
  };

  // Find actual book objects for items in wishlist
  const wishlistItems = books.filter(b => wishlistIds.includes(b._id) || wishlistIds.includes(b.id));

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', paddingBottom: '80px' }}>
      <Navbar />

      {notification && (
        <div className="toast-notification">
          {notification}
        </div>
      )}

      <main className="container wishlist-page" style={{ marginTop: '40px' }}>
        
        {/* Header */}
        <div className="wishlist-header">
          <div>
            <div className="badge-wishlist">
              <Heart size={12} fill="var(--color-pink)" color="var(--color-pink)" /> 
              SAVED STUDY PUBLICATIONS
            </div>
            <h1 className="gradient-text">My Curated Wishlist</h1>
            <p className="subtitle">Track textbooks, reference guides, and competitive exam books you intend to study.</p>
          </div>
          {wishlistItems.length > 0 && (
            <button className="btn-primary flex-center" style={{ gap: '8px' }} onClick={handleAddAllToCart}>
              <ShoppingCart size={16} /> Move All to Cart
            </button>
          )}
        </div>

        {loading ? (
          <div className="flex-center" style={{ height: '300px' }}>
            <Loader2 className="animate-spin gradient-text" size={40} />
          </div>
        ) : wishlistItems.length === 0 ? (
          <div className="wishlist-empty-state glass-card flex-column flex-center">
            <div className="empty-icon-wrapper">
              <Heart size={32} />
            </div>
            <h3>Your Wishlist is Empty</h3>
            <p>You haven't saved any books yet. Explore the marketplace to add publications to your curated learning list.</p>
            <Link to="/marketplace" className="btn-primary flex-center" style={{ gap: '8px', marginTop: '16px' }}>
              Browse Marketplace <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="wishlist-grid">
            {wishlistItems.map((book, idx) => {
              const bookId = book._id || book.id;
              const hasDiscount = book.discount > 0;
              const finalPrice = hasDiscount ? (book.price * (100 - book.discount) / 100).toFixed(0) : book.price;

              return (
                <div key={bookId || idx} className="wishlist-item-card glass-card">
                  <div className="wishlist-item-content">
                    <img 
                      src={book.coverImage || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=150&h=200'} 
                      alt={book.title} 
                      className="book-cover-img"
                    />
                    
                    <div className="book-details flex-column">
                      <div>
                        <div className="book-category-tag">{book.category || 'Textbook'}</div>
                        <h3 className="book-title-name">{book.title}</h3>
                        <p className="book-author-name">By {book.author}</p>
                      </div>

                      <div className="book-price-block">
                        <span className="current-price">₹{finalPrice}</span>
                        {hasDiscount && (
                          <>
                            <span className="original-price">₹{book.price}</span>
                            <span className="discount-badge">{book.discount}% OFF</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="wishlist-item-actions">
                    <button 
                      className="btn-primary move-cart-btn flex-center" 
                      style={{ gap: '8px', flex: 1 }}
                      onClick={() => handleMoveToCart(book, bookId)}
                    >
                      <ShoppingCart size={16} /> Add to Cart
                    </button>
                    <button 
                      className="action-icon-btn delete-btn" 
                      title="Remove from Wishlist"
                      onClick={() => handleRemoveFromWishlist(bookId, book.title)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </main>
      <FloatingAIAssistant />
    </div>
  );
};

export default Wishlist;
