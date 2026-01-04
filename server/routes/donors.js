const express = require('express');
const { body, validationResult } = require('express-validator');
const Donor = require('../models/Donor');
const router = express.Router();

// Get all donors with filtering and pagination
router.get('/', async (req, res) => {
  try {
    const { 
      bloodGroup, 
      area, 
      available, 
      search, 
      page = 1, 
      limit = 20,
      sortBy = 'name',
      sortOrder = 'asc'
    } = req.query;

    // Build filter object
    const filter = { isActive: true };
    
    if (bloodGroup) filter.bloodGroup = bloodGroup;
    if (area && area !== 'সব এলাকা') filter.area = area;
    if (available !== undefined) filter.available = available === 'true';
    
    // Text search
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } }
      ];
    }

    // Sorting
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const donors = await Donor.find(filter)
      .select('-email -healthStatus -emergencyContact') // Hide sensitive info
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Donor.countDocuments(filter);

    res.json({
      success: true,
      data: donors,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        total,
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Error fetching donors:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching donors',
      error: error.message
    });
  }
});

// Register new donor
router.post('/register', [
  body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters'),
  body('phone').matches(/^01[3-9]\d{8}$/).withMessage('Invalid phone number'),
  body('bloodGroup').isIn(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']).withMessage('Invalid blood group'),
  body('age').isInt({ min: 18, max: 65 }).withMessage('Age must be between 18-65'),
  body('area').notEmpty().withMessage('Area is required'),
  body('address').trim().isLength({ min: 10, max: 200 }).withMessage('Address must be 10-200 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation errors',
        errors: errors.array()
      });
    }

    // Check if donor already exists
    const existingDonor = await Donor.findOne({ phone: req.body.phone });
    if (existingDonor) {
      return res.status(400).json({
        success: false,
        message: 'এই ফোন নম্বর দিয়ে ইতিমধ্যে রেজিস্ট্রেশন হয়েছে'
      });
    }

    const donor = new Donor(req.body);
    await donor.save();

    res.status(201).json({
      success: true,
      message: 'রক্তদাতা সফলভাবে নিবন্ধিত হয়েছেন',
      data: {
        id: donor._id,
        name: donor.name,
        bloodGroup: donor.bloodGroup,
        phone: donor.phone
      }
    });
  } catch (error) {
    console.error('Error registering donor:', error);
    res.status(500).json({
      success: false,
      message: 'রেজিস্ট্রেশনে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Get donor by ID
router.get('/:id', async (req, res) => {
  try {
    const donor = await Donor.findById(req.params.id)
      .select('-email -healthStatus -emergencyContact');
    
    if (!donor) {
      return res.status(404).json({
        success: false,
        message: 'রক্তদাতা পাওয়া যায়নি'
      });
    }

    res.json({
      success: true,
      data: donor
    });
  } catch (error) {
    console.error('Error fetching donor:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching donor',
      error: error.message
    });
  }
});

// Update donor availability
router.patch('/:id/availability', async (req, res) => {
  try {
    const { available } = req.body;
    
    const donor = await Donor.findByIdAndUpdate(
      req.params.id,
      { available, lastUpdated: new Date() },
      { new: true }
    );

    if (!donor) {
      return res.status(404).json({
        success: false,
        message: 'রক্তদাতা পাওয়া যায়নি'
      });
    }

    res.json({
      success: true,
      message: 'স্ট্যাটাস আপডেট হয়েছে',
      data: { available: donor.available }
    });
  } catch (error) {
    console.error('Error updating availability:', error);
    res.status(500).json({
      success: false,
      message: 'স্ট্যাটাস আপডেট করতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Record donation
router.post('/:id/donation', async (req, res) => {
  try {
    const donor = await Donor.findById(req.params.id);
    
    if (!donor) {
      return res.status(404).json({
        success: false,
        message: 'রক্তদাতা পাওয়া যায়নি'
      });
    }

    donor.lastDonation = new Date();
    donor.totalDonations += 1;
    donor.available = false; // Make unavailable for 4 months
    
    await donor.save();

    res.json({
      success: true,
      message: 'রক্তদানের তথ্য সংরক্ষিত হয়েছে',
      data: {
        lastDonation: donor.lastDonation,
        totalDonations: donor.totalDonations
      }
    });
  } catch (error) {
    console.error('Error recording donation:', error);
    res.status(500).json({
      success: false,
      message: 'রক্তদানের তথ্য সংরক্ষণে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Search donors by blood group and area
router.get('/search/:bloodGroup', async (req, res) => {
  try {
    const { bloodGroup } = req.params;
    const { area, urgent } = req.query;

    const filter = {
      bloodGroup,
      available: true,
      isActive: true
    };

    if (area && area !== 'সব এলাকা') {
      filter.area = area;
    }

    // For urgent requests, include donors who can donate (4+ months since last donation)
    if (urgent === 'true') {
      const fourMonthsAgo = new Date();
      fourMonthsAgo.setMonth(fourMonthsAgo.getMonth() - 4);
      
      filter.$or = [
        { lastDonation: null },
        { lastDonation: { $lte: fourMonthsAgo } }
      ];
    }

    const donors = await Donor.find(filter)
      .select('name phone area bloodGroup lastDonation totalDonations')
      .sort({ totalDonations: -1, lastDonation: 1 })
      .limit(20);

    res.json({
      success: true,
      data: donors,
      count: donors.length
    });
  } catch (error) {
    console.error('Error searching donors:', error);
    res.status(500).json({
      success: false,
      message: 'রক্তদাতা খোঁজায় সমস্যা হয়েছে',
      error: error.message
    });
  }
});

module.exports = router;