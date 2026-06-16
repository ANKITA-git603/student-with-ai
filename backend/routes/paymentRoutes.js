const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

router.post('/razorpay/create-order', paymentController.createOrder);
router.post('/razorpay/verify-payment', protect, paymentController.verifyPayment);

module.exports = router;
