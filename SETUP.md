# 🚀 Complete Setup Guide

## Welcome to Markdown to DOCX Converter!

This guide will help you get the React frontend up and running in minutes.

---

## 📋 Prerequisites Check

Before starting, verify you have:

```bash
# Check Node.js version (should be 16+)
node --version

# Check npm version
npm --version
```

If Node.js is not installed, download it from: https://nodejs.org/

---

## 🎯 Step-by-Step Setup

### Step 1: Navigate to Project Directory

```bash
cd /home/kheyal/dev/mdtodocxfe
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- React 18.3.1
- React DOM 18.3.1
- Vite 5.4.2
- Vite React Plugin

**Expected output**: "added 62 packages" (approximately)

### Step 3: Verify Backend is Running

Open a new terminal and check if your backend is running:

```bash
curl http://localhost:8000/health
```

**Expected response**:
```json
{
  "status": "healthy",
  "pandoc_installed": true
}
```

If the backend is **NOT running**, start it first:
```bash
# Navigate to your backend directory
cd /path/to/your/backend

# Start the backend
uvicorn main:app --reload
```

### Step 4: Start the Frontend

```bash
npm run dev
```

**Expected output**:
```
  VITE v5.4.2  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

The application should automatically open in your browser at:
**http://localhost:5173**

---

## 🎨 What You Should See

### Homepage
1. **Header**: Purple gradient with "Markdown to DOCX Converter" title
2. **Status Indicator**: Green "Connected to backend" or red error message
3. **Tabs**: Two tabs - "Paste Text" and "Upload File"
4. **Tab Content**: Form to convert markdown

### Paste Text Tab
- Filename input (optional)
- Large textarea for markdown
- "Load Sample" button
- Character counter
- "Convert to DOCX" button
- "Clear" button

### Upload File Tab
- Drag-and-drop zone
- "Browse Files" button
- File requirements (accepts .md files up to 10MB)

---

## ✅ Testing the Application

### Test 1: Text Conversion

1. Click on **"Paste Text"** tab
2. Click **"Load Sample"** button
3. Click **"Convert to DOCX"** button
4. Wait for conversion (you'll see a spinner)
5. Click **"Download [filename].docx"** button
6. Verify the DOCX file downloads

### Test 2: File Upload

1. Click on **"Upload File"** tab
2. Create a test file:
   ```bash
   echo "# Test\nThis is a **test**" > test.md
   ```
3. Drag `test.md` into the dropzone OR click "Browse Files"
4. Click **"Upload and Convert"** button
5. Click **"Download [filename].docx"** button
6. Verify the DOCX file downloads

---

## 🔧 Configuration

### Changing Backend URL

Edit `.env` file:
```env
VITE_API_URL=http://localhost:8000
```

After changing, restart the dev server:
```bash
# Press Ctrl+C to stop
# Then restart
npm run dev
```

### Changing Port

Edit `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,  // Change to your preferred port
    open: true
  }
})
```

---

## 🐛 Troubleshooting

### Problem: Backend Not Connected

**Symptom**: Red error message "Backend server is not responding"

**Solutions**:
1. Check if backend is running:
   ```bash
   curl http://localhost:8000/health
   ```
2. Verify `.env` has correct URL
3. Check for CORS issues in browser console
4. Restart both frontend and backend

### Problem: File Upload Fails

**Symptom**: Error message when uploading file

**Solutions**:
1. Ensure file extension is `.md`
2. Check file size (must be under 10MB)
3. Verify backend upload endpoint is working:
   ```bash
   curl -F "file=@test.md" http://localhost:8000/convert/upload
   ```

### Problem: Port Already in Use

**Symptom**: Error "Port 5173 is already in use"

**Solutions**:
1. Kill the process using the port:
   ```bash
   lsof -ti:5173 | xargs kill -9
   ```
2. Or change the port in `vite.config.js`

### Problem: npm install fails

**Solutions**:
1. Clear npm cache:
   ```bash
   npm cache clean --force
   ```
2. Remove and reinstall:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

### Problem: White screen / React errors

**Solutions**:
1. Check browser console for errors
2. Hard refresh: Ctrl+Shift+R (or Cmd+Shift+R on Mac)
3. Clear browser cache
4. Restart dev server

---

## 🎯 Common Commands Reference

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build

# Maintenance
npm install          # Install dependencies
npm update           # Update dependencies
npm audit fix        # Fix security vulnerabilities

# Project Info
npm list             # List installed packages
npm outdated         # Check for outdated packages
```

---

## 📁 Project File Overview

```
mdtodocxfe/
├── src/
│   ├── components/          # React components
│   │   ├── TextConverter    # Text conversion UI
│   │   ├── FileUploader     # File upload UI
│   │   ├── LoadingSpinner   # Loading indicator
│   │   ├── ErrorMessage     # Error display
│   │   └── DownloadButton   # Download UI
│   ├── services/
│   │   └── api.js           # Backend API calls
│   ├── App.jsx              # Main app
│   ├── App.css              # Main styles
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── .env                     # Environment config
├── package.json             # Dependencies
├── vite.config.js           # Vite config
├── index.html               # HTML template
├── README.md                # Full documentation
├── QUICKSTART.md            # Quick reference
└── PROJECT_SUMMARY.md       # Project overview
```

---

## 🎓 How It Works

### Text Conversion Flow
1. User enters markdown in textarea
2. Click "Convert to DOCX"
3. Frontend sends POST to `/convert/text`
4. Backend converts using Pandoc
5. Backend returns download URL
6. Frontend triggers download

### File Upload Flow
1. User drops/selects .md file
2. Click "Upload and Convert"
3. Frontend sends FormData to `/convert/upload`
4. Backend saves file and converts
5. Backend returns download URL
6. Frontend triggers download

---

## 🌟 Features Available

- ✅ **Text Conversion**: Paste markdown directly
- ✅ **File Upload**: Drag & drop support
- ✅ **Real-time Validation**: Input checking
- ✅ **Error Handling**: User-friendly messages
- ✅ **Loading States**: Visual feedback
- ✅ **Download**: Automatic file download
- ✅ **Sample Data**: Example markdown
- ✅ **Mobile Responsive**: Works on all devices
- ✅ **Backend Status**: Connection monitoring
- ✅ **Accessibility**: ARIA labels, keyboard nav

---

## 📱 Supported Markdown Features

The converter supports all standard Markdown:

- ✅ Headings (H1-H6)
- ✅ **Bold** and *italic*
- ✅ Lists (ordered & unordered)
- ✅ Tables
- ✅ Code blocks
- ✅ Links and images
- ✅ Blockquotes
- ✅ Math formulas (LaTeX)
- ✅ Horizontal rules
- ✅ And more!

---

## 🚀 Production Build

When ready to deploy:

```bash
# Build for production
npm run build

# Output will be in ./dist folder
# Deploy the dist folder to your hosting service
```

**Deployment Options**:
- Vercel: `vercel --prod`
- Netlify: `netlify deploy --prod`
- GitHub Pages: Copy `dist` to `gh-pages` branch
- Any static hosting service

**Remember**: Set `VITE_API_URL` environment variable to your production backend URL!

---

## 🎉 You're All Set!

The frontend is now running and ready to convert Markdown to DOCX files!

### Quick Start:
```bash
npm install
npm run dev
```

### Access:
http://localhost:5173

### Documentation:
- Quick Reference: `QUICKSTART.md`
- Full Docs: `README.md`
- Project Info: `PROJECT_SUMMARY.md`

---

**Happy Converting! 🎉**

Need help? Check the troubleshooting section or full README.md
