# Get-Ryze.ai Website Redesign

A modern, professional redesign of the Get-Ryze.ai website with improved visual appeal, user experience, and modular structure.

## Features

- **Modern Design**: Clean, professional aesthetic with improved typography and color scheme
- **Modular Structure**: Reusable components for easy updates
- **Responsive**: Mobile-friendly design that works on all devices
- **Accessible**: WCAG compliant with proper semantic HTML and ARIA labels
- **Smooth Navigation**: Clear CTAs and intuitive user flow

## Project Structure

```
/
├── index.html          # Homepage
├── features.html       # Features page
├── pricing.html        # Pricing page
├── components/         # Modular components
│   ├── header.js
│   ├── hero.js
│   ├── features.js
│   ├── testimonials.js
│   ├── pricing.js
│   └── footer.js
├── styles/
│   ├── main.css        # Main stylesheet
│   └── components.css  # Component-specific styles
├── scripts/
│   └── main.js         # Main JavaScript
└── assets/             # Images and other assets
```

## Getting Started

1. Open `index.html` in a web browser, or
2. Run a local server:
   ```bash
   npm start
   # or
   python3 -m http.server 8000
   ```
3. Navigate to `http://localhost:8000`

## Modular Components

Each section is designed as a reusable module:
- **Header/Navigation**: Consistent header across all pages
- **Hero Section**: Engaging hero with clear value proposition
- **Features**: Highlight key features and benefits
- **Testimonials**: Social proof and customer stories
- **Pricing**: Clear pricing information
- **Footer**: Essential links and contact information

## Design Principles

- **Clarity**: Clear communication of what Ryze does
- **Consistency**: Unified design language across all pages
- **Accessibility**: WCAG 2.1 AA compliance
- **Performance**: Optimized for fast loading
- **User Experience**: Intuitive navigation and clear CTAs

