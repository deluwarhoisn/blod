const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Donor = require('../models/Donor');
const BloodRequest = require('../models/BloodRequest');
const Contact = require('../models/Contact');
const router = express.Router();

// Simple admin authentication middleware
const adminAuth = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. No token provided.'
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decoded;
    next();
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Invalid token.'
    });
  }
};

// Admin login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Simple hardcoded admin credentials (in production, use database)
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@kolmakandablood.org';
    const adminPassword = 'admin123'; // In production, hash this password
    
    if (email !== adminEmail || password !== adminPassword) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    const token = jwt.sign(
      { email: adminEmail, role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      success: true,
      message: 'Login successful',
      token,
      admin: { email: adminEmail, role: 'admin' }
    });
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({
      success: false,
      message: 'Login failed',
      error: error.message
    });
  }
});

// Get admin dashboard data
router.get('/dashboard', adminAuth, async (req, res) => {
  try {
    const today = new Date();
    const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const startOfWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    const [
      totalDonors,
      activeDonors,
      totalRequests,
      pendingRequests,
      urgentRequests,
      todayRequests,
      weeklyRequests,
      monthlyRequests,
      totalContacts,
      newContacts,
      fulfilledRequests,
      totalDonations
    ] = await Promise.all([
      Donor.countDocuments({ isActive: true }),
      Donor.countDocuments({ isActive: true, available: true }),
      BloodRequest.countDocuments(),
      BloodRequest.countDocuments({ status: 'pending' }),
      BloodRequest.countDocuments({ 
        status: { $in: ['pending', 'processing'] },
        urgency: { $in: ['emergency', 'urgent'] }
      }),
      BloodRequest.countDocuments({ createdAt: { $gte: startOfDay } }),
      BloodRequest.countDocuments({ createdAt: { $gte: startOfWeek } }),
      BloodRequest.countDocuments({ createdAt: { $gte: startOfMonth } }),
      Contact.countDocuments(),
      Contact.countDocuments({ status: 'new' }),
      BloodRequest.countDocuments({ status: 'fulfilled' }),
      Donor.aggregate([
        { $group: { _id: null, total: { $sum: '$totalDonations' } } }
      ])
    ]);

    const dashboardData = {
      donors: {
        total: totalDonors,
        active: activeDonors,
        inactive: totalDonors - activeDonors
      },
      requests: {
        total: totalRequests,
        pending: pendingRequests,
        urgent: urgentRequests,
        fulfilled: fulfilledRequests,
        today: todayRequests,
        weekly: weeklyRequests,
        monthly: monthlyRequests
      },
      contacts: {
        total: totalContacts,
        new: newContacts
      },
      donations: {
        total: totalDonations[0]?.total || 0,
        successRate: totalRequests > 0 ? Math.round((fulfilledRequests / totalRequests) * 100) : 0
      }
    };

    res.json({
      success: true,
      data: dashboardData
    });
  } catch (error) {
    console.error('Error fetching admin dashboard:', error);
    res.status(500).json({
      success: false,
      message: 'ড্যাশবোর্ড ডেটা আনতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Get all donors (admin view with full details)
router.get('/donors', adminAuth, async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      bloodGroup, 
      area, 
      available,
      search,
      sortBy = 'registrationDate',
      sortOrder = 'desc'
    } = req.query;

    const filter = {};
    if (bloodGroup) filter.bloodGroup = bloodGroup;
    if (area) filter.area = area;
    if (available !== undefined) filter.available = available === 'true';
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const donors = await Donor.find(filter)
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
    console.error('Error fetching donors for admin:', error);
    res.status(500).json({
      success: false,
      message: 'রক্তদাতাদের তালিকা আনতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Update donor status
router.patch('/donors/:id', adminAuth, async (req, res) => {
  try {
    const { available, isActive, adminNotes } = req.body;
    
    const updateData = {};
    if (available !== undefined) updateData.available = available;
    if (isActive !== undefined) updateData.isActive = isActive;
    if (adminNotes) updateData.adminNotes = adminNotes;
    updateData.lastUpdated = new Date();

    const donor = await Donor.findByIdAndUpdate(
      req.params.id,
      updateData,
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
      message: 'রক্তদাতার তথ্য আপডেট হয়েছে',
      data: donor
    });
  } catch (error) {
    console.error('Error updating donor:', error);
    res.status(500).json({
      success: false,
      message: 'রক্তদাতার তথ্য আপডেট করতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Get all blood requests (admin view)
router.get('/requests', adminAuth, async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      status, 
      urgency, 
      bloodGroup,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (urgency) filter.urgency = urgency;
    if (bloodGroup) filter['blood.group'] = bloodGroup;

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const requests = await BloodRequest.find(filter)
      .populate('matchedDonors.donorId', 'name phone bloodGroup area')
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
    console.error('Error fetching requests for admin:', error);
    res.status(500).json({
      success: false,
      message: 'আবেদনের তালিকা আনতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Get all contacts (admin view)
router.get('/contacts', adminAuth, async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      status, 
      requestType,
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
    console.error('Error fetching contacts for admin:', error);
    res.status(500).json({
      success: false,
      message: 'যোগাযোগের তালিকা আনতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Bulk operations
router.post('/bulk-update-donors', adminAuth, async (req, res) => {
  try {
    const { donorIds, updateData } = req.body;
    
    const result = await Donor.updateMany(
      { _id: { $in: donorIds } },
      { ...updateData, lastUpdated: new Date() }
    );

    res.json({
      success: true,
      message: `${result.modifiedCount}টি রক্তদাতার তথ্য আপডেট হয়েছে`,
      data: result
    });
  } catch (error) {
    console.error('Error bulk updating donors:', error);
    res.status(500).json({
      success: false,
      message: 'বাল্ক আপডেট করতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Export data
router.get('/export/:type', adminAuth, async (req, res) => {
  try {
    const { type } = req.params;
    let data;

    switch (type) {
      case 'donors':
        data = await Donor.find({ isActive: true })
          .select('-__v -createdAt -updatedAt')
          .lean();
        break;
      case 'requests':
        data = await BloodRequest.find()
          .populate('fulfillment.donorId', 'name phone')
          .select('-__v')
          .lean();
        break;
      case 'contacts':
        data = await Contact.find()
          .select('-__v')
          .lean();
        break;
      default:
        return res.status(400).json({
          success: false,
          message: 'Invalid export type'
        });
    }

    res.json({
      success: true,
      data,
      count: data.length,
      exportedAt: new Date()
    });
  } catch (error) {
    console.error('Error exporting data:', error);
    res.status(500).json({
      success: false,
      message: 'ডেটা এক্সপোর্ট করতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

module.exports = router;