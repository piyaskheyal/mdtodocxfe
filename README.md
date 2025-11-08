# Markdown to DOCX Converter - Frontend

A modern, user-friendly React application for converting Markdown files to Microsoft Word (DOCX) format. Built with React and Vite, this frontend integrates seamlessly with the FastAPI backend.

![Markdown to DOCX Converter](https://img.shields.io/badge/React-18.3-blue) ![Vite](https://img.shields.io/badge/Vite-5.4-purple) ![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

### 🎯 Core Functionality
- **Text Conversion**: Paste markdown text directly and convert to DOCX
- **File Upload**: Upload `.md` files with drag-and-drop support
- **Instant Download**: Automatic download of converted DOCX files
- **Real-time Validation**: Input validation and error handling

### 💅 User Experience
- **Tab Navigation**: Clean interface with two conversion methods
- **Loading States**: Visual feedback during conversion
- **Error Messages**: User-friendly error notifications
- **Success Notifications**: Clear confirmation with download options
- **Sample Templates**: Pre-loaded markdown examples
- **Character Counter**: Track markdown text length
- **File Size Display**: Show uploaded file information

### 📱 Responsive Design
- **Mobile Friendly**: Works on all screen sizes
- **Touch Optimized**: Drag-and-drop on mobile devices
- **Adaptive Layout**: Flexible grid system

### 🎨 Modern UI
- **Gradient Header**: Eye-catching purple gradient
- **Clean Typography**: Modern font stack
- **Smooth Animations**: Fade-in effects and transitions
- **Accessible**: ARIA labels and keyboard navigation
- **Status Indicators**: Backend connection monitoring

## 🚀 Quick Start

### Prerequisites

Before running this application, ensure you have:

- **Node.js** (version 16 or higher)
- **npm** (comes with Node.js)
- **Backend Server** running on `http://localhost:8000`

### Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd /home/kheyal/dev/mdtodocxfe
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   The application will automatically open at `http://localhost:5173`

### Build for Production

To create an optimized production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## 📁 Project Structure

```
mdtodocxfe/
├── public/                  # Static assets
├── src/
│   ├── components/          # React components
│   │   ├── TextConverter.jsx       # Paste text conversion
│   │   ├── TextConverter.css
│   │   ├── FileUploader.jsx        # File upload conversion
│   │   ├── FileUploader.css
│   │   ├── DownloadButton.jsx      # Download component
│   │   ├── DownloadButton.css
│   │   ├── LoadingSpinner.jsx      # Loading indicator
│   │   ├── LoadingSpinner.css
│   │   ├── ErrorMessage.jsx        # Error display
│   │   └── ErrorMessage.css
│   ├── services/
│   │   └── api.js           # API integration layer
│   ├── App.jsx              # Main application component
│   ├── App.css              # Main application styles
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global styles
├── .env                     # Environment variables
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🔧 Configuration

### Environment Variables

The application uses environment variables for configuration. Edit `.env` to change settings:

```env
VITE_API_URL=http://localhost:8000
```

**Note**: After changing `.env`, restart the development server.

## 💡 Usage

### Method 1: Paste Markdown Text

1. Click on the **"Paste Text"** tab
2. (Optional) Enter a custom filename
3. Paste or type your markdown content in the textarea
4. Click **"Load Sample"** to see an example
5. Click **"Convert to DOCX"** button
6. Download the generated file

### Method 2: Upload Markdown File

1. Click on the **"Upload File"** tab
2. Either:
   - Drag and drop a `.md` file into the dropzone
   - Click **"Browse Files"** to select a file
3. Click **"Upload and Convert"** button
4. Download the generated file

### Supported Markdown Features

The converter supports:
- ✅ **Headings** (H1-H6)
- ✅ **Bold** and *italic* text
- ✅ **Lists** (ordered and unordered)
- ✅ **Code blocks** with syntax highlighting
- ✅ **Tables** with proper formatting
- ✅ **Math formulas** (LaTeX)
- ✅ **Links** and images
- ✅ **Blockquotes**
- ✅ **Horizontal rules**

### Example Markdown

```markdown
# Hello World

This is **bold** text and this is *italic*.

## Features

- Tables
- Lists
- Code blocks
- Math formulas

## Sample Table

| Name | Age | City |
|------|-----|------|
| John | 30  | NYC  |
| Jane | 25  | LA   |

## Code Example

\`\`\`python
def hello():
    print("Hello, World!")
\`\`\`

## Math Formula

The quadratic formula: $x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}$
```

## 🔌 API Integration

The frontend communicates with the backend using these endpoints:

### Convert Text
```javascript
POST http://localhost:8000/convert/text
Content-Type: application/json

{
  "markdown": "# Hello World",
  "filename": "my-document"  // optional
}
```

### Upload File
```javascript
POST http://localhost:8000/convert/upload
Content-Type: multipart/form-data

FormData with 'file' field
```

### Download File
```javascript
GET http://localhost:8000/download/{filename}
```

### Health Check
```javascript
GET http://localhost:8000/health
```

## 🎨 Customization

### Changing Colors

Edit `src/App.css` to customize the color scheme:

```css
:root {
  --primary-color: #007bff;      /* Primary blue */
  --success-color: #28a745;      /* Success green */
  --error-color: #dc3545;        /* Error red */
  --background: #f5f7fa;         /* Page background */
  --surface: #ffffff;            /* Card background */
}
```

### Modifying the Header Gradient

Edit the gradient in `src/App.css`:

```css
.app-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

## 🐛 Troubleshooting

### Backend Connection Issues

If you see "Backend server is not responding":

1. Ensure the backend is running:
   ```bash
   # In your backend directory
   uvicorn main:app --reload
   ```

2. Check the backend URL in `.env`:
   ```env
   VITE_API_URL=http://localhost:8000
   ```

3. Verify CORS is enabled in the backend

### File Upload Issues

If file uploads fail:

- Ensure the file is a valid `.md` file
- Check file size (must be under 10MB)
- Verify the backend accepts file uploads

### Build Issues

If you encounter build errors:

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📦 Dependencies

### Production Dependencies
- **react**: ^18.3.1
- **react-dom**: ^18.3.1

### Development Dependencies
- **@vitejs/plugin-react**: ^4.3.1
- **vite**: ^5.4.2

## 🚀 Deployment

### Deploy to Vercel

```bash
npm run build
vercel --prod
```

### Deploy to Netlify

```bash
npm run build
netlify deploy --prod --dir=dist
```

### Environment Variables for Production

Set these in your hosting platform:
- `VITE_API_URL`: Your production backend URL

## 📝 Development

### Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build

### Code Style

The project follows standard React best practices:
- Functional components with hooks
- Component-scoped CSS
- Descriptive variable names
- JSDoc comments for functions

## 🧪 Testing Checklist

Before deploying, verify:

- ✅ Text paste conversion works
- ✅ File upload conversion works
- ✅ Download button/link works
- ✅ Error messages display correctly
- ✅ Loading states show during API calls
- ✅ Empty input validation works
- ✅ Only .md files can be uploaded
- ✅ Responsive on mobile and desktop
- ✅ Backend connection status displays
- ✅ Sample markdown loads correctly

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with [React](https://react.dev/)
- Powered by [Vite](https://vitejs.dev/)
- Icons from emoji set
- Backend conversion by [Pandoc](https://pandoc.org/)

## 📧 Support

If you encounter any issues or have questions, please:
1. Check the troubleshooting section
2. Ensure the backend is running
3. Check browser console for errors

---

**Happy Converting! 🎉**
