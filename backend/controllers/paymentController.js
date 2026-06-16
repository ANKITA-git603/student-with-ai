const Razorpay = require('razorpay');
const crypto = require('crypto');
const { logAction } = require('../utils/auditLogger');
const BookPurchase = require('../models/bookPurchaseModel');

// Check if keys exist in process.env, otherwise fallback to mock simulation
const isRazorpayMock = !process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET;

let razorpayInstance = null;
if (!isRazorpayMock) {
  try {
    razorpayInstance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
    console.log("💳 Razorpay SDK initialized successfully.");
  } catch (err) {
    console.error("❌ Failed to initialize Razorpay SDK:", err.message);
  }
} else {
  console.log("⚠️ Razorpay Key settings missing. EduVerse is operating in payment simulation mode.");
}

/**
 * Create a new checkout order
 * POST /api/payment/razorpay/create-order
 */
exports.createOrder = async (req, res) => {
  const { amount, currency } = req.body;
  if (!amount) {
    return res.status(400).json({ success: false, error: 'Amount is required' });
  }

  // Razorpay expects integer amount in lowest currency unit (paise/cents)
  const orderAmount = Math.round(parseFloat(amount) * 100);

  if (isRazorpayMock || !razorpayInstance) {
    console.log("🎟️ [SIMULATION] Created Mock Razorpay Order ID.");
    return res.status(200).json({
      success: true,
      isMock: true,
      orderId: `order_mock_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      amount: orderAmount,
      currency: currency || 'INR',
      keyId: 'rzp_test_mock_key_id'
    });
  }

  try {
    const options = {
      amount: orderAmount,
      currency: currency || 'INR',
      receipt: `receipt_${Date.now()}`,
    };

    const order = await razorpayInstance.orders.create(options);
    res.status(200).json({
      success: true,
      isMock: false,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID
    });
  } catch (error) {
    console.error("Razorpay order creation error:", error);
    res.status(500).json({ success: false, error: 'Razorpay order creation failed.' });
  }
};

/**
 * Verify payment signature
 * POST /api/payment/razorpay/verify-payment
 */
exports.verifyPayment = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, amountPaid, books } = req.body;

  try {
    if (!razorpay_order_id || !razorpay_payment_id) {
      return res.status(400).json({ success: false, error: 'Missing payment signature details' });
    }

    const processPurchases = async () => {
      if (books && Array.isArray(books)) {
        for (const bk of books) {
          const purchaseData = {
            studentId: req.user.id || req.user._id || 'guest',
            studentName: req.user.name || 'Anonymous Student',
            studentEmail: req.user.email || 'student@eduverse.ai',
            bookTitle: bk.title,
            bookAuthor: bk.author || 'Unknown Author',
            price: bk.price,
            quantity: bk.quantity || 1
          };

          if (process.env.DB_MOCK_ACTIVE === 'true') {
            global.mockBookPurchasesStore = global.mockBookPurchasesStore || [];
            global.mockBookPurchasesStore.push({
              _id: `bp_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
              ...purchaseData,
              timestamp: new Date()
            });
          } else {
            await BookPurchase.create(purchaseData);
          }
        }
      }
    };

    if (razorpay_order_id.startsWith('order_mock_') || razorpay_order_id.startsWith('order_fallback_')) {
      console.log("✅ [SIMULATION] Payment verification successful for mock order:", razorpay_order_id);
      
      await processPurchases();

      // Audit log the purchase
      await logAction(
        req.user, 
        'BOOK_CREATE', 
        `Successfully purchased items via Razorpay Simulator (Amount: ₹${amountPaid || 'N/A'})`
      );
      
      return res.status(200).json({ 
        success: true, 
        message: 'Mock Payment verified and processed successfully!' 
      });
    }

    // Real signature validation
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest('hex');

    if (expectedSignature === razorpay_signature) {
      await processPurchases();

      await logAction(
        req.user, 
        'BOOK_CREATE', 
        `Successfully purchased items via Razorpay Gateway (Amount: ₹${amountPaid || 'N/A'}, Signature: Verified)`
      );
      res.status(200).json({ success: true, message: 'Payment verified successfully!' });
    } else {
      res.status(400).json({ success: false, error: 'Invalid payment signature validation failed' });
    }
  } catch (error) {
    console.error("Razorpay signature verification error:", error);
    res.status(500).json({ success: false, error: 'Payment verification failed.' });
  }
};
