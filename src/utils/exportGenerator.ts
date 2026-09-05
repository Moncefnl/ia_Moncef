import JSZip from 'jszip';
import { CardBlock, SiteProject } from '../types';
import { getTheme } from '../data/themes';

/**
 * Escapes HTML entities to avoid XSS when rendering raw text
 */
function escapeHtml(str?: string): string {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Generates standalone CSS based on the project's selected theme
 */
export function generateCssSource(project: SiteProject): string {
  const theme = getTheme(project.themeId);
  const vars = theme.cssVariables;
  const isRtl = project.direction === 'rtl';

  return `/* ==========================================================
   Gamma AI Generated Website Stylesheet
   Project: ${escapeHtml(project.title)}
   Theme: ${theme.name}
   Generated: ${new Date().toISOString()}
   ========================================================== */

:root {
  --bg: ${vars.bg};
  --bg-subtle: ${vars.bgSubtle};
  --card-bg: ${vars.cardBg};
  --card-border: ${vars.cardBorder};
  --text-primary: ${vars.textPrimary};
  --text-secondary: ${vars.textSecondary};
  --text-muted: ${vars.textMuted};
  --accent: ${vars.accent};
  --accent-hover: ${vars.accentHover};
  --accent-light: ${vars.accentLight};
  --accent-gradient: ${vars.accentGradient};
  --font-body: 'Plus Jakarta Sans', 'Cairo', system-ui, -apple-system, sans-serif;
  --font-heading: 'Outfit', 'Cairo', system-ui, -apple-system, sans-serif;
}

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  font-family: var(--font-body);
  background-color: var(--bg);
  color: var(--text-primary);
  line-height: 1.6;
  direction: ${isRtl ? 'rtl' : 'ltr'};
}

body {
  min-height: 100vh;
  overflow-x: hidden;
  background: var(--bg);
  background-image: 
    radial-gradient(at 15% 15%, rgba(99, 102, 241, 0.08) 0px, transparent 50%),
    radial-gradient(at 85% 85%, rgba(168, 85, 247, 0.08) 0px, transparent 50%);
  background-attachment: fixed;
}

/* Typography */
h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading);
  font-weight: 700;
  line-height: 1.25;
  color: var(--text-primary);
}

a {
  color: var(--accent-light);
  text-decoration: none;
  transition: all 0.2s ease;
}

a:hover {
  color: var(--accent);
}

/* Container */
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

/* Header & Nav */
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(11, 13, 20, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--card-border);
  padding: 16px 0;
}

.nav-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.site-logo {
  font-size: 1.25rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text-primary);
}

.logo-badge {
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 24px;
  list-style: none;
}

.nav-links a {
  color: var(--text-secondary);
  font-weight: 500;
  font-size: 0.95rem;
}

.nav-links a:hover {
  color: var(--text-primary);
}

.mobile-menu-btn {
  display: none;
  background: none;
  border: 1px solid var(--card-border);
  color: var(--text-primary);
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
}

/* Cards & Sections */
.section-wrapper {
  padding: 80px 0;
  position: relative;
}

.card-block {
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 16px;
  padding: 40px;
  position: relative;
  box-shadow: 0 10px 30px -10px rgba(0,0,0,0.3);
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}

.card-block:hover {
  border-color: rgba(99, 102, 241, 0.4);
  box-shadow: 0 20px 40px -15px rgba(0,0,0,0.5);
}

/* Badge */
.section-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  font-size: 0.85rem;
  font-weight: 600;
  border-radius: 9999px;
  background: rgba(99, 102, 241, 0.15);
  border: 1px solid rgba(99, 102, 241, 0.3);
  color: var(--accent-light);
  margin-bottom: 16px;
}

.section-title {
  font-size: clamp(2rem, 4vw, 3rem);
  margin-bottom: 16px;
  letter-spacing: -0.02em;
}

.section-subtitle {
  font-size: 1.15rem;
  color: var(--text-secondary);
  max-width: 700px;
  margin-bottom: 32px;
}

/* Buttons */
.btn-group {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 24px;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 10px;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
}

.btn-primary {
  background: var(--accent-gradient);
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(99, 102, 241, 0.35);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(99, 102, 241, 0.5);
  color: #ffffff;
}

.btn-secondary {
  background: var(--bg-subtle);
  color: var(--text-primary);
  border: 1px solid var(--card-border);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
}

/* Hero Section */
.hero-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
}

.hero-image-wrapper {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--card-border);
  box-shadow: 0 20px 40px rgba(0,0,0,0.4);
}

.hero-image {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.hero-image-wrapper:hover .hero-image {
  transform: scale(1.03);
}

/* Features Grid */
.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  margin-top: 32px;
}

.feature-item {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--card-border);
  border-radius: 12px;
  padding: 24px;
  transition: all 0.2s ease;
}

.feature-item:hover {
  background: rgba(255, 255, 255, 0.05);
  border-color: var(--accent);
  transform: translateY(-3px);
}

.feature-icon-box {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  background: rgba(99, 102, 241, 0.15);
  color: var(--accent-light);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.35rem;
  margin-bottom: 16px;
}

/* Stats */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 24px;
  margin-top: 32px;
}

.stat-box {
  text-align: center;
  padding: 24px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--card-border);
}

.stat-value {
  font-size: clamp(2.2rem, 3.5vw, 3.2rem);
  font-weight: 800;
  font-family: var(--font-heading);
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  line-height: 1.1;
  margin-bottom: 8px;
}

.stat-label {
  font-weight: 600;
  color: var(--text-primary);
  font-size: 1.05rem;
}

.stat-desc {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-top: 4px;
}

/* Pricing */
.pricing-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  margin-top: 32px;
}

.pricing-card {
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 16px;
  padding: 32px;
  display: flex;
  flex-direction: column;
  position: relative;
  transition: all 0.3s ease;
}

.pricing-card.highlighted {
  border-color: var(--accent);
  box-shadow: 0 0 30px rgba(99, 102, 241, 0.25);
  transform: scale(1.02);
}

.pricing-badge {
  position: absolute;
  top: -12px;
  ${isRtl ? 'left: 24px;' : 'right: 24px;'}
  background: var(--accent-gradient);
  color: white;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 4px 12px;
  border-radius: 9999px;
  text-transform: uppercase;
}

.price-amount {
  font-size: 2.8rem;
  font-weight: 800;
  font-family: var(--font-heading);
  color: var(--text-primary);
  display: flex;
  align-items: baseline;
  gap: 4px;
  margin: 16px 0;
}

.price-period {
  font-size: 1rem;
  font-weight: normal;
  color: var(--text-muted);
}

.pricing-features {
  list-style: none;
  margin: 24px 0;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.pricing-features li {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--text-secondary);
}

/* Testimonials */
.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  margin-top: 32px;
}

.testimonial-card {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--card-border);
  border-radius: 14px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.testimonial-quote {
  font-size: 1.05rem;
  color: var(--text-secondary);
  font-style: italic;
  margin-bottom: 20px;
  line-height: 1.6;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 12px;
}

.author-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--accent);
}

.author-name {
  font-weight: 700;
  color: var(--text-primary);
}

.author-role {
  font-size: 0.85rem;
  color: var(--text-muted);
}

/* FAQ Accordion */
.faq-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 32px;
}

.faq-item {
  border: 1px solid var(--card-border);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.02);
  overflow: hidden;
  transition: border-color 0.2s ease;
}

.faq-question {
  width: 100%;
  text-align: ${isRtl ? 'right' : 'left'};
  padding: 20px;
  background: none;
  border: none;
  color: var(--text-primary);
  font-size: 1.1rem;
  font-weight: 600;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
}

.faq-icon {
  transition: transform 0.3s ease;
}

.faq-item.active .faq-icon {
  transform: rotate(180deg);
}

.faq-answer {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease, padding 0.3s ease;
  padding: 0 20px;
  color: var(--text-secondary);
}

.faq-item.active .faq-answer {
  max-height: 300px;
  padding: 0 20px 20px 20px;
}

/* Contact Form */
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 36px;
  margin-top: 32px;
}

.form-group {
  margin-bottom: 20px;
}

.form-label {
  display: block;
  font-weight: 600;
  margin-bottom: 8px;
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.form-input, .form-textarea {
  width: 100%;
  padding: 12px 16px;
  background: var(--bg-subtle);
  border: 1px solid var(--card-border);
  border-radius: 8px;
  color: var(--text-primary);
  font-family: inherit;
  font-size: 1rem;
  transition: border-color 0.2s ease;
}

.form-input:focus, .form-textarea:focus {
  outline: none;
  border-color: var(--accent);
}

/* Footer */
.site-footer {
  border-top: 1px solid var(--card-border);
  padding: 48px 0;
  margin-top: 80px;
  background: rgba(11, 13, 20, 0.95);
  text-align: center;
  color: var(--text-muted);
}

/* Responsive */
@media (max-width: 900px) {
  .hero-grid, .contact-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  .section-wrapper {
    padding: 50px 0;
  }
  .card-block {
    padding: 24px;
  }
  .nav-links {
    display: none;
  }
  .mobile-menu-btn {
    display: block;
  }
}
`;
}

/**
 * Generates JavaScript source for client-side interactions
 */
export function generateJsSource(project: SiteProject): string {
  return `/**
 * Gamma AI Website Interactive Scripts
 * Project: ${escapeHtml(project.title)}
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. FAQ Accordion Toggle
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        // Close all
        faqItems.forEach((f) => f.classList.remove('active'));
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });

  // 2. Smooth Scrolling for Navigation Links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }
      }
    });
  });

  // 3. Contact Form Submission Handler
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerText : 'Submit';
      if (submitBtn) {
        submitBtn.innerText = '✓ Sent Successfully!';
        submitBtn.style.backgroundColor = '#10b981';
      }
      setTimeout(() => {
        contactForm.reset();
        if (submitBtn) {
          submitBtn.innerText = originalText;
          submitBtn.style.backgroundColor = '';
        }
      }, 3000);
    });
  }

  // 4. Mobile Menu Toggle
  const mobileBtn = document.getElementById('mobile-toggle-btn');
  const navLinks = document.getElementById('site-nav-links');
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      const isVisible = navLinks.style.display === 'flex';
      navLinks.style.display = isVisible ? 'none' : 'flex';
      if (!isVisible) {
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.right = '0';
        navLinks.style.background = 'var(--bg-subtle)';
        navLinks.style.padding = '20px';
        navLinks.style.borderBottom = '1px solid var(--card-border)';
      }
    });
  }
});
`;
}

/**
 * Generates card HTML snippet for each card block
 */
function renderCardToHtml(card: CardBlock, index: number, isRtl: boolean): string {
  const cardId = card.id || `card-${index + 1}`;
  const badgeHtml = card.badge
    ? `<div class="section-badge"><span class="badge-icon">✦</span> ${escapeHtml(card.badge)}</div>`
    : '';

  switch (card.type) {
    case 'hero':
      return `
    <section id="${cardId}" class="section-wrapper">
      <div class="container">
        <div class="card-block">
          <div class="hero-grid">
            <div class="hero-content">
              ${badgeHtml}
              <h1 class="section-title">${escapeHtml(card.title)}</h1>
              ${card.subtitle ? `<p class="section-subtitle">${escapeHtml(card.subtitle)}</p>` : ''}
              <div class="btn-group">
                ${card.ctaText ? `<a href="${card.ctaLink || '#contact'}" class="btn btn-primary">${escapeHtml(card.ctaText)} →</a>` : ''}
                ${card.secondaryCtaText ? `<a href="${card.secondaryCtaLink || '#features'}" class="btn btn-secondary">${escapeHtml(card.secondaryCtaText)}</a>` : ''}
              </div>
            </div>
            ${
              card.imageUrl
                ? `
            <div class="hero-image-wrapper">
              <img src="${card.imageUrl}" alt="${escapeHtml(card.imageAlt || card.title)}" class="hero-image" loading="lazy" />
            </div>`
                : ''
            }
          </div>
        </div>
      </div>
    </section>`;

    case 'features':
      return `
    <section id="${cardId}" class="section-wrapper">
      <div class="container">
        <div class="card-block">
          <div class="text-center" style="text-align: center; max-width: 800px; margin: 0 auto;">
            ${badgeHtml}
            <h2 class="section-title">${escapeHtml(card.title)}</h2>
            ${card.subtitle ? `<p class="section-subtitle" style="margin: 0 auto 32px auto;">${escapeHtml(card.subtitle)}</p>` : ''}
          </div>
          <div class="features-grid">
            ${(card.items || [
              { icon: '⚡', title: 'High Performance', description: 'Engineered for instant speed and peak responsiveness.' },
              { icon: '🛡️', title: 'Reliable Security', description: 'Enterprise-grade protection and data isolation by design.' },
              { icon: '✨', title: 'Modern Aesthetics', description: 'Crafted with premium typography, fluid animations, and harmony.' },
            ])
              .map(
                (item) => `
              <div class="feature-item">
                <div class="feature-icon-box">${item.icon || '✦'}</div>
                <h3 style="font-size: 1.2rem; margin-bottom: 8px;">${escapeHtml(item.title)}</h3>
                <p style="color: var(--text-secondary); font-size: 0.95rem;">${escapeHtml(item.description)}</p>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>`;

    case 'stats':
      return `
    <section id="${cardId}" class="section-wrapper">
      <div class="container">
        <div class="card-block">
          <div class="text-center" style="text-align: center; max-width: 700px; margin: 0 auto;">
            ${badgeHtml}
            <h2 class="section-title">${escapeHtml(card.title)}</h2>
            ${card.subtitle ? `<p class="section-subtitle" style="margin: 0 auto 32px auto;">${escapeHtml(card.subtitle)}</p>` : ''}
          </div>
          <div class="stats-grid">
            ${(card.stats || [
              { value: '99.9%', label: 'Uptime', description: 'Uninterrupted reliability' },
              { value: '10x', label: 'Faster', description: 'Accelerated execution' },
              { value: '50K+', label: 'Happy Users', description: 'Worldwide adoption' },
            ])
              .map(
                (stat) => `
              <div class="stat-box">
                <div class="stat-value">${escapeHtml(stat.value)}</div>
                <div class="stat-label">${escapeHtml(stat.label)}</div>
                ${stat.description ? `<div class="stat-desc">${escapeHtml(stat.description)}</div>` : ''}
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>`;

    case 'pricing':
      return `
    <section id="${cardId}" class="section-wrapper">
      <div class="container">
        <div class="card-block">
          <div class="text-center" style="text-align: center; max-width: 700px; margin: 0 auto;">
            ${badgeHtml}
            <h2 class="section-title">${escapeHtml(card.title)}</h2>
            ${card.subtitle ? `<p class="section-subtitle" style="margin: 0 auto 32px auto;">${escapeHtml(card.subtitle)}</p>` : ''}
          </div>
          <div class="pricing-grid">
            ${(card.plans || [
              { name: 'Starter', price: '$19', period: '/mo', description: 'Essential tools for launching', features: ['Core features', 'Standard export', 'Email support'], highlighted: false, buttonText: 'Get Started' },
              { name: 'Pro Plan', price: '$49', period: '/mo', description: 'Advanced power for professionals', features: ['Unlimited exports', 'Custom domain', 'Priority AI generation', 'Source code access'], highlighted: true, buttonText: 'Upgrade to Pro' },
            ])
              .map(
                (plan) => `
              <div class="pricing-card ${plan.highlighted ? 'highlighted' : ''}">
                ${plan.highlighted ? `<span class="pricing-badge">Most Popular</span>` : ''}
                <h3 style="font-size: 1.3rem;">${escapeHtml(plan.name)}</h3>
                <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 4px;">${escapeHtml(plan.description)}</p>
                <div class="price-amount">
                  ${escapeHtml(plan.price)}
                  <span class="price-period">${escapeHtml(plan.period || '/mo')}</span>
                </div>
                <ul class="pricing-features">
                  ${plan.features.map((f) => `<li><span style="color: var(--accent);">✓</span> ${escapeHtml(f)}</li>`).join('')}
                </ul>
                <a href="#contact" class="btn ${plan.highlighted ? 'btn-primary' : 'btn-secondary'}" style="width: 100%;">
                  ${escapeHtml(plan.buttonText || 'Choose Plan')}
                </a>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>`;

    case 'testimonials':
      return `
    <section id="${cardId}" class="section-wrapper">
      <div class="container">
        <div class="card-block">
          <div class="text-center" style="text-align: center; max-width: 700px; margin: 0 auto;">
            ${badgeHtml}
            <h2 class="section-title">${escapeHtml(card.title)}</h2>
            ${card.subtitle ? `<p class="section-subtitle" style="margin: 0 auto 32px auto;">${escapeHtml(card.subtitle)}</p>` : ''}
          </div>
          <div class="testimonials-grid">
            ${(card.testimonials || [
              { quote: 'Working with this product revolutionized our workflow in minutes.', author: 'Alex Rivera', role: 'CTO, NextGen', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80' },
              { quote: 'The instant export and beautiful visual structure are unmatched.', author: 'Fatima Zahra', role: 'Digital Strategist', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80' },
            ])
              .map(
                (t) => `
              <div class="testimonial-card">
                <p class="testimonial-quote">"${escapeHtml(t.quote)}"</p>
                <div class="testimonial-author">
                  ${t.avatar ? `<img src="${t.avatar}" alt="${escapeHtml(t.author)}" class="author-avatar" loading="lazy" />` : ''}
                  <div>
                    <div class="author-name">${escapeHtml(t.author)}</div>
                    ${t.role ? `<div class="author-role">${escapeHtml(t.role)}</div>` : ''}
                  </div>
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>`;

    case 'faq':
      return `
    <section id="${cardId}" class="section-wrapper">
      <div class="container">
        <div class="card-block">
          <div class="text-center" style="text-align: center; max-width: 700px; margin: 0 auto;">
            ${badgeHtml}
            <h2 class="section-title">${escapeHtml(card.title)}</h2>
            ${card.subtitle ? `<p class="section-subtitle" style="margin: 0 auto 32px auto;">${escapeHtml(card.subtitle)}</p>` : ''}
          </div>
          <div class="faq-list">
            ${(card.faqs || [
              { question: 'How can I download the website files?', answer: 'You can download the full standalone ZIP archive containing HTML, CSS, JS, and documentation with a single click.' },
              { question: 'Is the exported code easy to customize?', answer: 'Yes! The code is clean, semantic, commented, and uses standard web technologies.' },
            ])
              .map(
                (faq) => `
              <div class="faq-item">
                <button class="faq-question">
                  <span>${escapeHtml(faq.question)}</span>
                  <span class="faq-icon">▼</span>
                </button>
                <div class="faq-answer">
                  <p>${escapeHtml(faq.answer)}</p>
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>`;

    case 'contact':
      return `
    <section id="${cardId}" class="section-wrapper">
      <div class="container">
        <div class="card-block">
          <div class="contact-grid">
            <div>
              ${badgeHtml}
              <h2 class="section-title">${escapeHtml(card.title)}</h2>
              ${card.subtitle ? `<p class="section-subtitle">${escapeHtml(card.subtitle)}</p>` : ''}
              <div style="margin-top: 24px; display: flex; flex-direction: column; gap: 12px; color: var(--text-secondary);">
                ${card.contactEmail ? `<div>✉️ <strong>Email:</strong> ${escapeHtml(card.contactEmail)}</div>` : ''}
                ${card.contactPhone ? `<div>📞 <strong>Phone:</strong> ${escapeHtml(card.contactPhone)}</div>` : ''}
                ${card.contactAddress ? `<div>📍 <strong>Location:</strong> ${escapeHtml(card.contactAddress)}</div>` : ''}
              </div>
            </div>
            <div>
              <form id="contact-form">
                <div class="form-group">
                  <label class="form-label">${isRtl ? 'الاسم الكامل' : 'Full Name'}</label>
                  <input type="text" class="form-input" required placeholder="${isRtl ? 'أدخل اسمك...' : 'Your Name...'}" />
                </div>
                <div class="form-group">
                  <label class="form-label">${isRtl ? 'البريد الإلكتروني' : 'Email Address'}</label>
                  <input type="email" class="form-input" required placeholder="you@example.com" />
                </div>
                <div class="form-group">
                  <label class="form-label">${isRtl ? 'الرسالة' : 'Message'}</label>
                  <textarea class="form-textarea" rows="4" required placeholder="${isRtl ? 'اكتب رسالتك هنا...' : 'How can we help you?...'}"></textarea>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%;">
                  ${isRtl ? 'إرسال الرسالة' : 'Send Message'} →
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>`;

    case 'cta':
    default:
      return `
    <section id="${cardId}" class="section-wrapper">
      <div class="container">
        <div class="card-block" style="text-align: center; background: radial-gradient(circle at 50% 50%, var(--bg-subtle) 0%, var(--card-bg) 100%);">
          ${badgeHtml}
          <h2 class="section-title" style="font-size: clamp(2rem, 4vw, 3.2rem);">${escapeHtml(card.title)}</h2>
          ${card.subtitle ? `<p class="section-subtitle" style="margin: 0 auto 32px auto;">${escapeHtml(card.subtitle)}</p>` : ''}
          <div class="btn-group" style="justify-content: center;">
            ${card.ctaText ? `<a href="${card.ctaLink || '#contact'}" class="btn btn-primary">${escapeHtml(card.ctaText)} →</a>` : ''}
            ${card.secondaryCtaText ? `<a href="${card.secondaryCtaLink || '#features'}" class="btn btn-secondary">${escapeHtml(card.secondaryCtaText)}</a>` : ''}
          </div>
        </div>
      </div>
    </section>`;
  }
}

/**
 * Generates HTML source for index.html
 */
export function generateHtmlSource(project: SiteProject): string {
  const isRtl = project.direction === 'rtl';
  const lang = isRtl ? 'ar' : 'en';

  const cardsHtml = project.cards
    .map((card, idx) => renderCardToHtml(card, idx, isRtl))
    .join('\n');

  const navLinksHtml = project.cards
    .filter((c) => c.title && c.type !== 'cta')
    .slice(0, 5)
    .map(
      (c, idx) =>
        `<li><a href="#${c.id || `card-${idx + 1}`}">${escapeHtml(c.badge || c.title.slice(0, 20))}</a></li>`
    )
    .join('\n            ');

  return `<!DOCTYPE html>
<html lang="${lang}" dir="${isRtl ? 'rtl' : 'ltr'}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(project.title)}</title>
  <meta name="description" content="${escapeHtml(project.tagline || project.title)}">
  <meta property="og:title" content="${escapeHtml(project.title)}">
  <meta property="og:description" content="${escapeHtml(project.tagline || project.title)}">
  <meta property="og:type" content="website">

  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=Outfit:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="styles.css">
</head>
<body>

  <!-- Site Header / Navigation -->
  <header class="site-header">
    <div class="container nav-container">
      <a href="#" class="site-logo">
        <span class="logo-badge">✦</span>
        <span>${escapeHtml(project.title)}</span>
      </a>

      <nav>
        <ul class="nav-links" id="site-nav-links">
          ${navLinksHtml}
          <li><a href="#contact" class="btn btn-primary" style="padding: 8px 16px; font-size: 0.85rem;">${isRtl ? 'تواصل معنا' : 'Get Started'}</a></li>
        </ul>
      </nav>

      <button class="mobile-menu-btn" id="mobile-toggle-btn" aria-label="Toggle Menu">
        ☰
      </button>
    </div>
  </header>

  <!-- Main Website Content -->
  <main>
${cardsHtml}
  </main>

  <!-- Site Footer -->
  <footer class="site-footer">
    <div class="container">
      <p>© ${new Date().getFullYear()} ${escapeHtml(project.title)}. ${isRtl ? 'جميع الحقوق محفوظة' : 'All rights reserved'}.</p>
      <p style="font-size: 0.85rem; margin-top: 8px; opacity: 0.7;">${isRtl ? 'تم الإنشاء وتصدير الملفات بواسطة Gamma AI' : 'Generated & exported with Gamma AI Web Builder'}</p>
    </div>
  </footer>

  <script src="script.js"></script>
</body>
</html>`;
}

/**
 * Generates a standalone, single self-contained HTML file with embedded CSS and JS
 */
export function generateStandaloneHtml(project: SiteProject): string {
  const css = generateCssSource(project);
  const js = generateJsSource(project);
  const isRtl = project.direction === 'rtl';
  const lang = isRtl ? 'ar' : 'en';

  const cardsHtml = project.cards
    .map((card, idx) => renderCardToHtml(card, idx, isRtl))
    .join('\n');

  const navLinksHtml = project.cards
    .filter((c) => c.title && c.type !== 'cta')
    .slice(0, 5)
    .map(
      (c, idx) =>
        `<li><a href="#${c.id || `card-${idx + 1}`}">${escapeHtml(c.badge || c.title.slice(0, 20))}</a></li>`
    )
    .join('\n            ');

  return `<!DOCTYPE html>
<html lang="${lang}" dir="${isRtl ? 'rtl' : 'ltr'}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(project.title)}</title>
  <meta name="description" content="${escapeHtml(project.tagline || project.title)}">

  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=Outfit:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">

  <style>
${css}
  </style>
</head>
<body>

  <!-- Site Header -->
  <header class="site-header">
    <div class="container nav-container">
      <a href="#" class="site-logo">
        <span class="logo-badge">✦</span>
        <span>${escapeHtml(project.title)}</span>
      </a>

      <nav>
        <ul class="nav-links" id="site-nav-links">
          ${navLinksHtml}
          <li><a href="#contact" class="btn btn-primary" style="padding: 8px 16px; font-size: 0.85rem;">${isRtl ? 'تواصل معنا' : 'Get Started'}</a></li>
        </ul>
      </nav>

      <button class="mobile-menu-btn" id="mobile-toggle-btn" aria-label="Toggle Menu">
        ☰
      </button>
    </div>
  </header>

  <!-- Main Website Content -->
  <main>
${cardsHtml}
  </main>

  <!-- Site Footer -->
  <footer class="site-footer">
    <div class="container">
      <p>© ${new Date().getFullYear()} ${escapeHtml(project.title)}. ${isRtl ? 'جميع الحقوق محفوظة' : 'All rights reserved'}.</p>
    </div>
  </footer>

  <script>
${js}
  </script>
</body>
</html>`;
}

/**
 * Generates README.md deployment instructions
 */
export function generateReadmeSource(project: SiteProject): string {
  return `# ${project.title}

> ${project.tagline || 'AI Generated Website - Ready for Production Deployment'}

This package contains the complete production-ready source code for your website created with **Gamma AI**.

---

## 📁 Package Contents

- **\`index.html\`**: The main semantic HTML structure with responsive sections, metadata, and accessibility tags.
- **\`styles.css\`**: Modern CSS stylesheet with CSS variables, responsive grids, and theme styling.
- **\`script.js\`**: Interactive client scripts for navigation, accordion FAQs, and contact forms.
- **\`project-data.json\`**: Full JSON structure of cards and settings for backup or re-importing.

---

## 🚀 How to Deploy in 1 Minute

### Option 1: Netlify (Drag & Drop - 30 seconds)
1. Go to [Netlify Drop](https://app.netlify.com/drop).
2. Drag and drop this extracted folder.
3. Your site is instantly live with a free SSL certificate!

### Option 2: Vercel
1. Install Vercel CLI: \`npm i -g vercel\`
2. In this directory, run: \`vercel\`
3. Follow the quick prompts to publish immediately.

### Option 3: GitHub Pages
1. Push these files to a new GitHub repository.
2. Go to **Settings > Pages**.
3. Set the source branch to **main / root** and click **Save**.

### Option 4: Standard Web Hosting (cPanel, Apache, Nginx)
Upload \`index.html\`, \`styles.css\`, and \`script.js\` directly into your \`public_html\` or root web directory.

---

## 🇸🇦 باللغة العربية: كيفية رفع وتشغيل الموقع

1. **طريقة السحب والإفلات المجانية (Netlify)**:
   - افتح موقع [Netlify Drop](https://app.netlify.com/drop).
   - اسحب المجلد المفكوك وضعه في الصفحة.
   - سيتم نشر موقعك فوراً مع رابط مجاني وشهادة أمان SSL.

2. **الاستضافة التقليدية**:
   - ارفع الملفات (\`index.html\`, \`styles.css\`, \`script.js\`) مباشرة إلى مجلد \`public_html\` في استضافتك.

---

Generated with ❤️ by Gamma AI Web Builder.
`;
}

/**
 * Creates and downloads a complete ZIP bundle of the project
 */
export async function downloadProjectZip(project: SiteProject): Promise<void> {
  const zip = new JSZip();

  const html = generateHtmlSource(project);
  const css = generateCssSource(project);
  const js = generateJsSource(project);
  const readme = generateReadmeSource(project);
  const standaloneHtml = generateStandaloneHtml(project);
  const jsonData = JSON.stringify(project, null, 2);

  zip.file('index.html', html);
  zip.file('styles.css', css);
  zip.file('script.js', js);
  zip.file('README.md', readme);
  zip.file('standalone-single-file.html', standaloneHtml);
  zip.file('project-data.json', jsonData);

  const content = await zip.generateAsync({ type: 'blob' });
  const sanitizedTitle = (project.title || 'gamma-site')
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06FF]+/g, '-')
    .replace(/(^-|-$)/g, '');

  triggerDownload(content, `${sanitizedTitle}-website-bundle.zip`);
}

/**
 * Downloads a single standalone HTML file
 */
export function downloadStandaloneHtmlFile(project: SiteProject): void {
  const standaloneHtml = generateStandaloneHtml(project);
  const blob = new Blob([standaloneHtml], { type: 'text/html;charset=utf-8' });
  const sanitizedTitle = (project.title || 'gamma-site')
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06FF]+/g, '-')
    .replace(/(^-|-$)/g, '');

  triggerDownload(blob, `${sanitizedTitle}-standalone.html`);
}

/**
 * Downloads raw JSON data for backup
 */
export function downloadJsonFile(project: SiteProject): void {
  const jsonData = JSON.stringify(project, null, 2);
  const blob = new Blob([jsonData], { type: 'application/json;charset=utf-8' });
  const sanitizedTitle = (project.title || 'gamma-site')
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06FF]+/g, '-')
    .replace(/(^-|-$)/g, '');

  triggerDownload(blob, `${sanitizedTitle}-data.json`);
}

/**
 * Utility to trigger browser file download
 */
export function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 100);
}
