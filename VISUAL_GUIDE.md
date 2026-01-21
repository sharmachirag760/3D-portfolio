# 🎨 Visual Design Guide

## Color Palette

### Primary Colors
```
Primary (Indigo):    #6366f1  ████████
Secondary (Purple):  #8b5cf6  ████████
Dark Background:     #0f172a  ████████
Darker Background:   #020617  ████████
```

### Accent Colors
```
White:              #ffffff  ████████
Gray 300:           #d1d5db  ████████
Gray 400:           #9ca3af  ████████
Red (Heart):        #ef4444  ████████
```

### Gradients
```
Primary Gradient:   #6366f1 → #8b5cf6
Text Gradient:      #6366f1 → #a855f7 → #8b5cf6
Background:         #020617 → #0f172a → #581c87
```

## Typography

### Font Sizes
```
Hero Title:         5xl (48px) → 7xl (72px) on desktop
Section Titles:     4xl (36px) → 5xl (48px) on desktop
Subsection:         2xl (24px) → 3xl (30px)
Body Text:          base (16px) → lg (18px)
Small Text:         sm (14px)
```

### Font Weights
```
Regular:            400
Semibold:           600
Bold:               700
Extra Bold:         800
```

## Layout Structure

### Section Spacing
```
Vertical Padding:   py-20 (5rem top & bottom)
Container:          max-width with auto margins
Grid Gaps:          gap-6 (1.5rem) to gap-12 (3rem)
```

### Responsive Grid
```
Mobile:             1 column
Tablet:             2 columns (md:grid-cols-2)
Desktop:            4 columns (lg:grid-cols-4)
```

## Component Styles

### Glass Morphism
```css
Background:         rgba(255, 255, 255, 0.1)
Backdrop Blur:      16px
Border:             1px solid rgba(255, 255, 255, 0.2)
Border Radius:      1rem (16px) to 2rem (32px)
```

### Buttons

#### Primary Button
```
Background:         Linear gradient (primary → secondary)
Padding:            px-8 py-4
Border Radius:      9999px (fully rounded)
Font Weight:        600 (semibold)
Shadow:             Large shadow
Hover:              Scale 1.05, enhanced shadow
```

#### Glass Button
```
Background:         Glass effect
Padding:            px-8 py-4
Border Radius:      9999px
Font Weight:        600
Hover:              Scale 1.05
```

### Cards

#### Service Card
```
Background:         Glass morphism
Padding:            2rem (32px)
Border Radius:      1rem (16px)
Hover:              Lift up 10px, add shadow
Transition:         0.3s ease
```

#### Stat Card
```
Background:         Glass morphism
Padding:            1.5rem (24px)
Border Radius:      0.75rem (12px)
Icon Size:          4xl (36px)
Number Size:        4xl (36px)
```

## Animation Timings

### Duration
```
Fast:               0.3s
Normal:             0.5s - 0.8s
Slow:               1s - 1.5s
Very Slow:          2s+
```

### Delays
```
Stagger:            0.1s between items
Section Reveal:     0.2s - 0.4s
```

### Easing
```
Default:            ease-out
Smooth:             ease-in-out
Bounce:             cubic-bezier(0.68, -0.55, 0.265, 1.55)
```

## 3D Elements

### Hero Sphere
```
Size:               Scale 2.5
Color:              #6366f1 (Primary)
Distortion:         0.5
Speed:              2
Roughness:          0.2
Metalness:          0.8
Rotation Speed:     0.2 - 0.3
```

### Skills Floating Boxes
```
Size:               0.8 x 0.8 x 0.8
Colors:             Primary, Secondary, Purple variants
Metalness:          0.7
Roughness:          0.2
Float Range:        ±0.3 units
Rotation:           Continuous on X and Y axes
Speed:              0.4 - 0.8
```

### Lighting
```
Ambient Light:      Intensity 0.5
Directional Light:  Position [10, 10, 5], Intensity 1
Point Light:        Position [-10, -10, -5], Color #8b5cf6
```

## Background Effects

### Particles
```
Count:              50
Size:               1-5px
Opacity:            0.2
Animation:          Float (5-15s duration)
Distribution:       Random across viewport
```

### Grid Overlay
```
Line Color:         rgba(99, 102, 241, 0.5)
Opacity:            0.1
Grid Size:          50px x 50px
```

### Spotlights
```
Top Spotlight:      800x800px, Primary color, Opacity 0.1
Bottom Spotlight:   600x600px, Secondary color, Opacity 0.1
Blur:               3xl (64px)
```

## Icon Sizes

### Navigation
```
Social Icons:       2xl (24px)
Menu Icon:          2xl (24px)
```

### Sections
```
Service Icons:      3xl (30px)
Stat Icons:         4xl (36px)
Contact Icons:      xl (20px)
Footer Icons:       xl (20px)
```

## Hover Effects

### Scale Animations
```
Buttons:            1.05
Cards:              1.05
Icons:              1.1 - 1.2
Images:             1.1
```

### Lift Effects
```
Service Cards:      -10px (up)
Gallery Items:      -10px (up)
Buttons:            -5px (up)
```

### Color Transitions
```
Links:              white → primary
Icons:              white → brand color
Buttons:            Enhanced shadow
```

## Responsive Breakpoints

### Mobile (< 768px)
```
- Single column layouts
- Hamburger menu
- Stacked navigation
- Smaller font sizes
- Reduced padding
- Touch-friendly buttons (min 44px)
```

### Tablet (768px - 1024px)
```
- 2 column grids
- Medium font sizes
- Balanced spacing
- Hybrid navigation
```

### Desktop (> 1024px)
```
- 3-4 column grids
- Large font sizes
- Maximum spacing
- Full navigation
- Hover effects enabled
```

## Spacing System

### Padding/Margin Scale
```
xs:     0.5rem (8px)
sm:     1rem (16px)
md:     1.5rem (24px)
lg:     2rem (32px)
xl:     3rem (48px)
2xl:    4rem (64px)
```

### Component Spacing
```
Between Sections:   py-20 (5rem)
Card Padding:       p-6 to p-8
Button Padding:     px-6 py-3 to px-8 py-4
Input Padding:      px-4 py-3
```

## Shadow System

### Elevation Levels
```
Small:      0 1px 3px rgba(0,0,0,0.12)
Medium:     0 4px 6px rgba(0,0,0,0.1)
Large:      0 10px 15px rgba(0,0,0,0.1)
XL:         0 20px 25px rgba(0,0,0,0.1)
Glow:       0 0 20px rgba(99, 102, 241, 0.3)
```

### Hover Shadows
```
Button:     0 0 30px rgba(99, 102, 241, 0.5)
Card:       0 20px 40px rgba(99, 102, 241, 0.3)
```

## Border Radius

### Sizes
```
Small:      0.5rem (8px)
Medium:     0.75rem (12px)
Large:      1rem (16px)
XL:         1.5rem (24px)
2XL:        2rem (32px)
Full:       9999px (pill shape)
```

### Usage
```
Buttons:            Full (9999px)
Cards:              XL to 2XL
Inputs:             Large (1rem)
Images:             Large to XL
```

## Z-Index Layers

### Layer Stack
```
Background:         z-0
Content:            z-10
Navigation:         z-50
Lightbox:           z-50
Scroll to Top:      z-50
```

## Opacity Levels

### Background Elements
```
Video Overlay:      0.9
Glass Background:   0.1
Particles:          0.2
Grid:               0.1
Spotlights:         0.1
```

### Interactive Elements
```
Disabled:           0.5
Hover:              1.0
Active:             0.8
```

## Transition Properties

### Common Transitions
```
All:                all 0.3s ease
Colors:             color 0.3s ease
Transform:          transform 0.3s ease
Opacity:            opacity 0.3s ease
Shadow:             box-shadow 0.3s ease
```

## Form Styling

### Input Fields
```
Background:         rgba(255, 255, 255, 0.05)
Border:             1px solid rgba(255, 255, 255, 0.1)
Border Radius:      0.5rem (8px)
Padding:            px-4 py-3
Focus Border:       Primary color
Placeholder:        Gray 500
```

### Textarea
```
Same as inputs
Rows:               4
Resize:             none
```

## Gallery Lightbox

### Overlay
```
Background:         rgba(0, 0, 0, 0.9)
Backdrop Blur:      sm (4px)
```

### Navigation
```
Arrow Size:         4xl (36px)
Position:           Fixed, left/right 1rem
Close Button:       Top right, 3xl (30px)
```

### Image Container
```
Max Width:          5xl (64rem)
Border Radius:      xl (1.5rem)
Shadow:             2xl
```

## Map Styling

### Container
```
Height:             700px
Border Radius:      2xl (2rem)
Overflow:           hidden
```

### Marker
```
Default Leaflet marker
Custom popup with centered text
```

## Footer

### Layout
```
Padding:            py-16 (4rem)
Background:         darker/50 with backdrop blur
Border Top:         1px solid white/10
```

### Social Icons
```
Size:               xl (20px)
Container:          40x40px
Background:         white/10
Hover:              Brand colors, scale 1.2
```

## Scroll Indicator

### Style
```
Width:              24px
Height:             40px
Border:             2px solid white
Border Radius:      Full
Position:           Bottom center
```

### Animation
```
Y Movement:         0 → 10px → 0
Duration:           2s
Repeat:             Infinite
```

## Performance Considerations

### Image Optimization
```
Format:             WebP preferred
Max Width:          1920px
Quality:            80-85%
Lazy Loading:       Below fold
```

### Animation Performance
```
Use:                transform, opacity
Avoid:              width, height, top, left
GPU Acceleration:   transform: translateZ(0)
```

## Accessibility

### Color Contrast
```
Text on Dark:       White (#ffffff)
Text on Light:      Dark (#0f172a)
Minimum Ratio:      4.5:1 for normal text
                    3:1 for large text
```

### Interactive Elements
```
Minimum Size:       44x44px (touch targets)
Focus Outline:      Visible and clear
Keyboard Nav:       Full support
```

## Print Styles

### Considerations
```
Hide:               Navigation, background effects
Show:               Content sections
Colors:             Adjust for print
```

---

## Quick Reference Card

```
┌─────────────────────────────────────┐
│  QUICK DESIGN REFERENCE             │
├─────────────────────────────────────┤
│  Primary Color:    #6366f1          │
│  Secondary Color:  #8b5cf6          │
│  Background:       #020617          │
│                                     │
│  Section Padding:  py-20            │
│  Card Radius:      rounded-2xl      │
│  Button Radius:    rounded-full     │
│                                     │
│  Hover Scale:      1.05             │
│  Animation Time:   0.5s - 0.8s      │
│  Stagger Delay:    0.1s             │
│                                     │
│  Mobile:           < 768px          │
│  Tablet:           768px - 1024px   │
│  Desktop:          > 1024px         │
└─────────────────────────────────────┘
```

---

**Use this guide as a reference when customizing your portfolio!**
