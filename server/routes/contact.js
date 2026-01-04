const express = require('express');
const { body, validationResult } = require('express-validator');
const Contact = require('../models/Contact');
const { sendNotificationEmail } = require('../utils/emailService');
const router = express.Router();

// Submit contact form
router.post('/', [
  body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Name must be 2-100 characters'),
  body('phone').matches(/^01[3-9]\d{8}$/).withMessage('Invalid phone number'),
  body('bloodGroup').isIn(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']).withMessage('Invalid blood group'),
  body('requestType').isIn(['need', 'donate']).withMessage('Invalid request type'),
  body('message').trim().isLength({ min: 10, max: 1000 }).withMessage('Message must be 10-1000 characters')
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

    const contact = new Contact(req.body);
    await contact.save();

    // Send notification email to admin
    try {
      await sendNotificationEmail('new_contact', { contact });
    } catch (emailError) {
      console.error('Email notification failed:', emailError);
    }

    res.status(201).json({
      success: true,
      message: 'আপনার বার্তা সফলভাবে পাঠানো হয়েছে। আমরা শীঘ্রই যোগাযোগ করব।',
      data: {
        id: contact._id,
        createdAt: contact.createdAt
      }
    });
  } catch (error) {
    console.error('Error submitting contact form:', error);
    res.status(500).json({
      success: false,
      message: 'বার্তা পাঠাতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Get all contact messages (admin only)
router.get('/', async (req, res) => {
  try {
    const { 
      status, 
      requestType, 
      page = 1, 
      limit = 20,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (requestType) filter.requestType = requestType;

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const contacts = await Contact.find(filter)
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Contact.countDocuments(filter);

    res.json({
      success: true,
      data: contacts,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        total,
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({
      success: false,
      message: 'যোগাযোগের তালিকা আনতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Get contact by ID
router.get('/:id', async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'যোগাযোগ পাওয়া যায়নি'
      });
    }

    res.json({
      success: true,
      data: contact
    });
  } catch (error) {
    console.error('Error fetching contact:', error);
    res.status(500).json({
      success: false,
      message: 'যোগাযোগ আনতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Update contact status
router.patch('/:id/status', async (req, res) => {
  try {
    const { status, adminNotes } = req.body;
    
    if (!['new', 'contacted', 'resolved', 'closed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const updateData = { status };
    if (adminNotes) updateData.adminNotes = adminNotes;
    if (status === 'contacted') updateData.respondedAt = new Date();

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'যোগাযোগ পাওয়া যায়নি'
      });
    }

    res.json({
      success: true,
      message: 'স্ট্যাটাস আপডেট হয়েছে',
      data: contact
    });
  } catch (error) {
    console.error('Error updating contact status:', error);
    res.status(500).json({
      success: false,
      message: 'স্ট্যাটাস আপডেট করতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Get contact statistics
router.get('/stats/summary', async (req, res) => {
  try {
    const stats = await Contact.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          newMessages: { $sum: { $cond: [{ $eq: ['$status', 'new'] }, 1, 0] } },
          needRequests: { $sum: { $cond: [{ $eq: ['$requestType', 'need'] }, 1, 0] } },
          donateRequests: { $sum: { $cond: [{ $eq: ['$requestType', 'donate'] }, 1, 0] } }
        }
      }
    ]);

    const result = stats[0] || {
      total: 0,
      newMessages: 0,
      needRequests: 0,
      donateRequests: 0
    };

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Error fetching contact stats:', error);
    res.status(500).json({
      success: false,
      message: 'পরিসংখ্যান আনতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

module.exports = router;