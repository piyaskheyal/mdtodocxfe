# Quick Start Guide

## 🚀 Getting Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Backend (in another terminal)
Make sure your FastAPI backend is running on `http://localhost:8000`

### 3. Start Frontend
```bash
npm run dev
```

Visit: http://localhost:5173

## 📌 Common Commands

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run preview      # Preview production build
```

## ✅ Checklist Before Starting

- [ ] Node.js 16+ installed (`node --version`)
- [ ] Backend running on http://localhost:8000
- [ ] Dependencies installed (`npm install`)

## 🎯 Usage

### Convert Text
1. Click "Paste Text" tab
2. Enter markdown
3. Click "Convert to DOCX"
4. Download file

### Upload File
1. Click "Upload File" tab
2. Drag & drop .md file
3. Click "Upload and Convert"
4. Download file

## 🔧 Configuration

Edit `.env` to change backend URL:
```env
VITE_API_URL=http://localhost:8000
```

## 🆘 Troubleshooting

**Backend not connected?**
- Check if backend is running: `curl http://localhost:8000/health`
- Verify CORS is enabled in backend

**File upload not working?**
- Ensure file is `.md` format
- File must be under 10MB

**Build errors?**
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📱 Features

✅ Paste markdown text and convert
✅ Upload .md files with drag-and-drop
✅ Real-time validation
✅ Loading indicators
✅ Error handling
✅ Mobile responsive
✅ Sample markdown templates

---

Need help? Check the full README.md
