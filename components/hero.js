/**
 * Hero Section Component Module
 * Reusable hero section component
 */

export function createHero(title, subtitle, primaryCTA, secondaryCTA) {
  const defaultTitle = title || 'Transform Your Business with AI-Powered Solutions';
  const defaultSubtitle = subtitle || 'Ryze helps businesses leverage cutting-edge artificial intelligence to automate processes, gain insights, and accelerate growth. Experience the future of intelligent automation.';
  const defaultPrimary = primaryCTA || { text: 'Get Started', href: '#demo' };
  const defaultSecondary = secondaryCTA || { text: 'Learn More', href: '#features' };
  
  return `
    <section class="hero" role="banner">
      <div class="hero-content container">
        <h1>${defaultTitle}</h1>
        <p>${defaultSubtitle}</p>
        <div class="hero-cta">
          <a href="${defaultPrimary.href}" class="btn btn-primary btn-large">${defaultPrimary.text}</a>
          <a href="${defaultSecondary.href}" class="btn btn-secondary btn-large">${defaultSecondary.text}</a>
        </div>
      </div>
    </section>
  `;
}

