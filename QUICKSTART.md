# 🚀 Quick Start Guide

## Prerequisites

Make sure you have the following installed:
- Node.js (version 16 or higher) - [Download here](https://nodejs.org/)
- npm (comes with Node.js)

## Getting Started

Follow these simple steps to get your 3D portfolio running:

### Step 1: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required packages including:
- React and React DOM
- Three.js and React Three Fiber
- Framer Motion
- Tailwind CSS
- React Leaflet
- And more...

### Step 2: Start Development Server

```bash
npm run dev
```

The application will start at `http://localhost:3000`

### Step 3: View Your Portfolio

Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:3000`)

## 🎨 Customization Checklist

To make this portfolio your own, update the following:

### 1. Personal Information
- [ ] Update name in `src/components/Hero.jsx` (line 60)
- [ ] Update title/role in `src/components/Hero.jsx` (line 63)
- [ ] Update bio in `src/components/Hero.jsx` (line 67)
- [ ] Update about section in `src/components/About.jsx`
- [ ] Update contact info in `src/components/Map.jsx` (lines 23-46)

### 2. Skills & Services
- [ ] Add/remove skills in `src/components/Skills.jsx` (lines 39-73)
- [ ] Update services in `src/components/Services.jsx` (lines 14-74)

### 3. Portfolio Gallery
- [ ] Replace placeholder images in `src/components/Gallery.jsx` (lines 19-82)
- [ ] Add your own project descriptions

### 4. Social Links
- [ ] Update social media links in `src/components/Hero.jsx` (lines 79-84)
- [ ] Update footer social links in `src/components/Footer.jsx` (lines 83-87)

### 5. Map Location
- [ ] Update coordinates in `src/components/Map.jsx` (line 23)
- [ ] Change the location to your city/address

### 6. Colors & Branding
- [ ] Edit colors in `tailwind.config.js` (lines 7-12)
- [ ] Update brand name in `src/components/Navbar.jsx` and `src/components/Footer.jsx`

## 📝 Common Tasks

### Adding New Sections

1. Create a new component in `src/components/`
2. Import it in `src/App.jsx`
3. Add it to the component tree

### Changing Colors

Edit the `tailwind.config.js` file:

```javascript
colors: {
  primary: '#YOUR_COLOR',
  secondary: '#YOUR_COLOR',
  // ...
}
```

### Adding More Skills

In `src/components/Skills.jsx`, add to the `skillCategories` array:

```javascript
{ name: 'Skill Name', level: 90, Icon: IconName, color: '#COLOR' }
```

## 🐛 Troubleshooting

### Issue: Module not found errors
**Solution:** Run `npm install` again

### Issue: Port already in use
**Solution:** Either:
- Stop the process using port 3000
- Change the port in `vite.config.js`

### Issue: 3D elements not rendering
**Solution:** Make sure your browser supports WebGL

### Issue: Map not displaying
**Solution:** Check internet connection (map tiles load from external source)

## 📱 Testing Responsiveness

Test your portfolio on different screen sizes:
- Desktop: Full browser
- Tablet: Browser dev tools (F12) → Toggle device toolbar
- Mobile: Same as above, select mobile device

## 🚀 Deployment

### Option 1: Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Option 2: Netlify
1. Run `npm run build`
2. Drag and drop the `dist` folder to Netlify

### Option 3: GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
3. Run `npm run deploy`

## 💡 Tips

1. **Performance**: Keep image sizes under 500KB
2. **SEO**: Update meta tags in `index.html`
3. **Animations**: Adjust animation speeds in component files
4. **3D Elements**: Adjust camera positions for better views

## 📞 Need Help?

- Check the main README.md for detailed documentation
- Review component files for inline comments
- Test changes incrementally

## ✅ Final Checklist Before Launch

- [ ] All personal information updated
- [ ] All placeholder images replaced
- [ ] Social media links working
- [ ] Contact form configured (if using backend)
- [ ] Tested on mobile devices
- [ ] Checked in multiple browsers
- [ ] Optimized images
- [ ] Updated meta tags for SEO
- [ ] Removed console.logs
- [ ] Built production version successfully

---

**Happy Coding! 🎉**

Your portfolio is ready to impress!
