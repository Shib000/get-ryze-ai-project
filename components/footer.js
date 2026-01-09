/**
 * Footer Component Module
 * Reusable footer component
 */

export function createFooter() {
  return `
    <footer class="footer" role="contentinfo">
      <div class="container">
        <div class="footer-content">
          <div class="footer-section">
            <h3>Get-Ryze.ai</h3>
            <p style="color: rgba(255, 255, 255, 0.7);">Transforming businesses with AI-powered solutions. Experience the future of intelligent automation.</p>
          </div>
          <div class="footer-section">
            <h3>Product</h3>
            <ul>
              <li><a href="features.html">Features</a></li>
              <li><a href="pricing.html">Pricing</a></li>
              <li><a href="#demo">Book a Demo</a></li>
              <li><a href="#integrations">Integrations</a></li>
            </ul>
          </div>
          <div class="footer-section">
            <h3>Company</h3>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div class="footer-section">
            <h3>Resources</h3>
            <ul>
              <li><a href="#docs">Documentation</a></li>
              <li><a href="#support">Support</a></li>
              <li><a href="#api">API Reference</a></li>
              <li><a href="#security">Security</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; ${new Date().getFullYear()} Get-Ryze.ai. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `;
}

