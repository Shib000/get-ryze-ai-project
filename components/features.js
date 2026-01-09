/**
 * Features Component Module
 * Reusable features section component
 */

export function createFeatures(features) {
  const defaultFeatures = features || [
    {
      icon: '🤖',
      title: 'AI-Powered Automation',
      description: 'Streamline your workflows with intelligent automation that learns and adapts to your business needs.'
    },
    {
      icon: '📊',
      title: 'Advanced Analytics',
      description: 'Get deep insights into your data with powerful analytics and predictive modeling capabilities.'
    },
    {
      icon: '🔒',
      title: 'Enterprise Security',
      description: 'Bank-level security and compliance to keep your data safe and meet regulatory requirements.'
    },
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Experience blazing-fast performance with our optimized infrastructure and cutting-edge technology.'
    },
    {
      icon: '🌐',
      title: 'Scalable Solutions',
      description: 'Grow without limits. Our platform scales seamlessly from startup to enterprise level.'
    },
    {
      icon: '💡',
      title: 'Smart Insights',
      description: 'Make data-driven decisions with AI-generated insights and recommendations tailored to your business.'
    }
  ];
  
  const featuresHTML = defaultFeatures.map(feature => `
    <div class="feature-card">
      <div class="feature-icon" aria-hidden="true">${feature.icon}</div>
      <h3>${feature.title}</h3>
      <p>${feature.description}</p>
    </div>
  `).join('');
  
  return `
    <section class="features" id="features" aria-labelledby="features-heading">
      <div class="container">
        <div class="section-header">
          <h2 id="features-heading">Powerful Features for Modern Businesses</h2>
          <p>Discover how Ryze can transform your operations with cutting-edge AI technology</p>
        </div>
        <div class="features-grid">
          ${featuresHTML}
        </div>
      </div>
    </section>
  `;
}

