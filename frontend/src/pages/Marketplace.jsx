import React, { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import HeroSpotlight from '../components/marketplace/HeroSpotlight';
import BookCard from '../components/marketplace/BookCard';
import FloatingAIAssistant from '../components/ai/FloatingAIAssistant';
import { 
  Sparkles, Loader2, Plus, X, Tag, User, IndianRupee, Image, 
  Search, Mic, MicOff, Heart, ShoppingBag, ShieldCheck, CheckCircle2, 
  CreditCard, ArrowRight, BookOpen, Truck 
} from 'lucide-react';

function Marketplace() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showListModal, setShowListModal] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  
  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [voiceListening, setVoiceListening] = useState(false);
  const navigate = useNavigate();
  const userStr = localStorage.getItem('eduverse_user');
  const user = userStr ? JSON.parse(userStr) : null;
  const userId = user ? user.id || user._id : 'guest';

  const [wishlist, setWishlist] = useState(() => {
    const stored = localStorage.getItem(`eduverse_wishlist_${userId}`);
    return stored ? JSON.parse(stored) : [];
  });

  // Listing Form State
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [price, setPrice] = useState('');
  const [type, setType] = useState('used-book');
  const [coverImage, setCoverImage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Payment Sim State
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');
  const [paymentLoading, setPaymentLoading] = useState(false);

  const [notification, setNotification] = useState(null);

  const showToast = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const fetchBooks = async () => {
    try {
      const response = await fetch('/api/books');
      const data = await response.json();
      setBooks(data);
    } catch (error) {
      console.error("Failed to fetch books:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Voice Search Simulation
  const handleVoiceSearch = () => {
    setVoiceListening(true);
    showToast("AI Voice Assistant: Listening for book title or class...", "info");
    
    setTimeout(() => {
      setVoiceListening(false);
      setSearchQuery("Mathematics Class 10");
      showToast("AI recognized: 'Mathematics Class 10'!", "success");
    }, 2500);
  };

  // Toggle Wishlist
  const handleToggleWishlist = (book) => {
    const bookId = book._id || book.id;
    let updated;
    if (wishlist.includes(bookId)) {
      updated = wishlist.filter(id => id !== bookId);
      showToast(`Removed "${book.title}" from your wishlist.`, "info");
    } else {
      updated = [...wishlist, bookId];
      showToast(`Added "${book.title}" to your wishlist!`, "success");
    }
    setWishlist(updated);
    localStorage.setItem(`eduverse_wishlist_${userId}`, JSON.stringify(updated));
  };

  // List book submission (Shopkeeper)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage('');

    const token = localStorage.getItem('eduverse_token');
    if (!token) {
      setErrorMessage('You must be signed in to list or sell items.');
      setSubmitting(false);
      return;
    }

    try {
      const response = await fetch('/api/books', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title,
          author,
          price: parseFloat(price),
          type,
          coverImage: coverImage || undefined
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to list book');
      }

      setBooks(prev => [data, ...prev]);
      setShowListModal(false);
      setTitle('');
      setAuthor('');
      setPrice('');
      setCoverImage('');
      setType('used-book');
      showToast("Book listed on Marketplace successfully!");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  // Checkout Sim Submission
  const handleProcessPayment = (e) => {
    e.preventDefault();
    setPaymentLoading(true);
    setTimeout(() => {
      setPaymentLoading(false);
      setPaymentSuccess(true);
      showToast("Order placed successfully!", "success");
    }, 2000);
  };

  const handleStartCheckout = (book) => {
    const storedCart = localStorage.getItem(`eduverse_cart_${userId}`);
    let cart = storedCart ? JSON.parse(storedCart) : [];
    const bookId = book._id || book.id;
    const exists = cart.find(item => item._id === bookId || item.id === bookId);
    if (!exists) {
      cart.push({ ...book, quantity: 1 });
      localStorage.setItem(`eduverse_cart_${userId}`, JSON.stringify(cart));
    }
    navigate('/cart');
  };

  // Filters calculation
  const filteredBooks = books.filter(book => {
    const matchesSearch = 
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (book.subject && book.subject.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesClass = 
      selectedClass === 'All' || 
      (book.schoolClass && book.schoolClass.toLowerCase().includes(selectedClass.toLowerCase()));

    const matchesCategory = 
      selectedCategory === 'All' || 
      (book.category && book.category.toLowerCase() === selectedCategory.toLowerCase()) ||
      (book.type && book.type.toLowerCase() === selectedCategory.toLowerCase());

    return matchesSearch && matchesClass && matchesCategory;
  });

  // Calculate discounted book price
  const getDiscountedPrice = (book) => {
    if (!book) return 0;
    return book.discount > 0 
      ? (book.price * (100 - book.discount) / 100).toFixed(0) 
      : book.price;
  };

  // Related books calculation
  const getRelatedBooks = (book) => {
    if (!book) return [];
    return books.filter(b => 
      (b._id || b.id) !== (book._id || book.id) && 
      (b.subject === book.subject || b.schoolClass === book.schoolClass)
    ).slice(0, 3);
  };

  return (
    <>
      <Navbar />

      {notification && (
        <div className={`toast-notification ${notification.type}`} style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          padding: '16px 24px',
          borderRadius: '12px',
          background: notification.type === 'error' ? 'rgba(239, 68, 68, 0.95)' : 'rgba(79, 70, 229, 0.95)',
          color: 'white',
          boxShadow: '0 12px 32px rgba(0,0,0,0.3)',
          zIndex: 99999,
          fontWeight: 600
        }}>
          {notification.message}
        </div>
      )}
      
      <main className="container grid-12" style={{ marginTop: 'var(--spacing-8)' }}>
        <div style={{ gridColumn: 'span 3' }}>
          <Sidebar />

          {/* Quick Categories filter inside sidebar */}
          <div className="glass-card" style={{ marginTop: '20px', padding: '16px' }}>
            <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '12px' }}>Smart Filters</h3>
            
            <div className="flex-column" style={{ gap: '10px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Target Class</label>
                <select 
                  className="auth-input" 
                  value={selectedClass} 
                  onChange={(e) => setSelectedClass(e.target.value)}
                  style={{ width: '100%', fontSize: '0.85rem' }}
                >
                  <option value="All">All Classes</option>
                  <option value="Class 7">Class 7</option>
                  <option value="Class 9">Class 9</option>
                  <option value="Class 10">Class 10</option>
                  <option value="Class 11">Class 11</option>
                  <option value="Class 12">Class 12</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '4px' }}>Catalog Category</label>
                <select 
                  className="auth-input" 
                  value={selectedCategory} 
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  style={{ width: '100%', fontSize: '0.85rem' }}
                >
                  <option value="All">All Publications</option>
                  <option value="school-book">School Book Recommendations</option>
                  <option value="used-book">Used Textbook listings</option>
                  <option value="digital-notes">Revision Notes & PDFs</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        
        <div style={{ gridColumn: 'span 9', paddingBottom: 'var(--spacing-16)' }}>
          <HeroSpotlight />
          
          <div className="flex-between" style={{ marginBottom: 'var(--spacing-6)' }}>
            <div>
              <h2 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
                <Sparkles size={20} className="gradient-text" />
                EduVerse Marketplace
              </h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
                Compare local shopkeepers, read syllabus notes, and purchase recommended materials.
              </p>
            </div>

            <div className="flex-center" style={{ gap: '12px' }}>
              {/* Smart search with AI voice mic */}
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <input 
                  type="text" 
                  className="auth-input" 
                  placeholder="Smart search (e.g. NCERT, Physics)..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ paddingRight: '40px', width: '220px', fontSize: '0.85rem' }}
                />
                <button 
                  onClick={handleVoiceSearch}
                  style={{
                    position: 'absolute',
                    right: '10px',
                    background: 'none',
                    border: 'none',
                    color: voiceListening ? 'var(--color-pink)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    animation: voiceListening ? 'pulse 1.2s infinite' : 'none'
                  }}
                >
                  {voiceListening ? <MicOff size={16} /> : <Mic size={16} />}
                </button>
              </div>

              <button 
                className="btn-primary" 
                style={{ 
                  padding: '8px 16px', 
                  fontSize: '0.9rem', 
                  borderRadius: '10px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
                onClick={() => setShowListModal(true)}
              >
                <Plus size={16} />
                List Book/Notes
              </button>
            </div>
          </div>

          {loading ? (
            <div className="flex-center" style={{ height: '300px', flexDirection: 'column', gap: '16px' }}>
              <Loader2 className="gradient-text animate-spin" size={40} />
              <p style={{ color: 'var(--text-muted)' }}>EduVerse AI is fetching your recommendations...</p>
            </div>
          ) : filteredBooks.length === 0 ? (
            <div className="flex-center" style={{ height: '240px', flexDirection: 'column', gap: '12px', background: 'rgba(255,255,255,0.01)', border: '1px dashed rgba(255,255,255,0.08)', borderRadius: '16px' }}>
              <BookOpen size={40} style={{ color: 'var(--text-muted)' }} />
              <p style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>No matching books or revision sheets found.</p>
              <button className="btn-secondary" style={{ padding: '6px 16px', fontSize: '0.8rem' }} onClick={() => { setSearchQuery(''); setSelectedClass('All'); setSelectedCategory('All'); }}>Clear Filters</button>
            </div>
          ) : (
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', 
              gap: 'var(--spacing-6)' 
            }}>
              {filteredBooks.map(book => (
                <BookCard 
                  key={book._id || book.id} 
                  book={book} 
                  onViewDetails={setSelectedBook}
                  onToggleWishlist={handleToggleWishlist}
                  isWishlisted={wishlist.includes(book._id || book.id)}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Book details split screen modal */}
      {selectedBook && !showPaymentModal && (
        <div className="modal-backdrop flex-center" style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          background: 'rgba(0, 0, 0, 0.85)', backdropFilter: 'blur(10px)', zIndex: 10000
        }}>
          <div className="glass-card" style={{
            width: '90%', maxWidth: '850px', background: 'rgba(17, 22, 34, 0.95)',
            border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '20px',
            padding: '32px', position: 'relative', overflow: 'hidden', maxHeight: '90vh', overflowY: 'auto'
          }}>
            <button 
              style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
              onClick={() => setSelectedBook(null)}
            >
              <X size={24} />
            </button>

            {/* Split Screen layout */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '32px' }}>
              
              {/* Left Column: Image, Stock, Delivery */}
              <div className="flex-column" style={{ gap: '16px' }}>
                <img 
                  src={selectedBook.coverImage} 
                  alt={selectedBook.title} 
                  style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 12px 32px rgba(0,0,0,0.4)' }}
                />

                <div className="flex-between" style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '10px', fontSize: '0.85rem' }}>
                  <span className="flex-center gap-1"><Truck size={14} color="var(--color-cyan)" /> {selectedBook.deliveryStatus || 'Free Delivery'}</span>
                  <span style={{ 
                    fontWeight: 700, 
                    color: (selectedBook.quantity || 1) <= 3 ? 'var(--color-pink)' : 'var(--color-emerald)' 
                  }}>
                    {(selectedBook.quantity || 1) <= 3 ? `Only ${selectedBook.quantity} Left!` : 'In Stock'}
                  </span>
                </div>

                {/* AI matching recommendation */}
                <div style={{ background: 'rgba(79, 70, 229, 0.06)', border: '1px solid rgba(79,70,229,0.2)', padding: '14px', borderRadius: '10px' }}>
                  <h4 style={{ margin: '0 0 4px 0', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px' }} className="gradient-text">
                    <Sparkles size={14} /> AI Recommendation Insights
                  </h4>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                    Compatible with CBSE Class 10 curriculum structure. 98% of students in your batch found this reference book extremely helpful for board preparations.
                  </p>
                </div>
              </div>

              {/* Right Column: Title, Price, Description, Seller, Recommendations */}
              <div className="flex-column" style={{ gap: '16px', textAlign: 'left' }}>
                <div>
                  <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--color-indigo)', fontWeight: 700 }}>
                    {selectedBook.category || 'Textbook'} | {selectedBook.subject || 'General'}
                  </span>
                  <h1 style={{ fontSize: '1.8rem', fontWeight: 800, margin: '4px 0 8px 0', color: 'var(--text-primary)', lineHeight: 1.2 }}>
                    {selectedBook.title}
                  </h1>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>Written by <strong style={{ color: 'var(--text-secondary)' }}>{selectedBook.author}</strong></p>
                </div>

                <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', color: '#FCD34D', gap: '4px', fontSize: '0.9rem', fontWeight: 'bold' }}>
                    <Heart size={14} fill="currentColor" color="var(--color-pink)" /> {selectedBook.rating || 5.0} <span style={{ color: 'var(--text-muted)' }}>({selectedBook.reviews || 0} reviews)</span>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>ISBN: {selectedBook.isbn || 'N/A'}</span>
                </div>

                {/* Price Display */}
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
                  {selectedBook.discount > 0 ? (
                    <>
                      <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)' }}>₹{getDiscountedPrice(selectedBook)}</span>
                      <span style={{ fontSize: '1.1rem', textDecoration: 'line-through', color: 'var(--text-muted)' }}>₹{selectedBook.price}</span>
                      <span style={{ fontSize: '0.9rem', color: 'var(--color-pink)', fontWeight: 'bold' }}>({selectedBook.discount}% Off)</span>
                    </>
                  ) : (
                    <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)' }}>₹{selectedBook.price}</span>
                  )}
                </div>

                {/* Description */}
                <div>
                  <h4 style={{ margin: '0 0 6px 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Product Description</h4>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                    {selectedBook.description || "Comprehensive syllabus workbook recommended by key schools to boost learning and help students prepare for upcoming tests."}
                  </p>
                </div>

                {/* Seller specs */}
                <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)', padding: '12px 16px', borderRadius: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Verified Shopkeeper</span>
                    <strong style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{selectedBook.sellerDetails?.name || 'Gupta Book Store'}</strong>
                  </div>
                  <span className="flex-center" style={{ gap: '4px', fontSize: '0.8rem', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--color-emerald)', padding: '4px 10px', borderRadius: '6px', fontWeight: 'bold' }}>
                    <ShieldCheck size={14} /> {selectedBook.sellerDetails?.rating || '4.8'} Seller Rating
                  </span>
                </div>

                {/* School recommendations */}
                {selectedBook.schoolRecommendations && selectedBook.schoolRecommendations.length > 0 && (
                  <div>
                    <h4 style={{ margin: '0 0 6px 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Recommended by Local Institutions:</h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {selectedBook.schoolRecommendations.map((sch, i) => (
                        <span key={i} style={{ fontSize: '0.75rem', background: 'rgba(6, 182, 212, 0.08)', color: 'var(--color-cyan)', border: '1px solid rgba(6,182,212,0.2)', padding: '3px 8px', borderRadius: '6px', fontWeight: 600 }}>
                          🎓 {sch}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action buttons */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginTop: '10px' }}>
                  <button 
                    className="btn-secondary flex-center" 
                    style={{ padding: '12px', borderRadius: '10px', gap: '8px' }}
                    onClick={() => handleToggleWishlist(selectedBook)}
                  >
                    <Heart size={16} fill={wishlist.includes(selectedBook._id || selectedBook.id) ? "var(--color-pink)" : "none"} color="var(--color-pink)" /> 
                    {wishlist.includes(selectedBook._id || selectedBook.id) ? 'Saved' : 'Wishlist'}
                  </button>
                  <button 
                    className="btn-primary flex-center" 
                    style={{ padding: '12px', borderRadius: '10px', gap: '8px' }}
                    onClick={() => handleStartCheckout(selectedBook)}
                  >
                    <ShoppingBag size={16} /> Buy Now
                  </button>
                </div>
              </div>

            </div>

            {/* Related items shelf */}
            <div style={{ marginTop: '30px', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '24px' }}>
              <h3 style={{ fontSize: '1.1rem', margin: '0 0 16px 0', fontWeight: 700 }} className="flex-center gap-2">
                <BookOpen size={16} className="gradient-text" /> Students also purchased (Related Publications)
              </h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                {getRelatedBooks(selectedBook).length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', gridColumn: 'span 3' }}>No similar books mapped for this subject catalog yet.</p>
                ) : (
                  getRelatedBooks(selectedBook).map(rel => (
                    <div 
                      key={rel._id || rel.id} 
                      onClick={() => setSelectedBook(rel)}
                      style={{
                        background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.03)', borderRadius: '10px',
                        padding: '10px', cursor: 'pointer', display: 'flex', gap: '10px'
                      }}
                      className="related-hover"
                    >
                      <img src={rel.coverImage} alt={rel.title} style={{ width: '40px', height: '54px', objectFit: 'cover', borderRadius: '4px' }} />
                      <div style={{ textAlign: 'left', overflow: 'hidden' }}>
                        <div style={{ fontWeight: 600, fontSize: '0.8rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{rel.title}</div>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>By {rel.author}</span>
                        <div style={{ fontWeight: 700, fontSize: '0.8rem', color: 'var(--text-primary)', marginTop: '2px' }}>₹{getDiscountedPrice(rel)}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Credit Card checkout simulation Modal */}
      {showPaymentModal && selectedBook && (
        <div className="modal-backdrop flex-center" style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          background: 'rgba(0, 0, 0, 0.85)', backdropFilter: 'blur(10px)', zIndex: 20000
        }}>
          <div className="glass-card" style={{
            width: '90%', maxWidth: '420px', background: 'rgba(17, 22, 34, 0.95)',
            border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '16px',
            padding: '28px', position: 'relative'
          }}>
            <button 
              style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
              onClick={() => { setShowPaymentModal(false); }}
            >
              <X size={20} />
            </button>

            {!paymentSuccess ? (
              <>
                <div className="flex-center" style={{ gap: '8px', marginBottom: '12px' }}>
                  <CreditCard size={20} color="var(--color-indigo)" />
                  <h3 style={{ margin: 0 }} className="gradient-text">Stripe Checkout Simulator</h3>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '20px', textAlign: 'center' }}>
                  Purchasing <strong style={{ color: 'white' }}>{selectedBook.title}</strong> for a total of <strong style={{ color: 'var(--color-emerald)' }}>₹{getDiscountedPrice(selectedBook)}</strong>.
                </p>

                <form onSubmit={handleProcessPayment} className="flex-column" style={{ gap: '14px', textAlign: 'left' }}>
                  <div className="form-group flex-column" style={{ gap: '4px' }}>
                    <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>Cardholder Name</label>
                    <input 
                      type="text" 
                      className="auth-input" 
                      placeholder="Ankita Gupta" 
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      required 
                    />
                  </div>

                  <div className="form-group flex-column" style={{ gap: '4px' }}>
                    <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>Card Number</label>
                    <input 
                      type="text" 
                      className="auth-input" 
                      placeholder="4242 •••• •••• 4242" 
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      maxLength={16}
                      required 
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <div className="form-group flex-column" style={{ gap: '4px' }}>
                      <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>Expiry Date</label>
                      <input 
                        type="text" 
                        className="auth-input" 
                        placeholder="MM/YY" 
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        maxLength={5}
                        required 
                      />
                    </div>
                    <div className="form-group flex-column" style={{ gap: '4px' }}>
                      <label style={{ fontSize: '0.8rem', fontWeight: 600 }}>CVV / CVC</label>
                      <input 
                        type="password" 
                        className="auth-input" 
                        placeholder="•••" 
                        value={cardCVV}
                        onChange={(e) => setCardCVV(e.target.value)}
                        maxLength={3}
                        required 
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="btn-primary flex-center" 
                    disabled={paymentLoading}
                    style={{ padding: '12px', borderRadius: '10px', gap: '8px', marginTop: '10px' }}
                  >
                    {paymentLoading ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      `Pay ₹${getDiscountedPrice(selectedBook)}`
                    )}
                    {!paymentLoading && <ArrowRight size={16} />}
                  </button>
                </form>
              </>
            ) : (
              <div className="flex-center" style={{ flexDirection: 'column', padding: '10px 0', gap: '16px' }}>
                <CheckCircle2 size={56} color="var(--color-emerald)" style={{ animation: 'scaleUp 0.3s ease-out' }} />
                
                <div style={{ textAlign: 'center' }}>
                  <h3 style={{ margin: '0 0 6px 0' }} className="gradient-text">Payment Successful!</h3>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Your order was successfully transmitted to <strong>{selectedBook.sellerDetails?.name || 'Gupta Book Store'}</strong>.
                  </p>
                </div>

                <div style={{ width: '100%', background: 'rgba(255,255,255,0.02)', padding: '12px', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', fontSize: '0.8rem', textAlign: 'left' }}>
                  <div style={{ color: 'var(--text-muted)' }}>Order ID: <strong style={{ color: 'white' }}>EV-ORD-{Date.now().toString().slice(-6)}</strong></div>
                  <div style={{ color: 'var(--text-muted)', marginTop: '4px' }}>Shipping: <strong style={{ color: 'white' }}>{selectedBook.deliveryStatus || 'Free Delivery'}</strong></div>
                  <div style={{ color: 'var(--text-muted)', marginTop: '4px' }}>Tracking: <strong style={{ color: 'var(--color-indigo)' }}>TRK-{Math.floor(Math.random() * 900000) + 100000}</strong></div>
                </div>

                <button 
                  className="btn-primary" 
                  style={{ width: '100%', padding: '10px' }} 
                  onClick={() => { setShowPaymentModal(false); setSelectedBook(null); }}
                >
                  Return to Library
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {showListModal && (
        <div className="modal-backdrop flex-center" style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0, 0, 0, 0.75)',
          backdropFilter: 'blur(10px)',
          zIndex: 1000
        }}>
          <div className="glass-card" style={{
            width: '90%',
            maxWidth: '500px',
            background: 'rgba(17, 22, 34, 0.9)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            padding: '24px',
            position: 'relative',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)'
          }}>
            <button 
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'none',
                border: 'none',
                color: 'var(--text-secondary)',
                cursor: 'pointer'
              }}
              onClick={() => setShowListModal(false)}
            >
              <X size={20} />
            </button>

            <h2 className="gradient-text" style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '8px' }}>
              List Book or Notes
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px' }}>
              Sell your used textbooks or share study notes dynamically on the marketplace.
            </p>

            {errorMessage && (
              <div className="error-message" style={{ marginBottom: '16px', padding: '12px', background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '8px', color: '#ef4444', fontSize: '0.85rem' }}>
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex-column" style={{ gap: '16px' }}>
              <div className="form-group flex-column" style={{ gap: '6px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Title</label>
                <div style={{ position: 'relative' }}>
                  <input 
                    type="text" 
                    className="auth-input" 
                    placeholder="e.g. Introduction to Algorithms"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    style={{ paddingLeft: '36px', width: '100%', boxSizing: 'border-box' }}
                    required
                  />
                  <Tag size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                </div>
              </div>

              <div className="form-group flex-column" style={{ gap: '6px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Author</label>
                <div style={{ position: 'relative' }}>
                  <input 
                    type="text" 
                    className="auth-input" 
                    placeholder="e.g. Thomas H. Cormen"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    style={{ paddingLeft: '36px', width: '100%', boxSizing: 'border-box' }}
                    required
                  />
                  <User size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group flex-column" style={{ gap: '6px' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Price (₹)</label>
                  <div style={{ position: 'relative' }}>
                    <input 
                      type="number" 
                      step="1"
                      className="auth-input" 
                      placeholder="e.g. 150"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      style={{ paddingLeft: '36px', width: '100%', boxSizing: 'border-box' }}
                      required
                    />
                    <IndianRupee size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                  </div>
                </div>

                <div className="form-group flex-column" style={{ gap: '6px' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Category Type</label>
                  <select 
                    className="auth-input" 
                    value={type} 
                    onChange={(e) => setType(e.target.value)}
                    style={{ width: '100%', boxSizing: 'border-box', cursor: 'pointer' }}
                  >
                    <option value="used-book">Used Textbook</option>
                    <option value="digital-notes">Digital Notes</option>
                  </select>
                </div>
              </div>

              <div className="form-group flex-column" style={{ gap: '6px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Cover Image URL (Optional)</label>
                <div style={{ position: 'relative' }}>
                  <input 
                    type="url" 
                    className="auth-input" 
                    placeholder="https://images.unsplash.com/..."
                    value={coverImage}
                    onChange={(e) => setCoverImage(e.target.value)}
                    style={{ paddingLeft: '36px', width: '100%', boxSizing: 'border-box' }}
                  />
                  <Image size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                </div>
              </div>

              <button 
                type="submit" 
                className="btn-primary" 
                disabled={submitting} 
                style={{ 
                  width: '100%', 
                  padding: '12px', 
                  borderRadius: '10px', 
                  cursor: 'pointer',
                  fontWeight: 600,
                  marginTop: '10px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                {submitting ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  'List Item'
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      <FloatingAIAssistant />
    </>
  );
}

export default Marketplace;
