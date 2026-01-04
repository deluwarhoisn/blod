const mongoose = require('mongoose');

const donorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    unique: true,
    match: [/^01[3-9]\d{8}$/, 'Please provide a valid Bangladeshi phone number']
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email']
  },
  bloodGroup: {
    type: String,
    required: [true, 'Blood group is required'],
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
  },
  age: {
    type: Number,
    required: [true, 'Age is required'],
    min: [18, 'Minimum age is 18'],
    max: [65, 'Maximum age is 65']
  },
  gender: {
    type: String,
    required: [true, 'Gender is required'],
    enum: ['পুরুষ', 'মহিলা', 'অন্যান্য']
  },
  area: {
    type: String,
    required: [true, 'Area is required'],
    enum: ['কলমাকান্দা সদর', 'রানীগঞ্জ', 'ঠাকুরাকোনা', 'লেংগুরা', 'অন্যান্য']
  },
  address: {
    type: String,
    required: [true, 'Address is required'],
    maxlength: [200, 'Address cannot exceed 200 characters']
  },
  lastDonation: {
    type: Date,
    default: null
  },
  totalDonations: {
    type: Number,
    default: 0
  },
  available: {
    type: Boolean,
    default: true
  },
  healthStatus: {
    weight: {
      type: Number,
      min: [45, 'Minimum weight is 45 kg']
    },
    hasDisease: {
      type: Boolean,
      default: false
    },
    diseases: [String],
    medications: [String]
  },
  emergencyContact: {
    name: String,
    phone: String,
    relation: String
  },
  isActive: {
    type: Boolean,
    default: true
  },
  registrationDate: {
    type: Date,
    default: Date.now
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for faster searches
donorSchema.index({ bloodGroup: 1, area: 1, available: 1 });
donorSchema.index({ phone: 1 });
donorSchema.index({ name: 'text' });

// Virtual for availability based on last donation
donorSchema.virtual('canDonate').get(function() {
  if (!this.lastDonation) return true;
  
  const daysSinceLastDonation = Math.floor((Date.now() - this.lastDonation) / (1000 * 60 * 60 * 24));
  return daysSinceLastDonation >= 120; // 4 months
});

// Update lastUpdated before saving
donorSchema.pre('save', function(next) {
  this.lastUpdated = new Date();
  next();
});

module.exports = mongoose.model('Donor', donorSchema);