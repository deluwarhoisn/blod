const mongoose = require('mongoose');
const Donor = require('../models/Donor');
const BloodRequest = require('../models/BloodRequest');
const Contact = require('../models/Contact');
require('dotenv').config();

// Sample data
const sampleDonors = [
  {
    name: "মোহাম্মদ রহিম",
    phone: "01712345678",
    email: "rahim@example.com",
    bloodGroup: "A+",
    age: 28,
    gender: "পুরুষ",
    area: "কলমাকান্দা সদর",
    address: "কলমাকান্দা সদর, নেত্রকোণা",
    lastDonation: new Date('2023-12-15'),
    totalDonations: 3,
    available: true,
    healthStatus: {
      weight: 65,
      hasDisease: false
    }
  },
  {
    name: "আব্দুল করিম",
    phone: "01812345679",
    email: "karim@example.com",
    bloodGroup: "B+",
    age: 32,
    gender: "পুরুষ",
    area: "রানীগঞ্জ",
    address: "রানীগঞ্জ, কলমাকান্দা, নেত্রকোণা",
    lastDonation: new Date('2024-01-10'),
    totalDonations: 5,
    available: true,
    healthStatus: {
      weight: 70,
      hasDisease: false
    }
  },
  {
    name: "মোঃ সালাম",
    phone: "01912345680",
    bloodGroup: "O+",
    age: 25,
    gender: "পুরুষ",
    area: "ঠাকুরাকোনা",
    address: "ঠাকুরাকোনা, কলমাকান্দা, নেত্রকোণা",
    lastDonation: new Date('2023-11-20'),
    totalDonations: 2,
    available: false,
    healthStatus: {
      weight: 60,
      hasDisease: false
    }
  },
  {
    name: "আহমেদ হাসান",
    phone: "01612345681",
    bloodGroup: "AB+",
    age: 30,
    gender: "পুরুষ",
    area: "লেংগুরা",
    address: "লেংগুরা, কলমাকান্দা, নেত্রকোণা",
    lastDonation: new Date('2024-02-05'),
    totalDonations: 4,
    available: true,
    healthStatus: {
      weight: 68,
      hasDisease: false
    }
  },
  {
    name: "মোঃ জামাল",
    phone: "01512345682",
    bloodGroup: "A-",
    age: 27,
    gender: "পুরুষ",
    area: "কলমাকান্দা সদর",
    address: "কলমাকান্দা সদর, নেত্রকোণা",
    lastDonation: new Date('2023-10-15'),
    totalDonations: 1,
    available: true,
    healthStatus: {
      weight: 62,
      hasDisease: false
    }
  },
  {
    name: "রফিকুল ইসলাম",
    phone: "01412345683",
    bloodGroup: "B-",
    age: 35,
    gender: "পুরুষ",
    area: "রানীগঞ্জ",
    address: "রানীগঞ্জ, কলমাকান্দা, নেত্রকোণা",
    lastDonation: new Date('2024-01-25'),
    totalDonations: 6,
    available: false,
    healthStatus: {
      weight: 72,
      hasDisease: false
    }
  },
  {
    name: "ফাতেমা খাতুন",
    phone: "01712345684",
    bloodGroup: "O-",
    age: 26,
    gender: "মহিলা",
    area: "কলমাকান্দা সদর",
    address: "কলমাকান্দা সদর, নেত্রকোণা",
    totalDonations: 2,
    available: true,
    healthStatus: {
      weight: 55,
      hasDisease: false
    }
  },
  {
    name: "রাশিদা বেগম",
    phone: "01812345685",
    bloodGroup: "AB-",
    age: 29,
    gender: "মহিলা",
    area: "ঠাকুরাকোনা",
    address: "ঠাকুরাকোনা, কলমাকান্দা, নেত্রকোণা",
    lastDonation: new Date('2023-12-01'),
    totalDonations: 3,
    available: true,
    healthStatus: {
      weight: 58,
      hasDisease: false
    }
  }
];

const sampleRequests = [
  {
    patient: {
      name: "আব্দুর রহমান",
      age: 45,
      disease: "রক্তক্ষরণজনিত সমস্যা"
    },
    blood: {
      group: "A+",
      bags: 2,
      neededDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000) // 2 days from now
    },
    urgency: "urgent",
    hospital: {
      name: "কলমাকান্দা উপজেলা স্বাস্থ্য কমপ্লেক্স",
      address: "কলমাকান্দা সদর, নেত্রকোণা"
    },
    contact: {
      name: "মোঃ আলী",
      phone: "01712345686",
      relation: "ভাই"
    },
    status: "pending"
  },
  {
    patient: {
      name: "সালমা খাতুন",
      age: 32,
      disease: "প্রসবকালীন জটিলতা"
    },
    blood: {
      group: "B+",
      bags: 3,
      neededDate: new Date(Date.now() + 6 * 60 * 60 * 1000) // 6 hours from now
    },
    urgency: "emergency",
    hospital: {
      name: "নেত্রকোণা জেলা হাসপাতাল",
      address: "নেত্রকোণা সদর"
    },
    contact: {
      name: "মোঃ করিম",
      phone: "01812345687",
      relation: "স্বামী"
    },
    status: "processing"
  }
];

const sampleContacts = [
  {
    name: "মোঃ নাসির",
    phone: "01912345688",
    bloodGroup: "O+",
    requestType: "donate",
    message: "আমি নিয়মিত রক্তদান করতে চাই। আমার বয়স ২৮ বছর এবং আমি সুস্থ আছি।",
    status: "new"
  },
  {
    name: "রুমানা আক্তার",
    phone: "01612345689",
    bloodGroup: "A-",
    requestType: "need",
    message: "আমার মায়ের জরুরি A- গ্রুপের রক্ত প্রয়োজন। তিনি কলমাকান্দা হাসপাতালে ভর্তি আছেন।",
    status: "contacted"
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    // Clear existing data
    await Donor.deleteMany({});
    await BloodRequest.deleteMany({});
    await Contact.deleteMany({});
    console.log('Cleared existing data');

    // Insert sample donors
    const donors = await Donor.insertMany(sampleDonors);
    console.log(`Inserted ${donors.length} donors`);

    // Insert sample requests
    const requests = await BloodRequest.insertMany(sampleRequests);
    console.log(`Inserted ${requests.length} blood requests`);

    // Insert sample contacts
    const contacts = await Contact.insertMany(sampleContacts);
    console.log(`Inserted ${contacts.length} contacts`);

    console.log('Database seeded successfully!');
    
    // Display summary
    console.log('\n=== Database Summary ===');
    console.log(`Total Donors: ${donors.length}`);
    console.log(`Available Donors: ${donors.filter(d => d.available).length}`);
    console.log(`Total Blood Requests: ${requests.length}`);
    console.log(`Total Contacts: ${contacts.length}`);
    
    console.log('\n=== Blood Group Distribution ===');
    const bloodGroups = {};
    donors.forEach(donor => {
      bloodGroups[donor.bloodGroup] = (bloodGroups[donor.bloodGroup] || 0) + 1;
    });
    Object.entries(bloodGroups).forEach(([group, count]) => {
      console.log(`${group}: ${count} donors`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

// Run the seed function
seedDatabase();