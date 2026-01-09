/**
 * Header Component Module
 * Reusable header/navigation component
 */

export function createHeader() {
  return `
    <header class="header" role="banner">
      <nav class="nav-container container" role="navigation" aria-label="Main navigation">
        <a href="index.html" class="logo" aria-label="Get-Ryze.ai Home">
          <span class="logo-icon">R</span>
          <span>Get-Ryze.ai</span>
        </a>
        <button class="mobile-menu-toggle" aria-label="Toggle menu" aria-expanded="false" aria-controls="nav-menu">☰</button>
        <ul class="nav-menu" id="nav-menu" role="menubar">
          <li role="none"><a href="index.html" class="nav-link" role="menuitem">Home</a></li>
          <li role="none"><a href="features.html" class="nav-link" role="menuitem">Features</a></li>
          <li role="none"><a href="pricing.html" class="nav-link" role="menuitem">Pricing</a></li>
          <li role="none"><a href="#contact" class="nav-link" role="menuitem">Contact</a></li>
          <li role="none"><a href="#demo" class="btn btn-primary" role="menuitem">Book a Demo</a></li>
        </ul>
      </nav>
    </header>
  `;
}

