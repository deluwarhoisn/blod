const mongoose = require('mongoose');

const bloodRequestSchema = new mongoose.Schema({
  requestId: {
    type: String,
    unique: true,
    required: true
  },
  
  // Patient Information
  patient: {
    name: {
      type: String,
      required: [true, 'Patient name is required'],
      trim: true
    },
    age: {
      type: Number,
      required: [true, 'Patient age is required'],
      min: [0, 'Age cannot be negative'],
      max: [120, 'Age cannot exceed 120']
    },
    gender: {
      type: String,
      enum: ['পুরুষ', 'মহিলা', 'অন্যান্য']
    },
    disease: {
      type: String,
      required: [true, 'Disease description is required']
    }
  },

  // Blood Information
  blood: {
    group: {
      type: String,
      required: [true, 'Blood group is required'],
      enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
    },
    bags: {
      type: Number,
      required: [true, 'Number of blood bags is required'],
      min: [1, 'At least 1 bag is required'],
      max: [10, 'Maximum 10 bags allowed']
    },
    neededDate: {
      type: Date,
      required: [true, 'Needed date is required']
    }
  },

  // Urgency Level
  urgency: {
    type: String,
    required: [true, 'Urgency level is required'],
    enum: ['emergency', 'urgent', 'normal']
  },

  // Hospital Information
  hospital: {
    name: {
      type: String,
      required: [true, 'Hospital name is required']
    },
    address: {
      type: String,
      required: [true, 'Hospital address is required']
    },
    doctorName: String,
    wardNumber: String
  },

  // Contact Information
  contact: {
    name: {
      type: String,
      required: [true, 'Contact name is required']
    },
    phone: {
      type: String,
      required: [true, 'Contact phone is required'],
      match: [/^01[3-9]\d{8}$/, 'Please provide a valid Bangladeshi phone number']
    },
    alternatePhone: {
      type: String,
      match: [/^01[3-9]\d{8}$/, 'Please provide a valid Bangladeshi phone number']
    },
    relation: {
      type: String,
      required: [true, 'Relation to patient is required'],
      enum: ['নিজে', 'বাবা', 'মা', 'ভাই', 'বোন', 'স্বামী', 'স্ত্রী', 'বন্ধু', 'আত্মীয়', 'অন্যান্য']
    }
  },

  // Additional Information
  additionalInfo: String,

  // Request Status
  status: {
    type: String,
    enum: ['pending', 'processing', 'fulfilled', 'cancelled', 'expired'],
    default: 'pending'
  },

  // Matched Donors
  matchedDonors: [{
    donorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Donor'
    },
    contactedAt: Date,
    response: {
      type: String,
      enum: ['pending', 'accepted', 'declined', 'no_response']
    },
    notes: String
  }],

  // Fulfillment Information
  fulfillment: {
    donorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Donor'
    },
    donationDate: Date,
    bagsReceived: Number,
    notes: String
  },

  // Admin Notes
  adminNotes: String,
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  
  // Auto-expire requests after 7 days
  expiresAt: {
    type: Date,
    default: function() {
      return new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
    }
  }
}, {
  timestamps: true
});

// Index for faster searches
bloodRequestSchema.index({ 'blood.group': 1, status: 1, urgency: 1 });
bloodRequestSchema.index({ requestId: 1 });
bloodRequestSchema.index({ 'contact.phone': 1 });
bloodRequestSchema.index({ createdAt: -1 });

// Auto-expire old requests
bloodRequestSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// Generate unique request ID
bloodRequestSchema.pre('save', function(next) {
  if (!this.requestId) {
    this.requestId = 'REQ' + Date.now().toString().slice(-8);
  }
  this.updatedAt = new Date();
  next();
});

// Virtual for time remaining
bloodRequestSchema.virtual('timeRemaining').get(function() {
  const now = new Date();
  const needed = new Date(this.blood.neededDate);
  const diff = needed - now;
  
  if (diff <= 0) return 'সময় শেষ';
  
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  
  if (days > 0) return `${days} দিন ${hours} ঘন্টা`;
  return `${hours} ঘন্টা`;
});

module.exports = mongoose.model('BloodRequest', bloodRequestSchema);