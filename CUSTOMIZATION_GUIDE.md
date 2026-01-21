# 🎨 Customization Guide

## Quick Customization Reference

### 1. Change Your Name and Title

**File:** `src/components/Hero.jsx`

```javascript
// Line 60-63
<h1 className="text-5xl md:text-7xl font-bold text-gradient animate-glow">
  Your Name Here  // ← Change this
</h1>
<p className="text-2xl md:text-3xl text-gray-300">
  Your Title Here  // ← Change this
</p>
```

### 2. Update Your Bio

**File:** `src/components/Hero.jsx`

```javascript
// Line 67-70
<motion.p variants={itemVariants} className="text-gray-400 text-lg max-w-xl leading-relaxed">
  Write your personal bio here. Talk about your expertise and what makes you unique.
</motion.p>
```

### 3. Change Color Scheme

**File:** `tailwind.config.js`

```javascript
colors: {
  primary: '#6366f1',    // Main brand color
  secondary: '#8b5cf6',  // Accent color
  dark: '#0f172a',       // Dark background
  darker: '#020617',     // Darker background
}
```

**Popular Color Schemes:**

**Blue Theme:**
```javascript
primary: '#3b82f6',
secondary: '#06b6d4',
```

**Green Theme:**
```javascript
primary: '#10b981',
secondary: '#059669',
```

**Orange/Red Theme:**
```javascript
primary: '#f97316',
secondary: '#ef4444',
```

**Pink/Purple Theme:**
```javascript
primary: '#ec4899',
secondary: '#a855f7',
```

### 4. Update About Section

**File:** `src/components/About.jsx`

```javascript
// Lines 39-48 - Update your story
<p className="text-gray-300 leading-relaxed">
  Your professional story here...
</p>

// Lines 27-30 - Update statistics
const stats = [
  { number: '5+', label: 'Years Experience', Icon: FaCode },
  { number: '100+', label: 'Projects Completed', Icon: FaRocket },
  // Update these numbers to match your experience
]
```

### 5. Customize Skills

**File:** `src/components/Skills.jsx`

**Add a new skill:**

```javascript
// In the appropriate category (Frontend/Backend/DevOps)
{ 
  name: 'Your Skill', 
  level: 85,  // Your proficiency (0-100)
  Icon: IconName,  // Import from react-icons
  color: '#HEX_COLOR' 
}
```

**Example - Adding Vue.js:**

```javascript
// At the top, import the icon
import { SiVuedotjs } from 'react-icons/si'

// In the Frontend skills array
{ name: 'Vue.js', level: 88, Icon: SiVuedotjs, color: '#4FC08D' }
```

### 6. Modify Services

**File:** `src/components/Services.jsx`

**Add a new service:**

```javascript
{
  Icon: FaYourIcon,  // Choose an icon
  title: 'Service Name',
  description: 'Service description here',
  features: [
    'Feature 1',
    'Feature 2',
    'Feature 3',
    'Feature 4'
  ]
}
```

### 7. Update Portfolio Gallery

**File:** `src/components/Gallery.jsx`

**Replace with your projects:**

```javascript
const projects = [
  {
    id: 1,
    title: 'Your Project Name',
    category: 'web',  // 'web', 'mobile', or '3d'
    image: 'https://your-image-url.com/image.jpg',
    description: 'Project description'
  },
  // Add more projects...
]
```

**Tips for images:**
- Use high-quality images (1200x800px recommended)
- Optimize images before uploading (use TinyPNG)
- Host on: Cloudinary, Imgur, or your own server
- Use consistent aspect ratios

### 8. Update Contact Information

**File:** `src/components/Map.jsx`

```javascript
// Line 23 - Update coordinates
const position = [YOUR_LAT, YOUR_LONG]
// Example: [40.7128, -74.0060] for New York

// Lines 26-45 - Update contact details
const contactInfo = [
  {
    Icon: FaMapMarkerAlt,
    title: 'Location',
    info: 'Your City, State ZIP',
    link: null
  },
  {
    Icon: FaEnvelope,
    title: 'Email',
    info: 'your@email.com',
    link: 'mailto:your@email.com'
  },
  // Update phone and website too
]
```

**Find your coordinates:**
1. Go to Google Maps
2. Right-click on your location
3. Click the coordinates to copy them

### 9. Update Social Media Links

**File:** `src/components/Hero.jsx` (Lines 79-84)

```javascript
{ Icon: FaGithub, href: 'https://github.com/yourusername' },
{ Icon: FaLinkedin, href: 'https://linkedin.com/in/yourusername' },
{ Icon: FaTwitter, href: 'https://twitter.com/yourusername' },
{ Icon: FaEnvelope, href: 'mailto:your@email.com' }
```

**File:** `src/components/Footer.jsx` (Lines 83-87)

Update the same links in the footer.

### 10. Change Brand Name

**File:** `src/components/Navbar.jsx` (Line 41)

```javascript
<motion.div className="text-2xl font-bold text-gradient cursor-pointer">
  Your Brand Name
</motion.div>
```

**File:** `src/components/Footer.jsx` (Line 84)

```javascript
<h3 className="text-3xl font-bold text-gradient">Your Brand Name</h3>
```

**File:** `index.html` (Line 7)

```html
<title>Your Name - Portfolio</title>
```

### 11. Adjust Animation Speeds

**Slower animations:**
```javascript
transition={{ duration: 1.5 }}  // Instead of 0.8
```

**Faster animations:**
```javascript
transition={{ duration: 0.3 }}  // Instead of 0.8
```

**Disable animations:**
```javascript
// Remove or comment out the motion components
// Replace <motion.div> with <div>
```

### 12. Modify 3D Elements

**File:** `src/components/Hero.jsx`

**Change sphere color:**
```javascript
// Line 16
<MeshDistortMaterial
  color="#YOUR_COLOR"  // Change this
  // ...
/>
```

**Adjust sphere animation speed:**
```javascript
// Line 10-11
meshRef.current.rotation.x = clock.getElapsedTime() * 0.5  // Increase for faster
meshRef.current.rotation.y = clock.getElapsedTime() * 0.5  // Increase for faster
```

**File:** `src/components/Skills.jsx`

**Change floating box colors:**
```javascript
// Lines 53-57
<FloatingBox position={[-2, 1, 0]} color="#YOUR_COLOR" speed={0.5} />
```

### 13. Background Customization

**File:** `src/components/VideoBackground.jsx`

**Change gradient colors:**
```javascript
// Line 7
<div className="absolute inset-0 bg-gradient-to-br from-darker via-dark to-purple-900 opacity-90"></div>
```

**Adjust particle count:**
```javascript
// Line 11 - Change 50 to any number
{[...Array(50)].map((_, i) => (
```

**Change spotlight colors:**
```javascript
// Lines 25-26
<div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[800px] h-[800px] bg-primary rounded-full opacity-10 blur-3xl"></div>
```

### 14. Typography Changes

**File:** `src/index.css`

**Change font:**
```css
body {
  font-family: 'Your Font', -apple-system, BlinkMacSystemFont, 'Segoe UI', ...;
}
```

**Popular font combinations:**

**Modern & Clean:**
```css
font-family: 'Inter', sans-serif;
```

**Professional:**
```css
font-family: 'Roboto', sans-serif;
```

**Creative:**
```css
font-family: 'Poppins', sans-serif;
```

**Add Google Fonts in `index.html`:**
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&display=swap" rel="stylesheet">
```

### 15. Mobile Responsiveness

**Adjust breakpoints in `tailwind.config.js`:**

```javascript
theme: {
  screens: {
    'sm': '640px',
    'md': '768px',
    'lg': '1024px',
    'xl': '1280px',
    '2xl': '1536px',
  }
}
```

### 16. Add Custom Sections

**Step 1:** Create new component in `src/components/YourSection.jsx`

```javascript
import React from 'react'
import { motion } from 'framer-motion'

const YourSection = () => {
  return (
    <section id="your-section" className="relative py-20 z-10">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-gradient mb-8">
          Your Section Title
        </h2>
        {/* Your content here */}
      </div>
    </section>
  )
}

export default YourSection
```

**Step 2:** Import in `src/App.jsx`

```javascript
import YourSection from './components/YourSection'

// Add to the component tree
<YourSection />
```

**Step 3:** Add to navigation in `src/components/Navbar.jsx`

```javascript
{ name: 'Your Section', href: '#your-section' }
```

### 17. Performance Optimization

**Optimize images:**
- Use WebP format
- Compress with TinyPNG
- Use appropriate sizes
- Lazy load images

**Code splitting:**
```javascript
// In App.jsx
const Gallery = React.lazy(() => import('./components/Gallery'))

// Wrap in Suspense
<Suspense fallback={<div>Loading...</div>}>
  <Gallery />
</Suspense>
```

### 18. SEO Optimization

**File:** `index.html`

```html
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  
  <!-- Update these -->
  <title>Your Name - Portfolio</title>
  <meta name="description" content="Your professional description" />
  <meta name="keywords" content="your, keywords, here" />
  <meta name="author" content="Your Name" />
  
  <!-- Open Graph for social media -->
  <meta property="og:title" content="Your Name - Portfolio" />
  <meta property="og:description" content="Your description" />
  <meta property="og:image" content="URL to your preview image" />
  <meta property="og:url" content="Your website URL" />
  
  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Your Name - Portfolio" />
  <meta name="twitter:description" content="Your description" />
  <meta name="twitter:image" content="URL to your preview image" />
</head>
```

### 19. Deployment Configuration

**For Vercel:**
Create `vercel.json`:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

**For Netlify:**
Create `netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = "dist"
```

### 20. Environment Variables

Create `.env` file:
```env
VITE_API_URL=your_api_url
VITE_CONTACT_EMAIL=your@email.com
```

Use in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL
```

---

## 🎯 Quick Wins Checklist

- [ ] Update name and title
- [ ] Change color scheme
- [ ] Add your skills
- [ ] Update services
- [ ] Replace gallery images
- [ ] Update contact info
- [ ] Change social links
- [ ] Update brand name
- [ ] Optimize images
- [ ] Test on mobile

## 💡 Pro Tips

1. **Consistency is key** - Keep colors and spacing consistent
2. **Less is more** - Don't overcrowd with too many animations
3. **Test frequently** - Check changes in the browser often
4. **Mobile first** - Always test on mobile devices
5. **Performance matters** - Keep bundle size small
6. **Accessibility** - Ensure good color contrast
7. **Real content** - Use real projects and information
8. **Professional photos** - Use high-quality images
9. **Proofread** - Check all text for typos
10. **Get feedback** - Ask others to review your portfolio

---

**Need more help?** Check the README.md and FEATURES.md files!
