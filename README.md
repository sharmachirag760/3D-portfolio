# 3D Portfolio - Immersive Web Experience

A stunning, modern portfolio website featuring 3D elements, smooth animations, and an eye-catching design built with React, Three.js, and Tailwind CSS.

## ✨ Features

- 🎨 **3D Interactive Elements** - Beautiful 3D animations using Three.js and React Three Fiber
- 🎭 **Smooth Animations** - Powered by Framer Motion for buttery smooth transitions
- 📱 **Fully Responsive** - Looks great on all devices from mobile to desktop
- 🗺️ **Interactive Map** - Real-time location display with Leaflet
- 🖼️ **Image Gallery** - Stunning portfolio gallery with lightbox functionality
- 🎯 **Skills Showcase** - Dynamic skills section with 3D visualization
- 💼 **Services Section** - Professional service offerings with beautiful cards
- 🌟 **Modern UI/UX** - Glass morphism, gradients, and contemporary design
- ⚡ **Fast Performance** - Optimized for speed and user experience
- 🎬 **Animated Backgrounds** - Dynamic particle effects and gradient overlays

## 🚀 Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Lightning-fast build tool
- **Three.js & React Three Fiber** - 3D graphics and animations
- **@react-three/drei** - Useful helpers for React Three Fiber
- **Framer Motion** - Animation library
- **Tailwind CSS** - Utility-first CSS framework
- **React Leaflet** - Interactive maps
- **React Icons** - Icon library
- **React Intersection Observer** - Scroll-triggered animations

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to:
```
http://localhost:3000
```

## 🏗️ Build for Production

```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 📁 Project Structure

```
p1/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar with smooth scrolling
│   │   ├── Hero.jsx            # Hero section with 3D sphere
│   │   ├── About.jsx           # About section with stats
│   │   ├── Skills.jsx          # Skills with 3D visualization
│   │   ├── Services.jsx        # Services showcase
│   │   ├── Gallery.jsx         # Portfolio gallery with lightbox
│   │   ├── Map.jsx             # Contact section with map
│   │   ├── Footer.jsx          # Footer with links and social
│   │   └── VideoBackground.jsx # Animated background
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── public/                     # Static assets
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🎨 Customization

### Colors
Edit the color scheme in `tailwind.config.js`:
```javascript
colors: {
  primary: '#6366f1',    // Indigo
  secondary: '#8b5cf6',  // Purple
  dark: '#0f172a',
  darker: '#020617',
}
```

### Content
Update the content in each component:
- **Hero.jsx** - Name, title, and introduction
- **About.jsx** - About information and statistics
- **Skills.jsx** - Your skills and expertise
- **Services.jsx** - Services you offer
- **Gallery.jsx** - Portfolio projects
- **Map.jsx** - Contact information and location

### Images
Replace the placeholder images in `Gallery.jsx` with your own project images.

## 🌐 Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload the 'dist' folder to Netlify
```

### GitHub Pages
```bash
npm run build
# Configure your repository for GitHub Pages
```

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints for:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## ⚡ Performance Optimization

- Code splitting with React lazy loading
- Optimized images and assets
- Minimal third-party dependencies
- Efficient 3D rendering with Three.js
- CSS purging with Tailwind

## 🎯 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

MIT License - feel free to use this for your own portfolio!

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

**John Doe**
- Website: [johndoe.com](https://johndoe.com)
- GitHub: [@johndoe](https://github.com/johndoe)
- LinkedIn: [John Doe](https://linkedin.com/in/johndoe)

## 🙏 Acknowledgments

- Three.js community
- React Three Fiber team
- Framer Motion
- All open-source contributors

---

Made with ❤️ and React
