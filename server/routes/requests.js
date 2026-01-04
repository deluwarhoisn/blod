const express = require('express');
const { body, validationResult } = require('express-validator');
const BloodRequest = require('../models/BloodRequest');
const Donor = require('../models/Donor');
const { sendNotificationEmail } = require('../utils/emailService');
const router = express.Router();

// Create new blood request
router.post('/', [
  body('patient.name').trim().isLength({ min: 2, max: 100 }).withMessage('Patient name is required'),
  body('patient.age').isInt({ min: 0, max: 120 }).withMessage('Valid age is required'),
  body('patient.disease').trim().isLength({ min: 5 }).withMessage('Disease description is required'),
  body('blood.group').isIn(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']).withMessage('Valid blood group is required'),
  body('blood.bags').isInt({ min: 1, max: 10 }).withMessage('Blood bags must be 1-10'),
  body('blood.neededDate').isISO8601().withMessage('Valid needed date is required'),
  body('urgency').isIn(['emergency', 'urgent', 'normal']).withMessage('Valid urgency level is required'),
  body('hospital.name').trim().notEmpty().withMessage('Hospital name is required'),
  body('hospital.address').trim().notEmpty().withMessage('Hospital address is required'),
  body('contact.name').trim().notEmpty().withMessage('Contact name is required'),
  body('contact.phone').matches(/^01[3-9]\d{8}$/).withMessage('Valid phone number is required'),
  body('contact.relation').notEmpty().withMessage('Relation is required')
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

    // Check if needed date is in the future
    const neededDate = new Date(req.body.blood.neededDate);
    if (neededDate <= new Date()) {
      return res.status(400).json({
        success: false,
        message: 'প্রয়োজনের তারিখ ভবিষ্যতের হতে হবে'
      });
    }

    const bloodRequest = new BloodRequest(req.body);
    await bloodRequest.save();

    // Find matching donors
    const matchingDonors = await Donor.find({
      bloodGroup: req.body.blood.group,
      available: true,
      isActive: true
    }).limit(10);

    // Send notification emails to admins and matching donors
    try {
      await sendNotificationEmail('new_request', {
        request: bloodRequest,
        donors: matchingDonors
      });
    } catch (emailError) {
      console.error('Email notification failed:', emailError);
      // Don't fail the request if email fails
    }

    res.status(201).json({
      success: true,
      message: 'রক্তের আবেদন সফলভাবে জমা দেওয়া হয়েছে',
      data: {
        requestId: bloodRequest.requestId,
        id: bloodRequest._id,
        matchingDonors: matchingDonors.length
      }
    });
  } catch (error) {
    console.error('Error creating blood request:', error);
    res.status(500).json({
      success: false,
      message: 'আবেদন জমা দিতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Get all blood requests with filtering
router.get('/', async (req, res) => {
  try {
    const { 
      status, 
      bloodGroup, 
      urgency, 
      page = 1, 
      limit = 20,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (bloodGroup) filter['blood.group'] = bloodGroup;
    if (urgency) filter.urgency = urgency;

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const requests = await BloodRequest.find(filter)
      .populate('matchedDonors.donorId', 'name phone bloodGroup')
      .populate('fulfillment.donorId', 'name phone bloodGroup')
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await BloodRequest.countDocuments(filter);

    res.json({
      success: true,
      data: requests,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        total,
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Error fetching requests:', error);
    res.status(500).json({
      success: false,
      message: 'আবেদন তালিকা আনতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Get request by ID or requestId
router.get('/:identifier', async (req, res) => {
  try {
    const { identifier } = req.params;
    
    let request;
    if (identifier.startsWith('REQ')) {
      request = await BloodRequest.findOne({ requestId: identifier });
    } else {
      request = await BloodRequest.findById(identifier);
    }

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'আবেদন পাওয়া যায়নি'
      });
    }

    await request.populate('matchedDonors.donorId', 'name phone bloodGroup area');
    await request.populate('fulfillment.donorId', 'name phone bloodGroup');

    res.json({
      success: true,
      data: request
    });
  } catch (error) {
    console.error('Error fetching request:', error);
    res.status(500).json({
      success: false,
      message: 'আবেদন আনতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Update request status
router.patch('/:id/status', async (req, res) => {
  try {
    const { status, adminNotes } = req.body;
    
    if (!['pending', 'processing', 'fulfilled', 'cancelled', 'expired'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const request = await BloodRequest.findByIdAndUpdate(
      req.params.id,
      { 
        status, 
        adminNotes,
        updatedAt: new Date()
      },
      { new: true }
    );

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'আবেদন পাওয়া যায়নি'
      });
    }

    res.json({
      success: true,
      message: 'স্ট্যাটাস আপডেট হয়েছে',
      data: request
    });
  } catch (error) {
    console.error('Error updating request status:', error);
    res.status(500).json({
      success: false,
      message: 'স্ট্যাটাস আপডেট করতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Match donors to request
router.post('/:id/match-donors', async (req, res) => {
  try {
    const request = await BloodRequest.findById(req.params.id);
    
    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'আবেদন পাওয়া যায়নি'
      });
    }

    // Find compatible donors
    const compatibleBloodGroups = getCompatibleBloodGroups(request.blood.group);
    
    const donors = await Donor.find({
      bloodGroup: { $in: compatibleBloodGroups },
      available: true,
      isActive: true,
      $or: [
        { lastDonation: null },
        { lastDonation: { $lte: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000) } } // 4 months
      ]
    }).limit(20);

    // Update request with matched donors
    request.matchedDonors = donors.map(donor => ({
      donorId: donor._id,
      response: 'pending'
    }));
    
    request.status = 'processing';
    await request.save();

    // Send notifications to matched donors
    try {
      await sendNotificationEmail('donor_match', {
        request,
        donors
      });
    } catch (emailError) {
      console.error('Email notification failed:', emailError);
    }

    res.json({
      success: true,
      message: `${donors.length}টি সম্ভাব্য রক্তদাতা পাওয়া গেছে`,
      data: {
        matchedDonors: donors.length,
        donors: donors.map(d => ({
          id: d._id,
          name: d.name,
          phone: d.phone,
          bloodGroup: d.bloodGroup,
          area: d.area
        }))
      }
    });
  } catch (error) {
    console.error('Error matching donors:', error);
    res.status(500).json({
      success: false,
      message: 'রক্তদাতা খোঁজায় সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Record fulfillment
router.post('/:id/fulfill', async (req, res) => {
  try {
    const { donorId, bagsReceived, notes } = req.body;
    
    const request = await BloodRequest.findById(req.params.id);
    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'আবেদন পাওয়া যায়নি'
      });
    }

    const donor = await Donor.findById(donorId);
    if (!donor) {
      return res.status(404).json({
        success: false,
        message: 'রক্তদাতা পাওয়া যায়নি'
      });
    }

    // Update request
    request.status = 'fulfilled';
    request.fulfillment = {
      donorId,
      donationDate: new Date(),
      bagsReceived: parseInt(bagsReceived),
      notes
    };
    await request.save();

    // Update donor
    donor.lastDonation = new Date();
    donor.totalDonations += 1;
    donor.available = false;
    await donor.save();

    res.json({
      success: true,
      message: 'রক্তদান সম্পন্ন হয়েছে',
      data: request
    });
  } catch (error) {
    console.error('Error fulfilling request:', error);
    res.status(500).json({
      success: false,
      message: 'রক্তদান রেকর্ড করতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Get urgent requests
router.get('/urgent/list', async (req, res) => {
  try {
    const urgentRequests = await BloodRequest.find({
      status: { $in: ['pending', 'processing'] },
      urgency: { $in: ['emergency', 'urgent'] },
      'blood.neededDate': { $gte: new Date() }
    })
    .sort({ urgency: 1, 'blood.neededDate': 1 })
    .limit(10);

    res.json({
      success: true,
      data: urgentRequests
    });
  } catch (error) {
    console.error('Error fetching urgent requests:', error);
    res.status(500).json({
      success: false,
      message: 'জরুরি আবেদন আনতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Helper function to get compatible blood groups
function getCompatibleBloodGroups(bloodGroup) {
  const compatibility = {
    'A+': ['A+', 'A-', 'O+', 'O-'],
    'A-': ['A-', 'O-'],
    'B+': ['B+', 'B-', 'O+', 'O-'],
    'B-': ['B-', 'O-'],
    'AB+': ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
    'AB-': ['A-', 'B-', 'AB-', 'O-'],
    'O+': ['O+', 'O-'],
    'O-': ['O-']
  };
  
  return compatibility[bloodGroup] || [bloodGroup];
}

module.exports = router;