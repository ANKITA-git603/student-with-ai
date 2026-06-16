const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Book title is required'],
    trim: true
  },
  author: {
    type: String,
    required: [true, 'Author name is required'],
    trim: true
  },
  subject: {
    type: String,
    default: 'General'
  },
  isbn: {
    type: String,
    default: ''
  },
  price: {
    type: Number,
    required: [true, 'Price is required']
  },
  discount: {
    type: Number,
    default: 0
  },
  quantity: {
    type: Number,
    default: 1
  },
  category: {
    type: String,
    default: 'Textbook'
  },
  schoolClass: {
    type: String,
    default: 'General'
  },
  description: {
    type: String,
    default: 'Comprehensive textbook reference recommended for learning and practice.'
  },
  rating: {
    type: Number,
    default: 5.0
  },
  reviews: {
    type: Number,
    default: 0
  },
  coverImage: {
    type: String,
    default: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=300&h=400'
  },
  aiMatch: {
    type: Number,
    default: null
  },
  type: {
    type: String,
    enum: ['used-book', 'digital-notes', 'school-book'],
    default: 'used-book'
  },
  deliveryStatus: {
    type: String,
    default: 'Free Delivery'
  },
  schoolRecommendations: {
    type: [String],
    default: []
  },
  sellerDetails: {
    name: { type: String, default: 'EduVerse Verified Seller' },
    rating: { type: Number, default: 4.8 }
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Book', bookSchema);
