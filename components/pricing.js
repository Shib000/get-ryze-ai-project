/**
 * Pricing Component Module
 * Reusable pricing section component
 */

export function createPricing(pricingPlans) {
  const defaultPlans = pricingPlans || [
    {
      name: 'Starter',
      price: '$99',
      period: 'per month',
      features: [
        'Up to 10,000 operations/month',
        'Basic AI automation',
        'Email support',
        'Standard analytics',
        '5 team members'
      ],
      cta: 'Get Started',
      featured: false
    },
    {
      name: 'Professional',
      price: '$299',
      period: 'per month',
      features: [
        'Up to 100,000 operations/month',
        'Advanced AI automation',
        'Priority support',
        'Advanced analytics & insights',
        'Unlimited team members',
        'Custom integrations',
        'API access'
      ],
      cta: 'Get Started',
      featured: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'pricing',
      features: [
        'Unlimited operations',
        'Custom AI models',
        'Dedicated support',
        'Custom analytics',
        'Unlimited team members',
        'White-label options',
        'SLA guarantee',
        'On-premise deployment'
      ],
      cta: 'Contact Sales',
      featured: false
    }
  ];
  
  const plansHTML = defaultPlans.map(plan => `
    <div class="pricing-card ${plan.featured ? 'featured' : ''}">
      <div class="pricing-header">
        <h3 class="pricing-name">${plan.name}</h3>
        <div class="pricing-price">${plan.price}</div>
        <div class="pricing-period">${plan.period}</div>
      </div>
      <ul class="pricing-features">
        ${plan.features.map(feature => `<li>${feature}</li>`).join('')}
      </ul>
      <div class="pricing-cta">
        <a href="#demo" class="btn ${plan.featured ? 'btn-primary' : 'btn-secondary'}">${plan.cta}</a>
      </div>
    </div>
  `).join('');
  
  return `
    <section class="pricing" id="pricing" aria-labelledby="pricing-heading">
      <div class="container">
        <div class="section-header">
          <h2 id="pricing-heading">Simple, Transparent Pricing</h2>
          <p>Choose the plan that's right for your business</p>
        </div>
        <div class="pricing-grid">
          ${plansHTML}
        </div>
      </div>
    </section>
  `;
}

