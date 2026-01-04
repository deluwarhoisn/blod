# কলমাকান্দা যুব রক্তদান ফাউন্ডেশন

**Kolmakanda Youth Blood Donation Foundation**

একটি অরাজনৈতিক বেছাশোনা রক্তদান ও সামাজিক সংগঠন

## 🩸 আমাদের সম্পর্কে

কলমাকান্দা যুব রক্তদান ফাউন্ডেশন নেত্রকোণা জেলার কলমাকান্দা উপজেলার একটি স্বেচ্ছাসেবী সংগঠন। আমরা নিজেরা রক্তদান করি এবং জরুরি প্রয়োজনে রক্তদাতা খুঁজে দেওয়ার আপ্রাণ চেষ্টা করি।

### আমাদের মূলমন্ত্র
- "রক্তের বাঁধনে, রক্তদানে এগিয়ে আসুন, গড়ি ইনসানে"
- "কলমাকান্দা যুব রক্তদান ফাউন্ডেশন" সবার পাশে, সব সময় ।

## 🌐 যোগাযোগ

- **ঠিকানা:** কলমাকান্দা, নেত্রকোণা
- **ফোন:** +৮৮ ০৯৬ ৩৮ ৫৫ ৮০ ৫৭
- **ইমেইল:** kalmakandaybdf@gmail.com
- **Facebook Page:** [facebook.com/blood.kybdf](https://facebook.com/blood.kybdf)
- **Facebook Group:** [facebook.com/groups/kbdf.bd](https://facebook.com/groups/kbdf.bd)
- **YouTube:** [youtube.com/@kbdf2023](https://youtube.com/@kbdf2023)

## 🚀 প্রযুক্তিগত বিবরণ

এই ওয়েবসাইটটি আধুনিক প্রযুক্তি ব্যবহার করে তৈরি:

### Frontend
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Hook Form** - Form management
- **React Query** - Data fetching
- **React Hot Toast** - Notifications

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Nodemailer** - Email service
- **bcryptjs** - Password hashing

## 📦 ইনস্টলেশন

### Prerequisites
- Node.js (v18 or higher)
- MongoDB
- npm or yarn

### Frontend Setup
```bash
# Clone the repository
git clone <repository-url>
cd kolmakanda-blood-donation

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Start development server
npm run dev
```

### Backend Setup
```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Seed database with sample data
npm run seed

# Start development server
npm run dev
```

## 🔧 Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/kolmakanda_blood
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=kalmakandaybdf@gmail.com
EMAIL_PASS=your_app_password
FRONTEND_URL=http://localhost:3000
ADMIN_EMAIL=admin@kalmakandaybdf.org
ADMIN_PHONE=+8809638558057
```

## 🎯 বৈশিষ্ট্যসমূহ

### 🏠 মূল বৈশিষ্ট্য
- রক্তদাতা নিবন্ধন ও খোঁজ
- জরুরি রক্তের আবেদন
- রিয়েল-টাইম রক্তদাতা ম্যাচিং
- ইমেইল ও SMS নোটিফিকেশন
- অ্যাডমিন ড্যাশবোর্ড
- পরিসংখ্যান ও রিপোর্ট

### 👥 রক্তদাতা ব্যবস্থাপনা
- সম্পূর্ণ প্রোফাইল ব্যবস্থাপনা
- রক্তদানের ইতিহাস ট্র্যাকিং
- উপলব্ধতা স্ট্যাটাস
- এলাকাভিত্তিক অনুসন্ধান

### 🆘 জরুরি সেবা
- ২৪/৭ হটলাইন সেবা
- জরুরি অবস্থার ভিত্তিতে অগ্রাধিকার
- স্বয়ংক্রিয় রক্তদাতা ম্যাচিং
- তাৎক্ষণিক নোটিফিকেশন

### 📊 অ্যাডমিন প্যানেল
- সম্পূর্ণ ড্যাশবোর্ড
- রক্তদাতা ও আবেদন ব্যবস্থাপনা
- পরিসংখ্যান ও বিশ্লেষণ
- ডেটা এক্সপোর্ট

## 🔐 API Endpoints

### Donors
- `GET /api/donors` - Get all donors
- `POST /api/donors/register` - Register new donor
- `GET /api/donors/:id` - Get donor by ID
- `PATCH /api/donors/:id/availability` - Update availability

### Blood Requests
- `POST /api/requests` - Create blood request
- `GET /api/requests` - Get all requests
- `GET /api/requests/:id` - Get request by ID
- `PATCH /api/requests/:id/status` - Update request status

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contacts (admin)

### Statistics
- `GET /api/stats` - Get overall statistics
- `GET /api/stats/blood-groups` - Blood group distribution
- `GET /api/stats/dashboard` - Dashboard summary

## 🛡️ নিরাপত্তা

- JWT-based authentication
- Input validation and sanitization
- Rate limiting
- CORS protection
- Helmet.js security headers
- Password hashing with bcrypt

## 📱 রেসপন্সিভ ডিজাইন

- Mobile-first approach
- Tablet and desktop optimized
- Touch-friendly interface
- Fast loading times

## 🤝 অবদান

আমরা সকল ধরনের অবদানকে স্বাগত জানাই। অনুগ্রহ করে:

1. Repository fork করুন
2. Feature branch তৈরি করুন
3. Changes commit করুন
4. Pull request পাঠান

## 📄 লাইসেন্স

এই প্রকল্পটি MIT লাইসেন্সের অধীনে লাইসেন্সপ্রাপ্ত।

## 🙏 কৃতজ্ঞতা

- সকল রক্তদাতা ও স্বেচ্ছাসেবকদের প্রতি
- কলমাকান্দা উপজেলার জনগণের প্রতি
- প্রযুক্তিগত সহায়তাকারীদের প্রতি

---

**"রক্তদান মহাদান - জীবন বাঁচান, মানুষ হন"**

কলমাকান্দা যুব রক্তদান ফাউন্ডেশন © ২০২৬