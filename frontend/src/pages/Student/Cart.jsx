import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import FloatingAIAssistant from '../../components/ai/FloatingAIAssistant';
import { 
  ShoppingBag, Trash2, Plus, Minus, CreditCard, ShieldCheck, 
  ArrowRight, Loader2, Sparkles, Tag, CheckCircle2, Ticket, X
} from 'lucide-react';
import './Cart.css';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // in percentage
  const [appliedPromoName, setAppliedPromoName] = useState('');
  const [promoError, setPromoError] = useState('');
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  
  // Custom Simulator modal states
  const [showSimModal, setShowSimModal] = useState(false);
  const [simOrderId, setSimOrderId] = useState('');
  const [simAmount, setSimAmount] = useState(0);
  const [simMethod, setSimMethod] = useState('card');
  const [simCardNum, setSimCardNum] = useState('');
  const [simCardExpiry, setSimCardExpiry] = useState('');
  const [simCardCVV, setSimCardCVV] = useState('');
  
  // Payment confirmation success states
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [lastOrderDetails, setLastOrderDetails] = useState(null);

  const [notification, setNotification] = useState(null);
  const navigate = useNavigate();

  // Get active session user
  const userStr = localStorage.getItem('eduverse_user');
  const user = userStr ? JSON.parse(userStr) : null;
  const userId = user ? user.id || user._id : 'guest';

  const showToast = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  useEffect(() => {
    // Load cart items
    const storedCart = localStorage.getItem(`eduverse_cart_${userId}`);
    if (storedCart) {
      setCartItems(JSON.parse(storedCart));
    }
    setLoading(false);
  }, [userId]);

  const updateQuantity = (bookId, delta) => {
    const updated = cartItems.map(item => {
      const itemId = item._id || item.id;
      if (itemId === bookId) {
        const newQty = Math.max(1, (item.quantity || 1) + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    });
    setCartItems(updated);
    localStorage.setItem(`eduverse_cart_${userId}`, JSON.stringify(updated));
  };

  const handleRemove = (bookId, title) => {
    const updated = cartItems.filter(item => {
      const itemId = item._id || item.id;
      return itemId !== bookId;
    });
    setCartItems(updated);
    localStorage.setItem(`eduverse_cart_${userId}`, JSON.stringify(updated));
    showToast(`Removed "${title}" from your Cart.`);
  };

  const applyPromo = (e) => {
    e.preventDefault();
    setPromoError('');
    const code = promoCode.trim().toUpperCase();

    if (code === 'EDUVERSE20') {
      setAppliedDiscount(20);
      setAppliedPromoName('EDUVERSE20 (20% OFF)');
      showToast("Coupon Applied! 20% discount subtracted.");
    } else if (code === 'AISTUDENT') {
      setAppliedDiscount(15);
      setAppliedPromoName('AISTUDENT (15% OFF)');
      showToast("Coupon Applied! 15% discount subtracted.");
    } else {
      setPromoError('Invalid coupon code. Try EDUVERSE20 or AISTUDENT.');
    }
  };

  const removePromo = () => {
    setAppliedDiscount(0);
    setAppliedPromoName('');
    setPromoCode('');
    showToast("Coupon removed.");
  };

  // Prices calculation
  const getSubtotal = () => {
    return cartItems.reduce((acc, item) => {
      const hasDiscount = item.discount > 0;
      const finalPrice = hasDiscount ? (item.price * (100 - item.discount) / 100) : item.price;
      return acc + (finalPrice * (item.quantity || 1));
    }, 0);
  };

  const subtotal = getSubtotal();
  const couponDiscountAmount = (subtotal * appliedDiscount) / 100;
  const deliveryCharges = subtotal > 500 || subtotal === 0 ? 0 : 40;
  const grandTotal = subtotal - couponDiscountAmount + deliveryCharges;

  // Razorpay Checkout flow loader
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) return;
    setCheckoutLoading(true);

    const token = localStorage.getItem('eduverse_token');

    try {
      // 1. Create order on the backend
      const res = await fetch('/api/payment/razorpay/create-order', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          amount: grandTotal,
          currency: 'INR'
        })
      });

      const orderData = await res.json();
      if (!res.ok) throw new Error(orderData.error || 'Failed to initialize payment.');

      // 2. Load SDK script
      const scriptLoaded = await loadRazorpayScript();

      if (!scriptLoaded || orderData.isMock) {
        // If razorpay block or mock, show the custom payment simulator modal
        console.log("Entering dynamic Razorpay Checkout simulation...");
        setSimOrderId(orderData.orderId);
        setSimAmount(grandTotal);
        setShowSimModal(true);
        setCheckoutLoading(false);
        return;
      }

      // 3. Trigger Real Razorpay Overlay
      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'EduVerse AI Inc.',
        description: 'Secure Book Marketplace Checkout',
        image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=100&h=100',
        order_id: orderData.orderId,
        handler: async function (response) {
          try {
            const verifyRes = await fetch('/api/payment/razorpay/verify-payment', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
              },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                amountPaid: grandTotal,
                books: cartItems.map(item => ({
                  title: item.title,
                  author: item.author || 'Unknown Author',
                  price: item.price,
                  quantity: item.quantity || 1
                }))
              })
            });

            const verifyData = await verifyRes.json();
            if (verifyRes.ok && verifyData.success) {
              completeOrderPurchase(response.razorpay_payment_id, 'Razorpay Secure');
            } else {
              showToast("Payment signature verification failed.", "error");
            }
          } catch (err) {
            console.error("Verification error:", err);
            showToast("Failed to verify transaction.", "error");
          }
        },
        prefill: {
          name: user ? user.name : '',
          email: user ? user.email : '',
        },
        theme: {
          color: '#4F46E5'
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
      setCheckoutLoading(false);

    } catch (err) {
      console.error(err);
      showToast(err.message || "Checkout error. Operating mock checkout...", "error");
      
      // Fallback
      setSimOrderId(`order_fallback_${Date.now()}`);
      setSimAmount(grandTotal);
      setShowSimModal(true);
      setCheckoutLoading(false);
    }
  };

  const handleSimulatedPayment = async (e) => {
    e.preventDefault();
    setShowSimModal(false);
    setCheckoutLoading(true);

    const token = localStorage.getItem('eduverse_token');
    const paymentId = `pay_mock_${Date.now().toString().slice(-6)}`;

    // Call verify order
    try {
      const verifyRes = await fetch('/api/payment/razorpay/verify-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token ? `Bearer ${token}` : undefined
        },
        body: JSON.stringify({
          razorpay_order_id: simOrderId,
          razorpay_payment_id: paymentId,
          razorpay_signature: 'mock_signature_data',
          amountPaid: grandTotal,
          books: cartItems.map(item => ({
            title: item.title,
            author: item.author || 'Unknown Author',
            price: item.price,
            quantity: item.quantity || 1
          }))
        })
      });

      const verifyData = await verifyRes.json();
      if (verifyRes.ok && verifyData.success) {
        completeOrderPurchase(paymentId, `Simulator (${simMethod.toUpperCase()})`);
      } else {
        showToast("Payment transaction failed in mock simulation.", "error");
      }
    } catch (err) {
      console.error(err);
      showToast("Error processing verification.", "error");
    } finally {
      setCheckoutLoading(false);
    }
  };

  const completeOrderPurchase = (payId, paymentMethod) => {
    const orderDetails = {
      orderId: simOrderId || `order_${Date.now().toString().slice(-5)}`,
      paymentId: payId,
      items: [...cartItems],
      total: grandTotal,
      couponApplied: appliedPromoName || 'None',
      paymentMethod,
      date: new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
    };

    setLastOrderDetails(orderDetails);
    setPaymentSuccess(true);

    // Clear cart in local storage & memory state
    setCartItems([]);
    localStorage.setItem(`eduverse_cart_${userId}`, JSON.stringify([]));
    showToast("Payment Successful! Books ordered.");
  };

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh', paddingBottom: '80px' }}>
      <Navbar />

      {notification && (
        <div className={`toast-notification ${notification.type === 'error' ? 'error' : ''}`}>
          {notification.message}
        </div>
      )}

      <main className="container cart-page" style={{ marginTop: '40px' }}>
        
        {paymentSuccess && lastOrderDetails ? (
          /* Confirmation Invoice Screen */
          <div className="order-success-card glass-card flex-column flex-center">
            <div className="success-icon-wrap animate-scale">
              <CheckCircle2 size={44} color="var(--color-emerald)" />
            </div>
            
            <h2 className="gradient-text" style={{ fontSize: '2rem', fontWeight: 800, margin: '12px 0 6px 0' }}>Order Placed Successfully!</h2>
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', fontSize: '0.9rem', maxWidth: '450px', marginBottom: '24px' }}>
              Your payment has been verified. Books will be dispatched to your curriculum library coordinates shortly!
            </p>

            <div className="invoice-details glass-panel" style={{ width: '100%', maxWidth: '500px', padding: '20px', borderRadius: '12px', fontSize: '0.85rem' }}>
              <div className="invoice-row"><span className="invoice-label">Invoice ID:</span><strong>{lastOrderDetails.paymentId}</strong></div>
              <div className="invoice-row"><span className="invoice-label">Razorpay Order ID:</span><span>{lastOrderDetails.orderId}</span></div>
              <div className="invoice-row"><span className="invoice-label">Transaction Date:</span><span>{lastOrderDetails.date}</span></div>
              <div className="invoice-row"><span className="invoice-label">Payment Channel:</span><span className="badge-payment">{lastOrderDetails.paymentMethod}</span></div>
              
              <div className="invoice-divider"></div>
              
              <div className="invoice-items-list">
                {lastOrderDetails.items.map((item, idx) => (
                  <div key={idx} className="invoice-item-line flex-between">
                    <span>{item.title} (x{item.quantity})</span>
                    <span>₹{((item.discount > 0 ? (item.price * (100 - item.discount) / 100) : item.price) * item.quantity).toFixed(0)}</span>
                  </div>
                ))}
              </div>

              <div className="invoice-divider"></div>
              
              <div className="invoice-row font-bold" style={{ fontSize: '1rem', color: 'var(--color-emerald)' }}>
                <span>Amount Charged:</span>
                <span>₹{lastOrderDetails.total.toFixed(0)}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '28px' }}>
              <Link to="/marketplace" className="btn-primary" style={{ padding: '10px 24px' }}>Browse More Books</Link>
              <button className="btn-secondary" onClick={() => setPaymentSuccess(false)} style={{ padding: '10px 24px' }}>Back to Cart</button>
            </div>
          </div>
        ) : (
          /* Normal Cart Screen */
          <>
            <div className="cart-header">
              <span className="badge-cart"><ShoppingBag size={12} /> SECURE BOOKOUT TERMINAL</span>
              <h1 className="gradient-text">My Shopping Cart</h1>
              <p className="subtitle">Review recommended textbooks, guides, and courses before checking out.</p>
            </div>

            {cartItems.length === 0 ? (
              <div className="cart-empty-state glass-card flex-column flex-center">
                <div className="empty-icon-wrapper-cart">
                  <ShoppingBag size={32} />
                </div>
                <h3>Your Cart is Empty</h3>
                <p>No books added for checkout. Click below to add recommended course books to your library list.</p>
                <Link to="/marketplace" className="btn-primary flex-center" style={{ gap: '8px', marginTop: '16px' }}>
                  Shop Books <ArrowRight size={16} />
                </Link>
              </div>
            ) : (
              <div className="cart-main-grid">
                
                {/* Cart List */}
                <div className="cart-items-panel">
                  {cartItems.map((item, idx) => {
                    const bookId = item._id || item.id;
                    const finalPrice = item.discount > 0 ? (item.price * (100 - item.discount) / 100).toFixed(0) : item.price;
                    
                    return (
                      <div key={bookId || idx} className="cart-item-card glass-panel">
                        <img 
                          src={item.coverImage || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=150&h=200'} 
                          alt={item.title} 
                          className="cart-book-img"
                        />
                        
                        <div className="cart-item-info flex-column">
                          <div>
                            <div className="tag-cart">{item.category || 'Textbook'}</div>
                            <h4>{item.title}</h4>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Tutor: {item.author}</span>
                          </div>

                          <div className="flex-between" style={{ marginTop: '14px', width: '100%' }}>
                            <div className="qty-controls flex-center">
                              <button className="qty-btn" onClick={() => updateQuantity(bookId, -1)}><Minus size={12} /></button>
                              <span className="qty-val">{item.quantity || 1}</span>
                              <button className="qty-btn" onClick={() => updateQuantity(bookId, 1)}><Plus size={12} /></button>
                            </div>
                            
                            <div className="price-tag-cart flex-column" style={{ alignItems: 'flex-end' }}>
                              <span className="price">₹{(finalPrice * (item.quantity || 1)).toFixed(0)}</span>
                              {item.discount > 0 && <span className="discount">({item.discount}% off)</span>}
                            </div>
                          </div>
                        </div>

                        <button className="remove-item-btn" title="Remove Item" onClick={() => handleRemove(bookId, item.title)}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Billing Summary Panel */}
                <div className="cart-summary-panel flex-column" style={{ gap: '20px' }}>
                  <div className="glass-card summary-card flex-column" style={{ gap: '16px', padding: '24px' }}>
                    <h3 style={{ margin: 0, fontSize: '1.15rem', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '12px' }}>Order Billing Breakup</h3>
                    
                    <div className="summary-row"><span>Cart Subtotal</span><span>₹{subtotal.toFixed(0)}</span></div>
                    
                    {appliedDiscount > 0 && (
                      <div className="summary-row discount-row">
                        <span>Coupon Discount</span>
                        <span>-₹{couponDiscountAmount.toFixed(0)}</span>
                      </div>
                    )}

                    <div className="summary-row"><span>Syllabus Logistics (Delivery)</span><span>{deliveryCharges > 0 ? `₹${deliveryCharges}` : 'FREE'}</span></div>
                    
                    <div className="invoice-divider" style={{ margin: '4px 0' }}></div>
                    
                    <div className="summary-row grand-total font-bold" style={{ fontSize: '1.25rem', color: '#fff' }}>
                      <span>Total (INR)</span>
                      <span>₹{grandTotal.toFixed(0)}</span>
                    </div>

                    <button 
                      className="btn-primary checkout-btn flex-center" 
                      style={{ gap: '8px', padding: '14px', marginTop: '8px' }}
                      onClick={handleCheckout}
                      disabled={checkoutLoading}
                    >
                      {checkoutLoading ? (
                        <Loader2 className="animate-spin" size={18} />
                      ) : (
                        <>
                          Pay with Razorpay <CreditCard size={18} />
                        </>
                      )}
                    </button>
                    
                    <div className="security-badges flex-center" style={{ gap: '6px', color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '6px' }}>
                      <ShieldCheck size={14} color="var(--color-emerald)" />
                      <span>AES-256 Bit Payment Encryption Verified</span>
                    </div>
                  </div>

                  {/* Promo Input Panel */}
                  <div className="glass-card promo-card" style={{ padding: '16px' }}>
                    {appliedPromoName ? (
                      <div className="promo-applied flex-between">
                        <div className="flex-center" style={{ gap: '6px', color: 'var(--color-emerald)', fontSize: '0.85rem' }}>
                          <Ticket size={14} />
                          <span>{appliedPromoName}</span>
                        </div>
                        <button className="remove-promo-btn" onClick={removePromo}>Remove</button>
                      </div>
                    ) : (
                      <form onSubmit={applyPromo} className="promo-form">
                        <input 
                          type="text" 
                          placeholder="PROMO CODE (e.g. EDUVERSE20)" 
                          className="auth-input promo-input"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                        />
                        <button type="submit" className="btn-secondary apply-btn">Apply</button>
                      </form>
                    )}
                    {promoError && <p className="promo-error-msg" style={{ color: '#f87171', fontSize: '0.75rem', margin: '6px 0 0 0' }}>{promoError}</p>}
                  </div>
                </div>

              </div>
            )}
          </>
        )}

      </main>

      {/* RAZORPAY SIMULATOR MODAL OVERLAY */}
      {showSimModal && (
        <div className="sim-backdrop flex-center">
          <div className="sim-modal-card glass-card">
            <div className="sim-header flex-between">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div className="razorpay-logo">rzp</div>
                <div className="title-block">
                  <h4 style={{ margin: 0, fontSize: '0.95rem' }}>Razorpay Checkout</h4>
                  <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)' }}>OrderID: {simOrderId}</span>
                </div>
              </div>
              <button className="close-sim-btn" onClick={() => setShowSimModal(false)}><X size={18} /></button>
            </div>

            <div className="sim-amount-banner flex-between">
              <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>EduVerse Book Store</span>
              <strong style={{ fontSize: '1.15rem' }}>₹{simAmount.toFixed(0)}</strong>
            </div>

            <form onSubmit={handleSimulatedPayment} className="sim-form flex-column" style={{ gap: '14px' }}>
              <div className="payment-method-selector flex-center">
                {['card', 'upi', 'netbanking'].map(method => (
                  <button 
                    key={method}
                    type="button"
                    className={`method-tab ${simMethod === method ? 'active' : ''}`}
                    onClick={() => setSimMethod(method)}
                  >
                    {method.toUpperCase()}
                  </button>
                ))}
              </div>

              {simMethod === 'card' && (
                <div className="card-fields-grid flex-column" style={{ gap: '10px' }}>
                  <div className="form-group flex-column" style={{ gap: '4px' }}>
                    <label>Card Number</label>
                    <input 
                      type="text" 
                      className="auth-input" 
                      placeholder="4111 2222 3333 4444" 
                      value={simCardNum}
                      onChange={e => setSimCardNum(e.target.value.replace(/\D/g, '').slice(0, 16))}
                      required 
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div className="form-group flex-column" style={{ gap: '4px' }}>
                      <label>Expiry Date</label>
                      <input 
                        type="text" 
                        className="auth-input" 
                        placeholder="MM/YY" 
                        value={simCardExpiry}
                        onChange={e => setSimCardExpiry(e.target.value.slice(0, 5))}
                        required 
                      />
                    </div>
                    <div className="form-group flex-column" style={{ gap: '4px' }}>
                      <label>CVV / CVC</label>
                      <input 
                        type="password" 
                        className="auth-input" 
                        placeholder="•••" 
                        value={simCardCVV}
                        onChange={e => setSimCardCVV(e.target.value.replace(/\D/g, '').slice(0, 3))}
                        required 
                      />
                    </div>
                  </div>
                </div>
              )}

              {simMethod === 'upi' && (
                <div className="form-group flex-column" style={{ gap: '4px' }}>
                  <label>Virtual Payment Address (UPI VPA)</label>
                  <input type="text" className="auth-input" placeholder="e.g. user@oksbi" required />
                </div>
              )}

              {simMethod === 'netbanking' && (
                <div className="form-group flex-column" style={{ gap: '4px' }}>
                  <label>Select Authorized Bank</label>
                  <select className="auth-input" style={{ cursor: 'pointer' }}>
                    <option>State Bank of India</option>
                    <option>HDFC Bank</option>
                    <option>ICICI Bank</option>
                    <option>Axis Bank</option>
                  </select>
                </div>
              )}

              <button type="submit" className="btn-primary pay-submit-btn">
                Simulate Payment Signature Verification
              </button>
            </form>
          </div>
        </div>
      )}

      <FloatingAIAssistant />
    </div>
  );
};

export default Cart;
