/**
 * Testimonials Component Module
 * Reusable testimonials section component
 */

export function createTestimonials(testimonials) {
  const defaultTestimonials = testimonials || [
    {
      text: 'Ryze has completely transformed how we handle our operations. The AI automation has saved us countless hours and improved our accuracy significantly.',
      author: 'Sarah Johnson',
      role: 'CEO, TechCorp',
      avatar: 'SJ'
    },
    {
      text: 'The insights we get from Ryze are invaluable. It\'s like having a data scientist on our team 24/7. Our decision-making has never been better.',
      author: 'Michael Chen',
      role: 'CTO, InnovateLabs',
      avatar: 'MC'
    },
    {
      text: 'Implementation was seamless, and the results were immediate. Ryze has become an essential part of our business infrastructure.',
      author: 'Emily Rodriguez',
      role: 'Operations Director, GrowthCo',
      avatar: 'ER'
    }
  ];
  
  const testimonialsHTML = defaultTestimonials.map(testimonial => `
    <div class="testimonial-card">
      <p class="testimonial-text">"${testimonial.text}"</p>
      <div class="testimonial-author">
        <div class="author-avatar" aria-hidden="true">${testimonial.avatar}</div>
        <div class="author-info">
          <h4>${testimonial.author}</h4>
          <p>${testimonial.role}</p>
        </div>
      </div>
    </div>
  `).join('');
  
  return `
    <section class="testimonials" id="testimonials" aria-labelledby="testimonials-heading">
      <div class="container">
        <div class="section-header">
          <h2 id="testimonials-heading">Trusted by Industry Leaders</h2>
          <p>See what our customers are saying about Ryze</p>
        </div>
        <div class="testimonials-grid">
          ${testimonialsHTML}
        </div>
      </div>
    </section>
  `;
}

