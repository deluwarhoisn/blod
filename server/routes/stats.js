const express = require('express');
const Donor = require('../models/Donor');
const BloodRequest = require('../models/BloodRequest');
const Contact = require('../models/Contact');
const router = express.Router();

// Get overall statistics
router.get('/', async (req, res) => {
  try {
    const [
      totalDonors,
      activeDonors,
      totalRequests,
      fulfilledRequests,
      totalContacts,
      totalDonations
    ] = await Promise.all([
      Donor.countDocuments({ isActive: true }),
      Donor.countDocuments({ isActive: true, available: true }),
      BloodRequest.countDocuments(),
      BloodRequest.countDocuments({ status: 'fulfilled' }),
      Contact.countDocuments(),
      Donor.aggregate([
        { $group: { _id: null, total: { $sum: '$totalDonations' } } }
      ])
    ]);

    const stats = {
      donors: {
        total: totalDonors,
        active: activeDonors,
        inactive: totalDonors - activeDonors
      },
      requests: {
        total: totalRequests,
        fulfilled: fulfilledRequests,
        pending: totalRequests - fulfilledRequests
      },
      donations: {
        total: totalDonations[0]?.total || 0,
        successRate: totalRequests > 0 ? Math.round((fulfilledRequests / totalRequests) * 100) : 0
      },
      contacts: totalContacts,
      livesImpacted: (totalDonations[0]?.total || 0) * 3 // Estimate 3 lives per donation
    };

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({
      success: false,
      message: 'পরিসংখ্যান আনতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Get blood group distribution
router.get('/blood-groups', async (req, res) => {
  try {
    const distribution = await Donor.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: '$bloodGroup',
          total: { $sum: 1 },
          available: { $sum: { $cond: ['$available', 1, 0] } }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      success: true,
      data: distribution
    });
  } catch (error) {
    console.error('Error fetching blood group stats:', error);
    res.status(500).json({
      success: false,
      message: 'রক্তের গ্রুপের পরিসংখ্যান আনতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Get area-wise distribution
router.get('/areas', async (req, res) => {
  try {
    const distribution = await Donor.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: '$area',
          total: { $sum: 1 },
          available: { $sum: { $cond: ['$available', 1, 0] } }
        }
      },
      { $sort: { total: -1 } }
    ]);

    res.json({
      success: true,
      data: distribution
    });
  } catch (error) {
    console.error('Error fetching area stats:', error);
    res.status(500).json({
      success: false,
      message: 'এলাকাভিত্তিক পরিসংখ্যান আনতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Get monthly statistics
router.get('/monthly', async (req, res) => {
  try {
    const { year = new Date().getFullYear() } = req.query;
    
    const monthlyStats = await BloodRequest.aggregate([
      {
        $match: {
          createdAt: {
            $gte: new Date(`${year}-01-01`),
            $lt: new Date(`${parseInt(year) + 1}-01-01`)
          }
        }
      },
      {
        $group: {
          _id: { $month: '$createdAt' },
          requests: { $sum: 1 },
          fulfilled: { $sum: { $cond: [{ $eq: ['$status', 'fulfilled'] }, 1, 0] } },
          emergency: { $sum: { $cond: [{ $eq: ['$urgency', 'emergency'] }, 1, 0] } }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Fill missing months with zero values
    const months = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 
                   'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
    
    const result = months.map((month, index) => {
      const stat = monthlyStats.find(s => s._id === index + 1);
      return {
        month,
        requests: stat?.requests || 0,
        fulfilled: stat?.fulfilled || 0,
        emergency: stat?.emergency || 0
      };
    });

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Error fetching monthly stats:', error);
    res.status(500).json({
      success: false,
      message: 'মাসিক পরিসংখ্যান আনতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Get recent activities
router.get('/recent-activities', async (req, res) => {
  try {
    const [recentRequests, recentDonors, recentContacts] = await Promise.all([
      BloodRequest.find()
        .select('requestId patient.name blood.group urgency status createdAt')
        .sort({ createdAt: -1 })
        .limit(5),
      
      Donor.find({ isActive: true })
        .select('name bloodGroup area registrationDate')
        .sort({ registrationDate: -1 })
        .limit(5),
      
      Contact.find()
        .select('name requestType bloodGroup status createdAt')
        .sort({ createdAt: -1 })
        .limit(5)
    ]);

    res.json({
      success: true,
      data: {
        recentRequests,
        recentDonors,
        recentContacts
      }
    });
  } catch (error) {
    console.error('Error fetching recent activities:', error);
    res.status(500).json({
      success: false,
      message: 'সাম্প্রতিক কার্যক্রম আনতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Get top donors
router.get('/top-donors', async (req, res) => {
  try {
    const topDonors = await Donor.find({ isActive: true, totalDonations: { $gt: 0 } })
      .select('name bloodGroup area totalDonations lastDonation')
      .sort({ totalDonations: -1 })
      .limit(10);

    res.json({
      success: true,
      data: topDonors
    });
  } catch (error) {
    console.error('Error fetching top donors:', error);
    res.status(500).json({
      success: false,
      message: 'শীর্ষ রক্তদাতাদের তালিকা আনতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

// Get dashboard summary
router.get('/dashboard', async (req, res) => {
  try {
    const today = new Date();
    const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    const [
      todayRequests,
      monthlyRequests,
      urgentRequests,
      availableDonors,
      recentDonations
    ] = await Promise.all([
      BloodRequest.countDocuments({ createdAt: { $gte: startOfDay } }),
      BloodRequest.countDocuments({ createdAt: { $gte: startOfMonth } }),
      BloodRequest.countDocuments({ 
        status: { $in: ['pending', 'processing'] },
        urgency: { $in: ['emergency', 'urgent'] }
      }),
      Donor.countDocuments({ isActive: true, available: true }),
      Donor.countDocuments({ 
        lastDonation: { $gte: startOfMonth }
      })
    ]);

    res.json({
      success: true,
      data: {
        todayRequests,
        monthlyRequests,
        urgentRequests,
        availableDonors,
        recentDonations
      }
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({
      success: false,
      message: 'ড্যাশবোর্ড পরিসংখ্যান আনতে সমস্যা হয়েছে',
      error: error.message
    });
  }
});

module.exports = router;