# 🚀 Deployment Guide

This project can be deployed on multiple platforms. **Vercel** is recommended for the best experience.

## 📋 Prerequisites

1. **GitHub Account** (for Git-based deployment)
2. **Vercel Account** (free) - [Sign up here](https://vercel.com)
3. **Firebase Project** (already configured)

---

## 🌟 Option 1: Deploy on Vercel (Recommended)

### Why Vercel?
- ✅ Perfect for Vite/React apps
- ✅ Free tier with generous limits
- ✅ Automatic deployments from Git
- ✅ Zero configuration needed
- ✅ Global CDN
- ✅ Custom domains

### Steps:

#### 1. Push to GitHub
```bash
cd community-fund-app
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

#### 2. Deploy on Vercel

**Method A: Via Vercel Dashboard**
1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login with GitHub
3. Click "Add New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Vite configuration
6. Click "Deploy"
7. Done! 🎉

**Method B: Via Vercel CLI**
```bash
npm i -g vercel
cd community-fund-app
vercel login
vercel
```

#### 3. Environment Variables (if needed)
If you have any environment variables, add them in:
- Vercel Dashboard → Project → Settings → Environment Variables

#### 4. Custom Domain (Optional)
- Vercel Dashboard → Project → Settings → Domains
- Add your domain

---

## 🔥 Option 2: Deploy on Firebase Hosting

### Why Firebase Hosting?
- ✅ Same ecosystem as your Firebase services
- ✅ Free tier
- ✅ Easy integration with Firestore/Auth
- ✅ Custom domains

### Steps:

#### 1. Install Firebase CLI
```bash
npm install -g firebase-tools
```

#### 2. Login to Firebase
```bash
firebase login
```

#### 3. Initialize Firebase Hosting
```bash
cd community-fund-app
firebase init hosting
```

Select:
- Use existing project (select your Firebase project)
- Public directory: `dist`
- Single-page app: `Yes`
- Overwrite index.html: `No`

#### 4. Build the project
```bash
npm run build
```

#### 5. Deploy
```bash
firebase deploy --only hosting
```

Your app will be live at: `https://your-project-id.web.app`

---

## 🌐 Option 3: Deploy on Netlify

### Steps:

#### 1. Push to GitHub (same as Vercel)

#### 2. Deploy on Netlify
1. Go to [netlify.com](https://netlify.com)
2. Sign up/Login with GitHub
3. Click "Add new site" → "Import an existing project"
4. Select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

---

## ✅ Post-Deployment Checklist

- [ ] Test login functionality
- [ ] Verify Firebase connection
- [ ] Check all routes work correctly
- [ ] Test on mobile devices
- [ ] Verify admin/member role access
- [ ] Check environment variables (if any)

---

## 🔧 Troubleshooting

### Build Fails
- Check `package.json` scripts
- Ensure all dependencies are installed
- Check for TypeScript/ESLint errors

### Firebase Connection Issues
- Verify Firebase config in `src/firebase.js`
- Check Firebase project settings
- Ensure Firestore rules allow access

### Routing Issues (404 on refresh)
- Ensure SPA rewrite rules are configured
- Vercel: Already configured in `vercel.json`
- Firebase: Configured during `firebase init`

---

## 📊 Performance Tips

1. **Enable Compression**: Vercel/Netlify do this automatically
2. **Optimize Images**: Use WebP format
3. **Code Splitting**: Vite handles this automatically
4. **CDN**: All platforms provide global CDN

---

## 🔐 Security Notes

- Never commit `.env` files with secrets
- Use environment variables in deployment platform
- Review Firebase Security Rules
- Enable HTTPS (automatic on all platforms)

---

## 📞 Support

If you face any issues:
1. Check platform documentation
2. Review build logs
3. Check Firebase console for errors

---

**Recommended: Vercel** for the best developer experience! 🚀
