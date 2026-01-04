const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransporter({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

// Email templates
const emailTemplates = {
  new_request: (data) => ({
    subject: `নতুন রক্তের আবেদন - ${data.request.requestId}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #d32f2f;">নতুন রক্তের আবেদন</h2>
        <div style="background: #f5f5f5; padding: 20px; border-radius: 10px; margin: 20px 0;">
          <h3>রোগীর তথ্য:</h3>
          <p><strong>নাম:</strong> ${data.request.patient.name}</p>
          <p><strong>বয়স:</strong> ${data.request.patient.age} বছর</p>
          <p><strong>রোগ:</strong> ${data.request.patient.disease}</p>
        </div>
        <div style="background: #ffebee; padding: 20px; border-radius: 10px; margin: 20px 0;">
          <h3>রক্তের তথ্য:</h3>
          <p><strong>গ্রুপ:</strong> ${data.request.blood.group}</p>
          <p><strong>ব্যাগ:</strong> ${data.request.blood.bags}টি</p>
          <p><strong>প্রয়োজনের তারিখ:</strong> ${new Date(data.request.blood.neededDate).toLocaleString('bn-BD')}</p>
          <p><strong>জরুরি অবস্থা:</strong> ${getUrgencyText(data.request.urgency)}</p>
        </div>
        <div style="background: #e3f2fd; padding: 20px; border-radius: 10px; margin: 20px 0;">
          <h3>হাসপাতাল:</h3>
          <p><strong>নাম:</strong> ${data.request.hospital.name}</p>
          <p><strong>ঠিকানা:</strong> ${data.request.hospital.address}</p>
        </div>
        <div style="background: #e8f5e8; padding: 20px; border-radius: 10px; margin: 20px 0;">
          <h3>যোগাযোগ:</h3>
          <p><strong>নাম:</strong> ${data.request.contact.name}</p>
          <p><strong>ফোন:</strong> ${data.request.contact.phone}</p>
          <p><strong>সম্পর্ক:</strong> ${data.request.contact.relation}</p>
        </div>
        <p style="margin-top: 30px;">
          <strong>আবেদন নম্বর:</strong> ${data.request.requestId}<br>
          <strong>সম্ভাব্য রক্তদাতা:</strong> ${data.donors.length}জন
        </p>
        <p style="color: #666; font-size: 14px; margin-top: 20px;">
          এই আবেদনটি ${new Date(data.request.createdAt).toLocaleString('bn-BD')} তারিখে জমা দেওয়া হয়েছে।
        </p>
      </div>
    `
  }),

  donor_match: (data) => ({
    subject: `রক্তদানের আহ্বান - ${data.request.blood.group} গ্রুপ প্রয়োজন`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #d32f2f;">জরুরি রক্তদানের আহ্বান</h2>
        <div style="background: #ffebee; padding: 20px; border-radius: 10px; margin: 20px 0; border-left: 5px solid #d32f2f;">
          <h3>একটি মুমূর্ষু রোগীর জন্য আপনার সাহায্য প্রয়োজন!</h3>
          <p><strong>রক্তের গ্রুপ:</strong> ${data.request.blood.group}</p>
          <p><strong>প্রয়োজনীয় ব্যাগ:</strong> ${data.request.blood.bags}টি</p>
          <p><strong>প্রয়োজনের সময়:</strong> ${new Date(data.request.blood.neededDate).toLocaleString('bn-BD')}</p>
          <p><strong>জরুরি অবস্থা:</strong> ${getUrgencyText(data.request.urgency)}</p>
        </div>
        <div style="background: #f5f5f5; padding: 20px; border-radius: 10px; margin: 20px 0;">
          <h3>রোগীর তথ্য:</h3>
          <p><strong>নাম:</strong> ${data.request.patient.name}</p>
          <p><strong>বয়স:</strong> ${data.request.patient.age} বছর</p>
          <p><strong>হাসপাতাল:</strong> ${data.request.hospital.name}</p>
          <p><strong>ঠিকানা:</strong> ${data.request.hospital.address}</p>
        </div>
        <div style="background: #e8f5e8; padding: 20px; border-radius: 10px; margin: 20px 0;">
          <h3>যোগাযোগ করুন:</h3>
          <p><strong>নাম:</strong> ${data.request.contact.name}</p>
          <p><strong>ফোন:</strong> <a href="tel:${data.request.contact.phone}">${data.request.contact.phone}</a></p>
        </div>
        <div style="text-align: center; margin: 30px 0;">
          <a href="tel:${data.request.contact.phone}" style="background: #d32f2f; color: white; padding: 15px 30px; text-decoration: none; border-radius: 25px; font-weight: bold;">
            এখনই কল করুন
          </a>
        </div>
        <p style="color: #666; font-size: 14px; text-align: center;">
          "রক্তদান মহাদান - জীবন বাঁচান, মানুষ হন"<br>
          কলমাকান্দা যুব রক্তদান ফাউন্ডেশন
        </p>
      </div>
    `
  }),

  new_contact: (data) => ({
    subject: `নতুন যোগাযোগ - ${data.contact.requestType === 'need' ? 'রক্তের প্রয়োজন' : 'রক্তদান করতে চান'}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #d32f2f;">নতুন যোগাযোগ বার্তা</h2>
        <div style="background: #f5f5f5; padding: 20px; border-radius: 10px; margin: 20px 0;">
          <p><strong>নাম:</strong> ${data.contact.name}</p>
          <p><strong>ফোন:</strong> ${data.contact.phone}</p>
          <p><strong>ইমেইল:</strong> ${data.contact.email || 'প্রদান করা হয়নি'}</p>
          <p><strong>রক্তের গ্রুপ:</strong> ${data.contact.bloodGroup}</p>
          <p><strong>আবেদনের ধরন:</strong> ${data.contact.requestType === 'need' ? 'রক্তের প্রয়োজন' : 'রক্তদান করতে চান'}</p>
        </div>
        <div style="background: #e3f2fd; padding: 20px; border-radius: 10px; margin: 20px 0;">
          <h3>বার্তা:</h3>
          <p>${data.contact.message}</p>
        </div>
        <p style="color: #666; font-size: 14px;">
          এই বার্তাটি ${new Date(data.contact.createdAt).toLocaleString('bn-BD')} তারিখে পাঠানো হয়েছে।
        </p>
      </div>
    `
  })
};

// Helper function to get urgency text in Bengali
function getUrgencyText(urgency) {
  const urgencyMap = {
    emergency: 'জরুরি (১-২ ঘন্টা)',
    urgent: 'তাৎক্ষণিক (১২-২৪ ঘন্টা)',
    normal: 'সাধারণ (২-৩ দিন)'
  };
  return urgencyMap[urgency] || urgency;
}

// Send notification email
const sendNotificationEmail = async (type, data) => {
  try {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.log('Email service not configured');
      return;
    }

    const transporter = createTransporter();
    const template = emailTemplates[type];
    
    if (!template) {
      throw new Error(`Email template '${type}' not found`);
    }

    const emailContent = template(data);
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@kolmakandablood.org';

    // Send to admin
    await transporter.sendMail({
      from: `"কলমাকান্দা রক্তদান ফাউন্ডেশন" <${process.env.EMAIL_USER}>`,
      to: adminEmail,
      subject: emailContent.subject,
      html: emailContent.html
    });

    // For donor matching, also send to donors
    if (type === 'donor_match' && data.donors && data.donors.length > 0) {
      const donorEmails = data.donors
        .filter(donor => donor.email)
        .map(donor => donor.email);

      if (donorEmails.length > 0) {
        await transporter.sendMail({
          from: `"কলমাকান্দা রক্তদান ফাউন্ডেশন" <${process.env.EMAIL_USER}>`,
          bcc: donorEmails,
          subject: emailContent.subject,
          html: emailContent.html
        });
      }
    }

    console.log(`Email notification sent: ${type}`);
  } catch (error) {
    console.error('Email sending failed:', error);
    throw error;
  }
};

// Send SMS notification (placeholder - integrate with SMS service)
const sendSMSNotification = async (phone, message) => {
  try {
    // Integrate with SMS service like Twilio, Nexmo, or local SMS gateway
    console.log(`SMS to ${phone}: ${message}`);
    // Implementation depends on your SMS service provider
  } catch (error) {
    console.error('SMS sending failed:', error);
    throw error;
  }
};

module.exports = {
  sendNotificationEmail,
  sendSMSNotification
};