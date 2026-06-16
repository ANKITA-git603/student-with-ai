const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: 6,
    select: false // Exclude password from query results by default
  },
  role: {
    type: String,
    enum: [
      'student', 'teacher', 'parent', 'school', 'coaching', 'college',
      'hod', 'principal', 'librarian', 'shopkeeper', 'gov', 
      'board', 'admin'
    ],
    default: 'student'
  },
  phoneNumber: {
    type: String,
    default: ''
  },
  district: {
    type: String,
    default: ''
  },
  rollNumber: {
    type: String,
    default: ''
  },
  course: {
    type: String,
    default: ''
  },
  institutionType: {
    type: String,
    enum: ['school', 'college', 'coaching', 'none'],
    default: 'none'
  },
  institutionName: {
    type: String,
    default: ''
  },
  // Teacher profile fields (optional)
  verificationStatus: {
    type: String,
    enum: ['Pending', 'Verified', 'Rejected'],
    default: 'Pending'
  },
  subjectExpertise: {
    type: String,
    default: ''
  },
  experience: {
    type: String,
    default: ''
  },
  qualification: {
    type: String,
    default: ''
  },
  profileImage: {
    type: String,
    default: ''
  },
  contactInfo: {
    type: String,
    default: ''
  },
  assignedClasses: {
    type: [String],
    default: []
  },
  xp: {
    type: Number,
    default: 100 // Welcome XP points
  },
  streak: {
    type: Number,
    default: 1
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Pre-save hook: Hash passwords before saving to database
userSchema.pre('save', async function() {
  if (!this.isModified('password')) return;
  
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Compare password method for validation
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
