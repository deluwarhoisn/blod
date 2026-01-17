# 🚀 Deploy করার সহজ পদ্ধতি

## ১. Build করুন
```bash
npm run build
```

## ২. Netlify এ Deploy করুন

### Method A: Drag & Drop (সবচেয়ে সহজ)
1. [netlify.com](https://netlify.com) এ যান
2. Sign up/Login করুন
3. `out` ফোল্ডারটি drag করে drop করুন
4. Deploy complete!

### Method B: GitHub থেকে
1. GitHub এ push করুন:
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

2. Netlify এ:
   - "New site from Git" ক্লিক করুন
   - GitHub repository select করুন
   - Build command: `npm run build`
   - Publish directory: `out`
   - Deploy site ক্লিক করুন

## ৩. Live URL পাবেন!
আপনার ওয়েবসাইট এখন live! 🎉

## 📁 প্রয়োজনীয় ফাইলগুলো:
✅ `netlify.toml` - Netlify configuration
✅ `next.config.js` - Next.js export settings  
✅ `package.json` - Build scripts
✅ All components and pages

## 🔧 Admin Access:
- URL: `your-site.netlify.app/admin`
- সব features কাজ করবে!

## 📞 Support:
- Developer: Deluwar Hossain
- Email: babuhossen301@gmail.com