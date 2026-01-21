# 💻 Installation & Setup Guide

## Prerequisites Check

Before you begin, make sure you have:

### Required
- ✅ **Node.js** (v16.0.0 or higher)
  - Download: https://nodejs.org/
  - Check version: `node --version`
  
- ✅ **npm** (comes with Node.js)
  - Check version: `npm --version`

### Optional
- Git (for version control)
- Code editor (VS Code recommended)

---

## Step-by-Step Installation

### Step 1: Verify Node.js Installation

Open your terminal and run:

```bash
node --version
```

You should see something like: `v16.0.0` or higher

If not, download and install Node.js from: https://nodejs.org/

---

### Step 2: Navigate to Project Directory

```bash
cd /Users/macbookpro/Desktop/p1
```

Or use your file explorer to open terminal in the project folder.

---

### Step 3: Install Dependencies

Run the following command:

```bash
npm install
```

**What this does:**
- Downloads all required packages
- Sets up the project dependencies
- Creates `node_modules` folder
- Creates `package-lock.json`

**Expected output:**
```
added 300+ packages in 2-3 minutes
```

**If you see warnings:** That's normal! Warnings are okay, errors are not.

---

### Step 4: Start Development Server

```bash
npm run dev
```

**Expected output:**
```
VITE v5.0.8  ready in 500 ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

---

### Step 5: Open in Browser

Your portfolio should automatically open in your default browser.

If not, manually open: `http://localhost:3000`

---

## 🎉 Success!

You should now see your 3D portfolio running with:
- Animated 3D sphere in the hero section
- Smooth scroll navigation
- All sections visible
- Responsive design

---

## Common Installation Issues

### Issue 1: "npm: command not found"

**Problem:** Node.js/npm is not installed

**Solution:**
1. Download Node.js from https://nodejs.org/
2. Install the LTS version
3. Restart your terminal
4. Try again

---

### Issue 2: "EACCES: permission denied"

**Problem:** Permission issues (common on Mac/Linux)

**Solution:**
```bash
sudo npm install
```

Or fix npm permissions:
```bash
sudo chown -R $USER /usr/local/lib/node_modules
```

---

### Issue 3: "Port 3000 is already in use"

**Problem:** Another application is using port 3000

**Solution 1:** Stop the other application

**Solution 2:** Change the port in `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001,  // Change to any available port
    open: true
  }
})
```

---

### Issue 4: "Module not found" errors

**Problem:** Dependencies not installed correctly

**Solution:**
```bash
# Remove node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

---

### Issue 5: Slow installation

**Problem:** Network speed or npm registry issues

**Solution:** Use a faster registry:
```bash
npm install --registry=https://registry.npmjs.org/
```

---

### Issue 6: "Cannot find module 'vite'"

**Problem:** Vite not installed

**Solution:**
```bash
npm install vite --save-dev
```

---

## Verification Checklist

After installation, verify everything works:

- [ ] `npm install` completed without errors
- [ ] `npm run dev` starts the server
- [ ] Browser opens automatically
- [ ] Portfolio loads at http://localhost:3000
- [ ] 3D sphere is visible and rotating
- [ ] Navigation works
- [ ] All sections load
- [ ] No console errors (press F12 to check)

---

## Development Workflow

### Starting Development
```bash
npm run dev
```
- Starts local server
- Enables hot reload (auto-refresh on save)
- Opens browser automatically

### Making Changes
1. Edit files in `src/` folder
2. Save the file
3. Browser auto-refreshes
4. See changes immediately

### Stopping Server
Press `Ctrl + C` in terminal

---

## Building for Production

### Step 1: Create Production Build
```bash
npm run build
```

This creates an optimized `dist` folder with:
- Minified JavaScript
- Optimized CSS
- Compressed assets
- Production-ready files

### Step 2: Preview Production Build
```bash
npm run preview
```

Opens production build at http://localhost:4173

### Step 3: Deploy
Upload the `dist` folder to your hosting provider.

---

## Package Information

### Dependencies (Runtime)

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^18.2.0 | UI framework |
| react-dom | ^18.2.0 | React DOM renderer |
| @react-three/fiber | ^8.15.12 | React renderer for Three.js |
| @react-three/drei | ^9.92.7 | Three.js helpers |
| three | ^0.160.0 | 3D graphics library |
| framer-motion | ^10.16.16 | Animation library |
| react-intersection-observer | ^9.5.3 | Scroll animations |
| react-leaflet | ^4.2.1 | React wrapper for Leaflet |
| leaflet | ^1.9.4 | Interactive maps |
| react-icons | ^5.0.1 | Icon library |

### Dev Dependencies (Build Time)

| Package | Version | Purpose |
|---------|---------|---------|
| vite | ^5.0.8 | Build tool |
| @vitejs/plugin-react | ^4.2.1 | React plugin for Vite |
| tailwindcss | ^3.4.0 | CSS framework |
| autoprefixer | ^10.4.16 | CSS vendor prefixes |
| postcss | ^8.4.32 | CSS processor |

**Total Size:** ~300MB (node_modules)

---

## Environment Setup

### Recommended VS Code Extensions

1. **ES7+ React/Redux/React-Native snippets**
   - Quick React snippets

2. **Tailwind CSS IntelliSense**
   - Autocomplete for Tailwind classes

3. **ESLint**
   - Code linting

4. **Prettier**
   - Code formatting

5. **Auto Rename Tag**
   - Rename paired tags

### VS Code Settings

Create `.vscode/settings.json`:
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "tailwindCSS.experimental.classRegex": [
    ["cva\\(([^)]*)\\)", "[\"'`]([^\"'`]*).*?[\"'`]"]
  ]
}
```

---

## Updating Dependencies

### Check for Updates
```bash
npm outdated
```

### Update All Packages
```bash
npm update
```

### Update Specific Package
```bash
npm update package-name
```

---

## Troubleshooting Commands

### Clear npm Cache
```bash
npm cache clean --force
```

### Reinstall Everything
```bash
rm -rf node_modules package-lock.json
npm install
```

### Check npm Configuration
```bash
npm config list
```

### Verify Installation
```bash
npm list
```

---

## Performance Tips

### Faster Installation
```bash
# Use npm ci for clean installs (faster)
npm ci
```

### Reduce Bundle Size
- Remove unused dependencies
- Use code splitting
- Optimize images
- Enable gzip compression

---

## Next Steps After Installation

1. ✅ **Verify** - Check everything works
2. 📖 **Read** - Review START_HERE.md
3. ✏️ **Customize** - Update your information
4. 🎨 **Style** - Change colors and branding
5. 🖼️ **Content** - Add your projects
6. 🚀 **Deploy** - Share with the world

---

## Quick Command Reference

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Clean install
npm ci

# Update packages
npm update

# Check for outdated packages
npm outdated
```

---

## System Requirements

### Minimum
- Node.js 16+
- 2GB RAM
- Modern browser with WebGL support

### Recommended
- Node.js 18+
- 4GB RAM
- Chrome/Firefox/Safari (latest)
- SSD for faster builds

---

## Browser Support

### Fully Supported ✅
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Partially Supported ⚠️
- Older browsers (no 3D features)
- IE 11 (not supported)

### Required Features
- WebGL (for 3D graphics)
- ES6+ JavaScript
- CSS Grid
- Flexbox

---

## Getting Help

### Installation Issues
1. Check this guide
2. Review error messages
3. Search error on Google
4. Check npm documentation

### Code Issues
1. Check browser console (F12)
2. Review component files
3. Check documentation files
4. Verify file paths

---

## Success Indicators

✅ Installation successful when:
- No error messages during `npm install`
- `npm run dev` starts without errors
- Browser opens automatically
- Portfolio loads completely
- 3D elements render
- No console errors
- Smooth animations work

---

## Post-Installation

### Immediate Tasks
- [ ] Verify installation
- [ ] Test in browser
- [ ] Check all sections load
- [ ] Test navigation
- [ ] Check mobile view

### Before Customizing
- [ ] Read documentation
- [ ] Understand project structure
- [ ] Plan your changes
- [ ] Backup original files

---

**Installation Complete! 🎉**

Your 3D portfolio is ready for customization!

Next: Read **START_HERE.md** for your next steps.

---

**Need help?** Check the other documentation files:
- START_HERE.md - Overview and next steps
- QUICKSTART.md - Quick start guide
- CUSTOMIZATION_GUIDE.md - How to customize
- README.md - Complete documentation
