import './style.css'

// ===== Application State =====
const state = {
  currentPage: 'landing',
  user: null,
  mobileMenuOpen: false,
  sidebarOpen: false,
  activeFaq: null,
  forms: {},
  results: {}
}

// ===== Sample Data =====
const services = [
  {
    id: 'career',
    title: 'Career',
    description: 'Get personalized career recommendations based on your education, skills, and preferences.',
    icon: '💼',
    color: 'career'
  },
  {
    id: 'travel',
    title: 'Travel Planner',
    description: 'Plan your perfect trip with AI-powered recommendations for destinations, hotels, and transportation.',
    icon: '✈️',
    color: 'travel'
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    description: 'Find the right healthcare specialists and nearby hospitals based on your symptoms.',
    icon: '🏥',
    color: 'health'
  },
  {
    id: 'agriculture',
    title: 'Agriculture',
    description: 'Get crop recommendations based on your soil type, season, and land size.',
    icon: '🌾',
    color: 'agriculture'
  },
  {
    id: 'budget',
    title: 'Budget Planner',
    description: 'Plan your finances smartly with AI-driven budget analysis and savings recommendations.',
    icon: '💰',
    color: 'budget'
  },
  {
    id: 'assistant',
    title: 'AI Assistant',
    description: 'Get instant answers to your everyday questions with our intelligent AI assistant.',
    icon: '🤖',
    color: 'assistant'
  }
]

const stats = [
  { label: 'Active Users', value: '50,000+', icon: '👥', color: 'users' },
  { label: 'Recommendations', value: '1M+', icon: '✨', color: 'recommendations' },
  { label: 'Satisfaction Rate', value: '98%', icon: '⭐', color: 'satisfaction' },
  { label: 'Districts Covered', value: '64', icon: '📍', color: 'districts' }
]

const testimonials = [
  {
    name: 'Rahim Ahmed',
    role: 'Software Engineer, Dhaka',
    avatar: 'RA',
    rating: 5,
    text: 'Active Life Assistant helped me find the perfect career path. The AI recommendations were spot-on and helped me land my dream job!'
  },
  {
    name: 'Fatima Begum',
    role: 'Farmer, Bogra',
    avatar: 'FB',
    rating: 5,
    text: 'The agriculture recommendations helped me choose the right crops for my soil. My yield has increased by 40% this season!'
  },
  {
    name: 'Karim Khan',
    role: 'Business Owner, Chittagong',
    avatar: 'KK',
    rating: 5,
    text: 'The budget planner helped me save over 20% of my income. The financial tips are incredibly practical!'
  }
]

const faqs = [
  {
    question: 'How does Proactive Life Management make recommendations?',
    answer: 'Our AI analyzes your inputs including location, preferences, budget, and goals to provide personalized recommendations. We use advanced machine learning models trained on Bangladesh-specific data.'
  },
  {
    question: 'Is my personal data secure?',
    answer: 'Yes, we take data privacy very seriously. All your information is encrypted and never shared with third parties. You have full control over your data and can delete it anytime.'
  },
  {
    question: 'Is the service free to use?',
    answer: 'Basic features are completely free. Premium features like detailed reports and unlimited recommendations require a subscription.'
  },
  {
    question: 'Which districts in Bangladesh are covered?',
    answer: 'We cover all 64 districts of Bangladesh. Our database includes local services, prices, and recommendations specific to each region.'
  },
  {
    question: 'How accurate are the recommendations?',
    answer: 'Our recommendations have a 98% satisfaction rate. We continuously update our models with real-world feedback to improve accuracy.'
  }
]

// ===== Utility Functions =====
const $ = (selector) => document.querySelector(selector)
const $$ = (selector) => document.querySelectorAll(selector)

function createElement(tag, className = '', content = '') {
  const el = document.createElement(tag)
  if (className) el.className = className
  if (content) el.innerHTML = content
  return el
}

function formatCurrency(amount) {
  return `৳${amount.toLocaleString('en-BD')}`
}

// ===== Navigation =====
function navigate(page) {
  state.currentPage = page
  state.mobileMenuOpen = false
  state.sidebarOpen = false
  render()
}

function toggleMobileMenu() {
  state.mobileMenuOpen = !state.mobileMenuOpen
  render()
}

function toggleSidebar() {
  state.sidebarOpen = !state.sidebarOpen
  render()
}

function toggleFaq(index) {
  state.activeFaq = state.activeFaq === index ? null : index
  render()
}

// ===== Header Component =====
function renderHeader() {
  const isLoggedIn = state.currentPage !== 'landing'

  return `
    <header class="header">
      <div class="header-inner">
        <a href="#" class="logo" onclick="event.preventDefault(); navigate('landing')">
          <div class="logo-icon">S</div>
          <span>Proactive Life</span>
        </a>

        <nav class="header-nav nav">
          <a href="#" class="nav-link ${state.currentPage === 'landing' ? 'active' : ''}" onclick="event.preventDefault(); navigate('landing')">Home</a>
          <a href="#services" class="nav-link">Services</a>
          <a href="#about" class="nav-link">About</a>
          <a href="#contact" class="nav-link">Contact</a>
        </nav>

        <div class="header-actions">
          ${isLoggedIn ? `
            <button class="btn btn-ghost btn-sm" onclick="navigate('dashboard')">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="7" height="7"></rect>
                <rect x="14" y="3" width="7" height="7"></rect>
                <rect x="14" y="14" width="7" height="7"></rect>
                <rect x="3" y="14" width="7" height="7"></rect>
              </svg>
              Dashboard
            </button>
          ` : `
            <button class="btn btn-ghost btn-sm" onclick="navigate('landing')">Login</button>
            <button class="btn btn-primary btn-sm" onclick="navigate('dashboard')">Sign Up</button>
          `}
          <button class="mobile-menu-btn" onclick="toggleMobileMenu()">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              ${state.mobileMenuOpen ? '<path d="M18 6L6 18M6 6l12 12"></path>' : '<path d="M3 12h18M3 6h18M3 18h18"></path>'}
            </svg>
          </button>
        </div>
      </div>

      <div class="mobile-menu ${state.mobileMenuOpen ? 'open' : ''}">
        <a href="#" class="nav-link" onclick="event.preventDefault(); navigate('landing')">Home</a>
        <a href="#services" class="nav-link" onclick="state.mobileMenuOpen = false; render()">Services</a>
        <a href="#about" class="nav-link">About</a>
        <a href="#contact" class="nav-link">Contact</a>
        <hr style="border: none; border-top: 1px solid var(--border-light); margin: var(--space-4) 0;" />
        <button class="btn btn-ghost" style="justify-content: flex-start;" onclick="navigate('landing')">Login</button>
        <button class="btn btn-primary" style="justify-content: flex-start;" onclick="navigate('dashboard')">Sign Up</button>
      </div>
    </header>
  `
}

// ===== Landing Page Components =====
function renderHero() {
  return `
    <section class="hero">
      <div class="hero-bg">
        <div class="hero-bg-pattern"></div>
        <div class="hero-bg-gradient"></div>
        <div class="hero-bg-blob hero-bg-blob-1"></div>
        <div class="hero-bg-blob hero-bg-blob-2"></div>
        <div class="hero-bg-blob hero-bg-blob-3"></div>
      </div>

      <div class="hero-content">
        <div class="hero-text animate-fade-in-up">
          <div class="hero-badge">
          </div>
          <h1 class="hero-title">Your Budget. Your Skills. Our Smart Logic.</h1>
          <p class="hero-subtitle">Get personalized recommendations for career, travel, healthcare, agriculture, and budget planning.</p>
          <div class="hero-actions">
            <button class="btn btn-primary btn-lg" onclick="navigate('dashboard')">
              Get Started
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"></path>
              </svg>
            </button>
            <button class="btn btn-secondary btn-lg" onclick="document.querySelector('#services').scrollIntoView({ behavior: 'smooth' })">
              Explore Services
            </button>
          </div>
          <div class="hero-stats">
            <div class="hero-stat">
              <div class="hero-stat-value">50K+</div>
              <div class="hero-stat-label">Active Users</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-value">1M+</div>
              <div class="hero-stat-label">Recommendations</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-value">64</div>
              <div class="hero-stat-label">Districts</div>
            </div>
          </div>
        </div>

        <div class="hero-visual">
          <div class="hero-illustration">
            <div class="hero-illustration-bg"></div>
            <div class="hero-illustration-content">
              <div class="hero-card hero-card-main">
                <div class="hero-card-icon">🤖</div>
                <h3 style="font-size: 1.25rem; margin-bottom: 0.5rem;">AI-Powered Analysis</h3>
                <p style="color: var(--text-secondary); font-size: 0.875rem;">Our AI analyzes your unique situation to provide personalized recommendations.</p>
              </div>
              <div class="hero-cards-float hero-cards-float-left">
                <div class="hero-card hero-card-small animate-float">
                  <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">💼</div>
                  <div style="font-size: 0.75rem; font-weight: 600;">Career Match</div>
                </div>
              </div>
              <div class="hero-cards-float hero-cards-float-right">
                <div class="hero-card hero-card-small animate-float" style="animation-delay: 1s;">
                  <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">🌱</div>
                  <div style="font-size: 0.75rem; font-weight: 600;">Crop Advisor</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
}

function renderServices() {
  return `
    <section id="services" class="section">
      <div class="container">
        <div class="section-header">
          <div class="section-badge">Services</div>
          <h2 class="section-title">One platform, six intelligent consultants</h2>
          <p class="section-subtitle">Each service is purpose-built for the realities of life in Bangladesh — from job markets in Dhaka to soil types in Bogura.</p>
        </div>

        <div class="services-grid">
          ${services.map(service => `
            <div class="service-card" onclick="navigate('${service.id}')">
              <div class="service-icon service-icon-${service.color}">
                ${service.icon}
              </div>
              <h3 class="service-title">${service.title}</h3>
              <p class="service-description">${service.description}</p>
              <span class="service-link">
                Get Started
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M5 12h14M12 5l7 7-7 7"></path>
                </svg>
              </span>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `
}

function renderQuickStart() {
  return `
    <section class="section" style="padding-top: 0;">
      <div class="container container-sm">
        <div class="quick-start">
          <div class="quick-start-content">
            <h3 class="quick-start-title">Start Your AI Journey Today</h3>
            <p class="quick-start-text">Choose a service and let our AI find the best recommendations for you.</p>
            <div class="quick-start-form">
              <select class="quick-start-select" id="quick-service">
                <option value="">Select a Service...</option>
                ${services.map(s => `<option value="${s.id}">${s.icon} ${s.title}</option>`).join('')}
              </select>
              <button class="btn btn-lg" style="background: white; color: var(--primary);" onclick="const service = document.getElementById('quick-service').value; if(service) navigate(service);">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
}

function renderHowItWorks() {
  return `
    <section class="section how-it-works">
      <div class="container">
        <div class="section-header">
          <div class="section-badge">How It Works</div>
          <h2 class="section-title">Three Simple Steps</h2>
          <p class="section-subtitle">Get personalized recommendations in minutes.</p>
        </div>

        <div class="steps-grid">
          <div class="step-card">
            <div class="step-number">1</div>
            <div class="step-icon">📝</div>
            <h3 class="step-title">Enter Information</h3>
            <p class="step-description">Tell us about your goals, preferences, budget, and location.</p>
          </div>

          <div class="step-card">
            <div class="step-number">2</div>
            <div class="step-icon">🤖</div>
            <h3 class="step-title">AI Analysis</h3>
            <p class="step-description">Our AI processes your data using Bangladesh-specific models.</p>
          </div>

          <div class="step-card">
            <div class="step-number">3</div>
            <div class="step-icon">✨</div>
            <h3 class="step-title">Get Recommendations</h3>
            <p class="step-description">Receive personalized, actionable recommendations instantly.</p>
          </div>
        </div>
      </div>
    </section>
  `
}

function renderStats() {
  return `
    <section class="section" style="padding-top: 0;">
      <div class="container">
        <div class="stats-grid">
          ${stats.map(stat => `
            <div class="stat-card">
              <div class="stat-icon stat-icon-${stat.color}">
                ${stat.icon}
              </div>
              <div class="stat-value">${stat.value}</div>
              <div class="stat-label">${stat.label}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `
}

function renderTestimonials() {
  return `
    <section class="section" style="background: var(--bg-secondary);">
      <div class="container">
        <div class="section-header">
          <div class="section-badge">Testimonials</div>
          <h2 class="section-title">Trusted by Thousands</h2>
          <p class="section-subtitle">See what our users have to say about Proactive Life Management.</p>
        </div>

        <div class="testimonials-grid">
          ${testimonials.map(t => `
            <div class="testimonial-card">
              <div class="testimonial-header">
                <div class="testimonial-avatar-placeholder">${t.avatar}</div>
                <div class="testimonial-author">
                  <div class="testimonial-name">${t.name}</div>
                  <div class="testimonial-role">${t.role}</div>
                </div>
              </div>
              <div class="testimonial-rating">
                ${'★'.repeat(t.rating)}
              </div>
              <p class="testimonial-text">"${t.text}"</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `
}

function renderFAQ() {
  return `
    <section id="about" class="section">
      <div class="container container-sm">
        <div class="section-header">
          <div class="section-badge">FAQ</div>
          <h2 class="section-title">Frequently Asked Questions</h2>
          <p class="section-subtitle">Find answers to common questions about Proactive Life Management.</p>
        </div>

        <div class="faq-list">
          ${faqs.map((faq, index) => `
            <div class="faq-item ${state.activeFaq === index ? 'open' : ''}">
              <button class="faq-question" onclick="toggleFaq(${index})">
                <span>${faq.question}</span>
                <span class="faq-icon">▼</span>
              </button>
              <div class="faq-answer">
                ${faq.answer}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `
}

function renderFooter() {
  return `
    <footer id="contact" class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="footer-logo">
              <div class="logo-icon">S</div>
              <span>Proactive Life Management</span>
            </div>
            <p class="footer-description">
              Your digital personal consultant. Personalized recommendations for career, travel, healthcare, agriculture, and finance — built for Bangladesh.
            </p>
          </div>

          <div>
            <h4 class="footer-title">Services</h4>
            <div class="footer-links">
              ${services.map(s => `<a href="#" class="footer-link" onclick="event.preventDefault(); navigate('${s.id}')">${s.title}</a>`).join('')}
            </div>
          </div>

          <div>
            <h4 class="footer-title">Company</h4>
            <div class="footer-links">
              <a href="#" class="footer-link">About Us</a>
              <a href="#" class="footer-link">Careers</a>
              <a href="#" class="footer-link">Blog</a>
              <a href="#" class="footer-link">Press</a>
            </div>
          </div>

          <div>
            <h4 class="footer-title">Support</h4>
            <div class="footer-links">
              <a href="#" class="footer-link">Help Center</a>
              <a href="#" class="footer-link">Contact Us</a>
              <a href="#" class="footer-link">Privacy Policy</a>
              <a href="#" class="footer-link">Terms of Service</a>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <div class="footer-copyright">
            © 2026 Proactive Life Management. All rights reserved.
          </div>
          <div class="footer-social">
            <a href="#" class="footer-social-link">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.25 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
              </svg>
            </a>
            <a href="#" class="footer-social-link">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.294h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
              </svg>
            </a>
            <a href="#" class="footer-social-link">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  `
}

function renderLandingPage() {
  return `
    ${renderHeader()}
    <main>
      ${renderHero()}
      ${renderServices()}
      ${renderQuickStart()}
      ${renderHowItWorks()}
      ${renderStats()}
      ${renderTestimonials()}
      ${renderFAQ()}
    </main>
    ${renderFooter()}
  `
}

// ===== Dashboard Components =====
function renderSidebar() {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
    { id: 'career', label: 'Career', icon: '💼' },
    { id: 'travel', label: 'Travel Planner', icon: '✈️' },
    { id: 'healthcare', label: 'Healthcare', icon: '🏥' },
    { id: 'agriculture', label: 'Agriculture', icon: '🌾' },
    { id: 'budget', label: 'Budget Planner', icon: '💰' },
  ]

  const bottomItems = [
    { id: 'history', label: 'Recommendation History', icon: '📜' },
    { id: 'saved', label: 'Saved Items', icon: '📌' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ]

  return `
    <aside class="sidebar ${state.sidebarOpen ? 'open' : ''}">
      <div class="sidebar-header">
        <a href="#" class="logo" onclick="event.preventDefault(); navigate('landing')">
          <div class="logo-icon">S</div>
          <span>Proactive Life Management</span>
        </a>
      </div>

      <nav class="sidebar-nav">
        <div class="sidebar-nav-section">
          <div class="sidebar-nav-title">Main Menu</div>
          ${navItems.map(item => `
            <a href="#" class="sidebar-nav-link ${state.currentPage === item.id ? 'active' : ''}" onclick="event.preventDefault(); navigate('${item.id}')">
              <span class="sidebar-nav-icon">${item.icon}</span>
              <span>${item.label}</span>
            </a>
          `).join('')}
        </div>

        <div class="sidebar-nav-section">
          <div class="sidebar-nav-title">Account</div>
          ${bottomItems.map(item => `
            <a href="#" class="sidebar-nav-link ${state.currentPage === item.id ? 'active' : ''}" onclick="event.preventDefault(); navigate('${item.id}')">
              <span class="sidebar-nav-icon">${item.icon}</span>
              <span>${item.label}</span>
            </a>
          `).join('')}
          <a href="#" class="sidebar-nav-link" onclick="event.preventDefault(); navigate('landing')">
            <span class="sidebar-nav-icon">🚪</span>
            <span>Logout</span>
          </a>
        </div>
      </nav>

      <div class="sidebar-footer">
        <div class="quick-start" style="padding: var(--space-4);">
          <div style="font-size: 0.75rem; font-weight: 600; margin-bottom: 0.5rem;">Need Help?</div>
          <p style="font-size: 0.75rem; opacity: 0.8; margin-bottom: 0.75rem;">Our AI assistant is here for you 24/7</p>
          <button class="btn btn-sm" style="background: white; color: var(--primary); width: 100%;">
            Ask AI
          </button>
        </div>
      </div>
    </aside>
  `
}

function renderTopBar() {
  return `
    <div class="top-bar">
      <div class="top-bar-left">
        <button class="menu-toggle" onclick="toggleSidebar()">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 12h18M3 6h18M3 18h18"></path>
          </svg>
        </button>
        <div class="search-box">
          <span class="search-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
          </span>
          <input type="text" class="search-input" placeholder="Search recommendations...">
        </div>
      </div>

      <div class="top-bar-right">
        <button class="top-bar-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
            <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
          </svg>
          <span class="top-bar-badge">3</span>
        </button>
        <button class="top-bar-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        </button>
        <div class="user-profile">
          <div class="user-avatar">R</div>
          <div class="user-info">
            <div class="user-name">Rahim Ahmed</div>
            <div class="user-role">Premium User</div>
          </div>
        </div>
      </div>
    </div>
  `
}

function renderDashboard() {
  const overviewCards = [
    { label: 'Career Matches', value: '12', icon: '💼', color: 'career', trend: '+3', trendUp: true },
    { label: 'Travel Plans', value: '5', icon: '✈️', color: 'travel', trend: '+1', trendUp: true },
    { label: 'Health Recs', value: '8', icon: '🏥', color: 'health', trend: '+2', trendUp: true },
    { label: 'Crop Suggestions', value: '3', icon: '🌾', color: 'agriculture', trend: 'New', trendUp: true },
    { label: 'Budget Reports', value: '6', icon: '💰', color: 'budget', trend: '-1', trendUp: false },
  ]

  return `
    <div class="dashboard-header">
      <h1 class="dashboard-title">Welcome back, Rahim!</h1>
      <p class="dashboard-subtitle">Here's your personalized overview for today.</p>
    </div>

    <div class="overview-grid">
      ${overviewCards.map(card => `
        <div class="overview-card" onclick="navigate('${card.icon === '💼' ? 'career' : card.icon === '✈️' ? 'travel' : card.icon === '🏥' ? 'healthcare' : card.icon === '🌾' ? 'agriculture' : 'budget'}')">
          <div class="overview-card-header">
            <div class="overview-card-icon overview-card-icon-${card.color}">${card.icon}</div>
            <span class="overview-card-trend ${card.trendUp ? 'overview-card-trend-up' : 'overview-card-trend-down'}">
              ${card.trendUp ? '↑' : '↓'} ${card.trend}
            </span>
          </div>
          <div class="overview-card-value">${card.value}</div>
          <div class="overview-card-label">${card.label}</div>
        </div>
      `).join('')}
    </div>

    <div style="margin-top: var(--space-10); display: grid; gap: var(--space-6); grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));">
      <div class="card">
        <div class="card-header">
          <h3 style="font-size: 1rem; font-weight: 600;">Recent Career Recommendations</h3>
        </div>
        <div class="card-body">
          <div style="display: flex; flex-direction: column; gap: var(--space-3);">
            <div style="display: flex; align-items: center; justify-content: space-between; padding: var(--space-3); background: var(--bg-secondary); border-radius: var(--radius-lg);">
              <div>
                <div style="font-weight: 500;">Senior Software Engineer</div>
                <div style="font-size: 0.875rem; color: var(--text-secondary);">Tech Company BD • Dhaka</div>
              </div>
              <span class="badge badge-success">94% Match</span>
            </div>
            <div style="display: flex; align-items: center; justify-content: space-between; padding: var(--space-3); background: var(--bg-secondary); border-radius: var(--radius-lg);">
              <div>
                <div style="font-weight: 500;">Data Scientist</div>
                <div style="font-size: 0.875rem; color: var(--text-secondary);">DataTech Ltd • Chittagong</div>
              </div>
              <span class="badge badge-primary">88% Match</span>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 style="font-size: 1rem; font-weight: 600;">Budget Overview</h3>
        </div>
        <div class="card-body">
          <div style="text-align: center; margin-bottom: var(--space-6);">
            <div style="font-size: 2.5rem; font-weight: 700; color: var(--success);">৳25,000</div>
            <div style="font-size: 0.875rem; color: var(--text-secondary);">Savings This Month</div>
          </div>
          <div class="budget-breakdown" style="margin: 0;">
            <div class="budget-item">
              <div class="budget-item-text">
                <span class="budget-item-label">Housing</span>
                <span class="budget-item-value">৳15,000</span>
              </div>
              <div class="budget-item-bar-container">
                <div class="budget-item-bar primary" style="width: 30%;"></div>
              </div>
            </div>
            <div class="budget-item">
              <div class="budget-item-text">
                <span class="budget-item-label">Food</span>
                <span class="budget-item-value">৳12,000</span>
              </div>
              <div class="budget-item-bar-container">
                <div class="budget-item-bar success" style="width: 24%;"></div>
              </div>
            </div>
            <div class="budget-item">
              <div class="budget-item-text">
                <span class="budget-item-label">Transportation</span>
                <span class="budget-item-value">৳8,000</span>
              </div>
              <div class="budget-item-bar-container">
                <div class="budget-item-bar accent" style="width: 16%;"></div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
}

// ===== Career Page =====
function renderCareerPage() {
  const jobs = [
    {
      title: 'Senior Software Engineer',
      company: 'Brain Station 23',
      location: 'Dhaka, Bangladesh',
      salary: '80,000 - 120,000',
      match: 94,
      matchedSkills: ['JavaScript', 'React', 'Node.js', 'Python'],
      missingSkills: ['AWS', 'DevOps'],
      posted: '2 days ago'
    },
    {
      title: 'Full Stack Developer',
      company: 'Enosis Solutions',
      location: 'Dhaka, Bangladesh',
      salary: '70,000 - 100,000',
      match: 89,
      matchedSkills: ['JavaScript', 'React', 'MongoDB'],
      missingSkills: ['Docker'],
      posted: '5 days ago'
    },
    {
      title: 'Data Scientist',
      company: 'Data Pathshala',
      location: 'Dhaka, Bangladesh',
      salary: '90,000 - 130,000',
      match: 82,
      matchedSkills: ['Python', 'Machine Learning', 'SQL'],
      missingSkills: ['TensorFlow', 'Deep Learning'],
      posted: '1 week ago'
    }
  ]

  return `
    <div class="dashboard-header">
      <h1 class="dashboard-title">Career Recommendations</h1>
      <p class="dashboard-subtitle">Find your perfect career match based on your skills and preferences.</p>
    </div>

    <div class="recommendation-layout">
      <div class="recommendation-form-card">
        <div class="recommendation-form-header">
          <h3 class="recommendation-form-title">Your Profile</h3>
        </div>
        <div class="recommendation-form-body">
          <div class="input-group">
            <label class="input-label">Education Level</label>
            <select class="input">
              <option value="">Select education level...</option>
              <option value="ssc">SSC</option>
              <option value="hsc">HSC</option>
              <option value="diploma">Diploma</option>
              <option value="bachelor" selected>Bachelor's Degree</option>
              <option value="masters">Master's Degree</option>
              <option value="phd">PhD</option>
            </select>
          </div>

          <div class="input-group">
            <label class="input-label">Your Skills</label>
            <input type="text" class="input" placeholder="e.g., JavaScript, Python, React" value="JavaScript, React, Node.js, Python">
          </div>

          <div class="input-group">
            <label class="input-label">Preferred Location</label>
            <select class="input">
              <option value="">Select location...</option>
              <option value="dhaka" selected>Dhaka</option>
              <option value="chittagong">Chittagong</option>
              <option value="sylhet">Sylhet</option>
              <option value="rajshahi">Rajshahi</option>
              <option value="khulna">Khulna</option>
              <option value="remote">Remote</option>
            </select>
          </div>

          <div class="input-group">
            <label class="input-label">Expected Salary (Monthly)</label>
            <select class="input">
              <option value="">Select salary range...</option>
              <option value="30000-50000">৳30,000 - ৳50,000</option>
              <option value="50000-80000">৳50,000 - ৳80,000</option>
              <option value="80000-120000" selected>৳80,000 - ৳120,000</option>
              <option value="120000+">৳120,000+</option>
            </select>
          </div>

          <div class="input-group">
            <label class="input-label">Experience Level</label>
            <select class="input">
              <option value="">Select experience...</option>
              <option value="fresher">Fresher</option>
              <option value="1-3">1-3 years</option>
              <option value="3-5" selected>3-5 years</option>
              <option value="5-10">5-10 years</option>
              <option value="10+">10+ years</option>
            </select>
          </div>

          <button class="btn btn-primary" style="width: 100%;" onclick="this.innerHTML = '<span class=\\'spinner\\'></span> Analyzing...'; setTimeout(() => { this.innerHTML = '✓ AI Analysis Complete'; }, 2000)">
            Generate Recommendations
          </button>
        </div>
      </div>

      <div class="recommendation-results">
        ${jobs.map(job => `
          <div class="job-card">
            <div class="job-card-header">
              <div>
                <h3 class="job-title-text">${job.title}</h3>
                <p class="job-company">${job.company} • ${job.location}</p>
              </div>
              <div class="job-salary">
                <div class="job-salary-value">৳${job.salary}</div>
                <div class="job-salary-period">per month</div>
              </div>
            </div>
            <div class="job-card-body">
              <div style="display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-4);">
                <span class="badge badge-success">${job.match}% Match</span>
                <span style="font-size: 0.875rem; color: var(--text-muted);">Posted ${job.posted}</span>
              </div>
              <div style="margin-bottom: var(--space-3);">
                <div style="font-size: 0.75rem; font-weight: 600; color: var(--text-secondary); margin-bottom: var(--space-2);">Matched Skills</div>
                <div class="job-skills">
                  ${job.matchedSkills.map(skill => `<span class="skill-tag matched">${skill}</span>`).join('')}
                </div>
              </div>
              <div>
                <div style="font-size: 0.75rem; font-weight: 600; color: var(--text-secondary); margin-bottom: var(--space-2);">Skills to Learn</div>
                <div class="job-skills">
                  ${job.missingSkills.map(skill => `<span class="skill-tag missing">${skill}</span>`).join('')}
                </div>
              </div>
            </div>
            <div class="job-card-footer">
              <button class="btn btn-secondary btn-sm">Learn More</button>
              <button class="btn btn-primary btn-sm">Apply Now</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `
}

// ===== Travel Page =====
function renderTravelPage() {
  const plans = [
    {
      destination: 'Cox\'s Bazar',
      from: 'Dhaka',
      transportation: 'Bus (AC)',
      transportCost: '৳1,200',
      hotel: 'Ocean Paradise Resort',
      hotelCost: '৳5,000',
      foodCost: '৳3,000',
      totalBudget: '৳25,000',
      perPerson: '৳12,500',
      remaining: '৳5,000'
    }
  ]

  return `
    <div class="dashboard-header">
      <h1 class="dashboard-title">Travel Planner</h1>
      <p class="dashboard-subtitle">Plan your perfect trip with AI-powered recommendations.</p>
    </div>

    <div class="recommendation-layout">
      <div class="recommendation-form-card">
        <div class="recommendation-form-header">
          <h3 class="recommendation-form-title">Trip Details</h3>
        </div>
        <div class="recommendation-form-body">
          <div class="input-group">
            <label class="input-label">From</label>
            <select class="input">
              <option value="dhaka" selected>Dhaka</option>
              <option value="chittagong">Chittagong</option>
              <option value="sylhet">Sylhet</option>
              <option value="rajshahi">Rajshahi</option>
            </select>
          </div>

          <div class="input-group">
            <label class="input-label">Destination</label>
            <select class="input">
              <option value="">Select destination...</option>
              <option value="coxsbazar" selected>Cox's Bazar</option>
              <option value="sundarbans">Sundarbans</option>
              <option value="sreemangal">Sreemangal</option>
              <option value="rangamati">Rangamati</option>
              <option value="sylhet">Sylhet</option>
              <option value="kuakata">Kuakata</option>
            </select>
          </div>

          <div class="input-group">
            <label class="input-label">Total Budget</label>
            <input type="number" class="input" placeholder="Enter budget in BDT" value="25000">
          </div>

          <div class="input-group">
            <label class="input-label">Travel Date</label>
            <input type="date" class="input" value="2026-07-15">
          </div>

          <div class="input-group">
            <label class="input-label">Number of People</label>
            <select class="input">
              <option value="1">1 Person</option>
              <option value="2" selected>2 People</option>
              <option value="3">3 People</option>
              <option value="4">4 People</option>
              <option value="5+">5+ People</option>
            </select>
          </div>

          <div class="input-group">
            <label class="input-label">Trip Duration</label>
            <select class="input">
              <option value="2-3">2-3 Days</option>
              <option value="4-5" selected>4-5 Days</option>
              <option value="week">1 Week</option>
              <option value="extended">Extended</option>
            </select>
          </div>

          <button class="btn btn-primary" style="width: 100%;">
            Generate Travel Plan
          </button>
        </div>
      </div>

      <div class="recommendation-results">
        <div class="travel-card">
          <div class="card-header" style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <h3 style="font-size: 1.25rem; font-weight: 600;">🏖️ ${plans[0].destination}</h3>
              <p style="font-size: 0.875rem; color: var(--text-secondary);">4 Days, 3 Nights • From ${plans[0].from}</p>
            </div>
            <span class="badge badge-success">Best Value</span>
          </div>
          <div class="card-body">
            <div style="display: grid; gap: var(--space-4);">
              <div style="display: flex; justify-content: space-between; padding: var(--space-4); background: var(--bg-secondary); border-radius: var(--radius-lg);">
                <div>
                  <div style="font-size: 0.75rem; color: var(--text-muted);">Transportation</div>
                  <div style="font-weight: 600;">🚌 ${plans[0].transportation}</div>
                </div>
                <div style="text-align: right;">
                  <div style="font-size: 0.75rem; color: var(--text-muted);">Cost</div>
                  <div style="font-weight: 600; color: var(--success);">${plans[0].transportCost}</div>
                </div>
              </div>

              <div style="display: flex; justify-content: space-between; padding: var(--space-4); background: var(--bg-secondary); border-radius: var(--radius-lg);">
                <div>
                  <div style="font-size: 0.75rem; color: var(--text-muted);">Recommended Hotel</div>
                  <div style="font-weight: 600;">🏨 ${plans[0].hotel}</div>
                  <div style="font-size: 0.75rem; color: var(--text-secondary);">4.5★ • Beach View</div>
                </div>
                <div style="text-align: right;">
                  <div style="font-size: 0.75rem; color: var(--text-muted);">Per Night</div>
                  <div style="font-weight: 600; color: var(--success);">${plans[0].hotelCost}</div>
                </div>
              </div>

              <div style="display: flex; justify-content: space-between; padding: var(--space-4); background: var(--bg-secondary); border-radius: var(--radius-lg);">
                <div>
                  <div style="font-size: 0.75rem; color: var(--text-muted);">Estimated Food Cost</div>
                  <div style="font-weight: 600;">🍽️ Restaurants & Local Food</div>
                </div>
                <div style="text-align: right;">
                  <div style="font-weight: 600; color: var(--success);">${plans[0].foodCost}</div>
                </div>
              </div>
            </div>

            <div style="margin-top: var(--space-6); padding: var(--space-5); background: linear-gradient(135deg, var(--primary-50), var(--success-50)); border-radius: var(--radius-xl);">
              <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-3);">
                <span style="color: var(--text-secondary);">Total Budget</span>
                <span style="font-weight: 600;">${plans[0].totalBudget}</span>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-3);">
                <span style="color: var(--text-secondary);">Per Person</span>
                <span style="font-weight: 600;">${plans[0].perPerson}</span>
              </div>
              <div style="display: flex; justify-content: space-between;">
                <span style="color: var(--text-secondary);">Remaining Budget</span>
                <span style="font-weight: 700; color: var(--success);">${plans[0].remaining}</span>
              </div>
            </div>

            <div class="map-placeholder">
              <div class="map-placeholder-icon">📍</div>
              <div>Map Preview - Cox's Bazar</div>
              <div style="font-size: 0.75rem;">View on Google Maps →</div>
            </div>
          </div>
          <div class="card-footer" style="display: flex; gap: var(--space-3);">
            <button class="btn btn-secondary" style="flex: 1;">Save Plan</button>
            <button class="btn btn-primary" style="flex: 1;">Book Now</button>
          </div>
        </div>
      </div>
    </div>
  `
}

// ===== Healthcare Page =====
function renderHealthcarePage() {
  const recommendations = [
    {
      specialist: 'Cardiologist',
      reason: 'Based on your symptoms, a heart specialist evaluation is recommended.',
      hospitals: [
        { name: 'Square Hospital', location: 'Dhaka', rating: 4.8 },
        { name: 'Apollo Hospitals Dhaka', location: 'Dhaka', rating: 4.7 },
        { name: 'United Hospital', location: 'Dhaka', rating: 4.6 }
      ],
      opdFee: '৳1,500 - ৳2,500',
      emergency: '999'
    }
  ]

  return `
    <div class="dashboard-header">
      <h1 class="dashboard-title">Healthcare Recommendations</h1>
      <p class="dashboard-subtitle">Find the right specialist and nearby hospitals based on your symptoms.</p>
    </div>

    <div class="recommendation-layout">
      <div class="recommendation-form-card">
        <div class="recommendation-form-header">
          <h3 class="recommendation-form-title">Health Information</h3>
        </div>
        <div class="recommendation-form-body">
          <div class="input-group">
            <label class="input-label">Describe Your Symptoms</label>
            <textarea class="input" placeholder="e.g., chest pain, shortness of breath, fatigue...">Chest discomfort and shortness of breath during exercise</textarea>
          </div>

          <div class="input-group">
            <label class="input-label">Age</label>
            <input type="number" class="input" placeholder="Enter age" value="35">
          </div>

          <div class="input-group">
            <label class="input-label">Gender</label>
            <select class="input">
              <option value="">Select gender...</option>
              <option value="male" selected>Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div class="input-group">
            <label class="input-label">Location</label>
            <select class="input">
              <option value="dhaka" selected>Dhaka</option>
              <option value="chittagong">Chittagong</option>
              <option value="sylhet">Sylhet</option>
              <option value="rajshahi">Rajshahi</option>
              <option value="khulna">Khulna</option>
            </select>
          </div>

          <div class="input-group">
            <label class="input-label">Preferred Hospital Type</label>
            <select class="input">
              <option value="all" selected>Any Hospital</option>
              <option value="government">Government Hospital</option>
              <option value="private">Private Hospital</option>
            </select>
          </div>

          <button class="btn btn-primary" style="width: 100%;">
            Get Healthcare Recommendation
          </button>

          <div style="padding: var(--space-3); background: var(--error-50); border-radius: var(--radius-lg); border: 1px solid var(--error);">
            <div style="font-size: 0.75rem; font-weight: 600; color: var(--error); margin-bottom: var(--space-1);">⚠️ Medical Disclaimer</div>
            <p style="font-size: 0.75rem; color: var(--text-secondary);">This AI recommendation is for informational purposes only. Please consult a qualified healthcare professional for medical advice.</p>
          </div>
        </div>
      </div>

      <div class="recommendation-results">
        <div class="health-card">
          <div class="card-header">
            <div style="display: flex; align-items: center; gap: var(--space-4);">
              <div style="width: 56px; height: 56px; border-radius: var(--radius-lg); background: linear-gradient(135deg, #F472B6, #DB2777); display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">🩺</div>
              <div>
                <h3 style="font-size: 1.25rem; font-weight: 600;">${recommendations[0].specialist}</h3>
                <p style="font-size: 0.875rem; color: var(--text-secondary);">Recommended Specialist</p>
              </div>
            </div>
          </div>
          <div class="card-body">
            <p style="color: var(--text-secondary); margin-bottom: var(--space-6);">${recommendations[0].reason}</p>

            <h4 style="font-size: 0.875rem; font-weight: 600; margin-bottom: var(--space-4);">Nearby Hospitals</h4>
            <div style="display: flex; flex-direction: column; gap: var(--space-3); margin-bottom: var(--space-6);">
              ${recommendations[0].hospitals.map(h => `
                <div style="display: flex; justify-content: space-between; align-items: center; padding: var(--space-4); background: var(--bg-secondary); border-radius: var(--radius-lg);">
                  <div>
                    <div style="font-weight: 500;">${h.name}</div>
                    <div style="font-size: 0.75rem; color: var(--text-muted);">📍 ${h.location}</div>
                  </div>
                  <div style="display: flex; align-items: center; gap: var(--space-1); color: var(--accent);">
                    <span>★</span>
                    <span style="font-weight: 600; font-size: 0.875rem;">${h.rating}</span>
                  </div>
                </div>
              `).join('')}
            </div>

            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--space-4); margin-bottom: var(--space-6);">
              <div style="padding: var(--space-4); background: var(--primary-50); border-radius: var(--radius-lg);">
                <div style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: var(--space-1);">Estimated OPD Fee</div>
                <div style="font-weight: 600; color: var(--primary);">${recommendations[0].opdFee}</div>
              </div>
              <div style="padding: var(--space-4); background: var(--error-50); border-radius: var(--radius-lg);">
                <div style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: var(--space-1);">Emergency</div>
                <div style="font-weight: 700; color: var(--error); font-size: 1.25rem;">${recommendations[0].emergency}</div>
              </div>
            </div>

            <div class="map-placeholder">
              <div class="map-placeholder-icon">🏥</div>
              <div>Hospital Locations - Dhaka</div>
              <div style="font-size: 0.75rem;">View on Google Maps →</div>
            </div>
          </div>
          <div class="card-footer" style="display: flex; gap: var(--space-3);">
            <button class="btn btn-secondary" style="flex: 1;">Find More</button>
            <button class="btn btn-success" style="flex: 1;">Book Appointment</button>
          </div>
        </div>
      </div>
    </div>
  `
}

// ===== Agriculture Page =====
function renderAgriculturePage() {
  const crop = {
    name: 'Aman Rice (BRRI dhan49)',
    profit: '৳45,000',
    profitPerBigha: '৳9,000',
    marketPrice: '৳1,200/mon',
    harvestTime: '120-130 days',
    investment: '৳15,000',
    buyers: ['Local Rice Mill', 'BRB Grain Traders', 'Direct Market'],
    tips: 'Best planted in mid-July. Ensure proper water management during flowering stage.'
  }

  return `
    <div class="dashboard-header">
      <h1 class="dashboard-title">Agriculture Recommendations</h1>
      <p class="dashboard-subtitle">Get personalized crop suggestions for maximum yield and profit.</p>
    </div>

    <div class="recommendation-layout">
      <div class="recommendation-form-card">
        <div class="recommendation-form-header">
          <h3 class="recommendation-form-title">Farm Details</h3>
        </div>
        <div class="recommendation-form-body">
          <div class="input-group">
            <label class="input-label">District</label>
            <select class="input">
              <option value="">Select district...</option>
              <option value="dhaka">Dhaka</option>
              <option value="bogra" selected>Bogra</option>
              <option value="rajshahi">Rajshahi</option>
              <option value="rangpur">Rangpur</option>
              <option value="mymensingh">Mymensingh</option>
              <option value="jessore">Jessore</option>
            </select>
          </div>

          <div class="input-group">
            <label class="input-label">Soil Type</label>
            <select class="input">
              <option value="">Select soil type...</option>
              <option value="clay" selected>Clay Soil</option>
              <option value="sandy">Sandy Soil</option>
              <option value="loamy">Loamy Soil</option>
              <option value="silty">Silty Soil</option>
              <option value="peaty">Peaty Soil</option>
            </select>
          </div>

          <div class="input-group">
            <label class="input-label">Season</label>
            <select class="input">
              <option value="">Select season...</option>
              <option value="kharif" selected>Kharif (Monsoon)</option>
              <option value="rabi">Rabi (Winter)</option>
              <option value="zaid">Zaid (Summer)</option>
            </select>
          </div>

          <div class="input-group">
            <label class="input-label">Available Budget (BDT)</label>
            <input type="number" class="input" placeholder="Enter budget" value="50000">
          </div>

          <div class="input-group">
            <label class="input-label">Land Size (Bigha)</label>
            <input type="number" class="input" placeholder="Enter land size" value="5">
          </div>

          <div class="input-group">
            <label class="input-label">Irrigation Available?</label>
            <select class="input">
              <option value="yes" selected>Yes</option>
              <option value="no">No</option>
              <option value="partial">Partial</option>
            </select>
          </div>

          <button class="btn btn-success" style="width: 100%;">
            Get Crop Recommendation
          </button>
        </div>
      </div>

      <div class="recommendation-results">
        <div class="agriculture-card">
          <div class="card-header" style="background: linear-gradient(135deg, var(--accent-50), var(--success-50));">
            <div style="display: flex; align-items: center; gap: var(--space-4);">
              <div style="width: 64px; height: 64px; border-radius: var(--radius-xl); background: linear-gradient(135deg, #FBBF24, #D97706); display: flex; align-items: center; justify-content: center; font-size: 2rem;">🌾</div>
              <div>
                <h3 style="font-size: 1.25rem; font-weight: 600;">${crop.name}</h3>
                <p style="font-size: 0.875rem; color: var(--text-secondary);">Best Recommended Crop for Your Conditions</p>
              </div>
            </div>
          </div>
          <div class="card-body">
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--space-4); margin-bottom: var(--space-6);">
              <div style="padding: var(--space-4); background: var(--success-50); border-radius: var(--radius-lg);">
                <div style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: var(--space-1);">Expected Profit</div>
                <div style="font-size: 1.5rem; font-weight: 700; color: var(--success);">${crop.profit}</div>
                <div style="font-size: 0.75rem; color: var(--success);">(${crop.profitPerBigha}/bigha)</div>
              </div>
              <div style="padding: var(--space-4); background: var(--primary-50); border-radius: var(--radius-lg);">
                <div style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: var(--space-1);">Investment Needed</div>
                <div style="font-size: 1.5rem; font-weight: 700; color: var(--primary);">${crop.investment}</div>
                <div style="font-size: 0.75rem; color: var(--primary);">Total Cost</div>
              </div>
              <div style="padding: var(--space-4); background: var(--bg-secondary); border-radius: var(--radius-lg);">
                <div style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: var(--space-1);">Current Market Price</div>
                <div style="font-weight: 600; color: var(--text-primary);">${crop.marketPrice}</div>
              </div>
              <div style="padding: var(--space-4); background: var(--bg-secondary); border-radius: var(--radius-lg);">
                <div style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: var(--space-1);">Harvest Time</div>
                <div style="font-weight: 600; color: var(--text-primary);">${crop.harvestTime}</div>
              </div>
            </div>

            <div style="padding: var(--space-4); background: var(--accent-50); border-radius: var(--radius-lg); border-left: 4px solid var(--accent); margin-bottom: var(--space-6);">
              <div style="font-size: 0.75rem; font-weight: 600; color: var(--accent-dark); margin-bottom: var(--space-1);">💡 Expert Tip</div>
              <p style="font-size: 0.875rem; color: var(--text-secondary);">${crop.tips}</p>
            </div>

            <h4 style="font-size: 0.875rem; font-weight: 600; margin-bottom: var(--space-4);">Nearby Buyers</h4>
            <div style="display: flex; flex-direction: column; gap: var(--space-3); margin-bottom: var(--space-6);">
              ${crop.buyers.map(buyer => `
                <div style="display: flex; justify-content: space-between; align-items: center; padding: var(--space-4); background: var(--bg-secondary); border-radius: var(--radius-lg);">
                  <div style="font-weight: 500;">${buyer}</div>
                  <button class="btn btn-ghost btn-sm">Contact</button>
                </div>
              `).join('')}
            </div>

            <div class="map-placeholder">
              <div class="map-placeholder-icon">📍</div>
              <div>Crop Fields & Buyers - Bogra</div>
              <div style="font-size: 0.75rem;">View District Map →</div>
            </div>
          </div>
          <div class="card-footer" style="display: flex; gap: var(--space-3);">
            <button class="btn btn-secondary" style="flex: 1;">Get More Details</button>
            <button class="btn btn-success" style="flex: 1;">Start Farming Guide</button>
          </div>
        </div>
      </div>
    </div>
  `
}

// ===== Budget Page =====
function renderBudgetPage() {
  const budget = {
    income: 60000,
    expenses: {
      housing: 15000,
      food: 12000,
      transport: 8000,
      utilities: 5000,
      entertainment: 4000,
      savings: 12000,
      other: 4000
    },
    savingsGoal: 15000,
    recommendedSavings: 18000,
    tips: [
      'Consider carpooling to reduce transport costs by up to 30%',
      'Shop at local markets for fresh produce at lower prices',
      'Review subscriptions and cancel unused services'
    ]
  }

  const totalExpenses = Object.values(budget.expenses).reduce((a, b) => a + b, 0)

  return `
    <div class="dashboard-header">
      <h1 class="dashboard-title">Budget Planner</h1>
      <p class="dashboard-subtitle">Smart financial planning with AI-powered insights.</p>
    </div>

    <div class="recommendation-layout">
      <div class="recommendation-form-card">
        <div class="recommendation-form-header">
          <h3 class="recommendation-form-title">Financial Information</h3>
        </div>
        <div class="recommendation-form-body">
          <div class="input-group">
            <label class="input-label">Monthly Income</label>
            <input type="number" class="input" placeholder="Enter income" value="${budget.income}">
          </div>

          <div class="input-group">
            <label class="input-label">Housing Expenses</label>
            <input type="number" class="input" placeholder="Rent, utilities, etc." value="${budget.expenses.housing}">
          </div>

          <div class="input-group">
            <label class="input-label">Food Expenses</label>
            <input type="number" class="input" placeholder="Groceries, dining, etc." value="${budget.expenses.food}">
          </div>

          <div class="input-group">
            <label class="input-label">Transportation</label>
            <input type="number" class="input" placeholder="Bus, car, fuel, etc." value="${budget.expenses.transport}">
          </div>

          <div class="input-group">
            <label class="input-label">Utilities</label>
            <input type="number" class="input" placeholder="Electricity, gas, internet" value="${budget.expenses.utilities}">
          </div>

          <div class="input-group">
            <label class="input-label">Savings Goal</label>
            <input type="number" class="input" placeholder="Target savings per month" value="${budget.savingsGoal}">
          </div>

          <button class="btn btn-primary" style="width: 100%;">
            Analyze My Budget
          </button>
        </div>
      </div>

      <div class="recommendation-results">
        <div class="budget-card">
          <div class="card-header" style="text-align: center; padding: var(--space-6);">
            <div style="font-size: 3rem; font-weight: 700; color: var(--success);">৳${budget.recommendedSavings.toLocaleString()}</div>
            <div style="color: var(--text-secondary);">Recommended Monthly Savings</div>
            <span class="badge badge-success" style="margin-top: var(--space-2);">20% increase possible</span>
          </div>
          <div class="card-body">
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-4); margin-bottom: var(--space-6);">
              <div style="text-align: center; padding: var(--space-4); background: var(--primary-50); border-radius: var(--radius-lg);">
                <div style="font-size: 1.5rem; font-weight: 700; color: var(--primary);">৳${budget.income.toLocaleString()}</div>
                <div style="font-size: 0.75rem; color: var(--text-secondary);">Income</div>
              </div>
              <div style="text-align: center; padding: var(--space-4); background: var(--error-50); border-radius: var(--radius-lg);">
                <div style="font-size: 1.5rem; font-weight: 700; color: var(--error);">৳${totalExpenses.toLocaleString()}</div>
                <div style="font-size: 0.75rem; color: var(--text-secondary);">Expenses</div>
              </div>
              <div style="text-align: center; padding: var(--space-4); background: var(--success-50); border-radius: var(--radius-lg);">
                <div style="font-size: 1.5rem; font-weight: 700; color: var(--success);">৳${budget.expenses.savings.toLocaleString()}</div>
                <div style="font-size: 0.75rem; color: var(--text-secondary);">Savings</div>
              </div>
            </div>

            <h4 style="font-size: 0.875rem; font-weight: 600; margin-bottom: var(--space-4);">Expense Breakdown</h4>
            <div class="budget-breakdown">
              ${Object.entries(budget.expenses).map(([key, value]) => {
                const labels = {
                  housing: 'Housing',
                  food: 'Food',
                  transport: 'Transportation',
                  utilities: 'Utilities',
                  entertainment: 'Entertainment',
                  savings: 'Savings',
                  other: 'Other'
                }
                const colors = {
                  housing: 'primary',
                  food: 'success',
                  transport: 'accent',
                  utilities: 'warning',
                  entertainment: 'info',
                  savings: 'success',
                  other: 'primary'
                }
                const percentage = (value / budget.income) * 100
                return `
                  <div class="budget-item">
                    <div class="budget-item-text">
                      <span class="budget-item-label">${labels[key]}</span>
                      <span class="budget-item-value">৳${value.toLocaleString()}</span>
                    </div>
                    <div class="budget-item-bar-container">
                      <div class="budget-item-bar ${colors[key]}" style="width: ${percentage}%;"></div>
                    </div>
                  </div>
                `
              }).join('')}
            </div>

            <div class="chart-placeholder" style="margin-top: var(--space-6);">
              <div style="font-size: 2rem; margin-bottom: var(--space-2);">📊</div>
              <div>Interactive Budget Chart</div>
              <div style="font-size: 0.75rem;">Visual expense analysis</div>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top: var(--space-6);">
          <div class="card-header">
            <h3 style="font-size: 1rem; font-weight: 600;">💡 AI Financial Tips</h3>
          </div>
          <div class="card-body">
            <div style="display: flex; flex-direction: column; gap: var(--space-3);">
              ${budget.tips.map((tip, i) => `
                <div style="display: flex; gap: var(--space-3); padding: var(--space-4); background: var(--bg-secondary); border-radius: var(--radius-lg);">
                  <div style="width: 28px; height: 28px; border-radius: 50%; background: var(--primary-50); display: flex; align-items: center; justify-content: center; font-weight: 600; color: var(--primary); flex-shrink: 0;">${i + 1}</div>
                  <p style="font-size: 0.875rem; color: var(--text-secondary);">${tip}</p>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="card-footer" style="display: flex; gap: var(--space-3);">
            <button class="btn btn-secondary" style="flex: 1;">Download Report</button>
            <button class="btn btn-primary" style="flex: 1;">Set Budget Alerts</button>
          </div>
        </div>
      </div>
    </div>
  `
}

// ===== Settings Page =====
function renderSettingsPage() {
  return `
    <div class="dashboard-header">
      <h1 class="dashboard-title">Settings</h1>
      <p class="dashboard-subtitle">Manage your account preferences and notification settings.</p>
    </div>

    <div class="card" style="max-width: 600px;">
      <div class="card-header">
        <h3 style="font-size: 1rem; font-weight: 600;">Profile Settings</h3>
      </div>
      <div class="card-body" style="display: flex; flex-direction: column; gap: var(--space-5);">
        <div class="input-group">
          <label class="input-label">Full Name</label>
          <input type="text" class="input" value="Rahim Ahmed">
        </div>
        <div class="input-group">
          <label class="input-label">Email</label>
          <input type="email" class="input" value="rahim@example.com">
        </div>
        <div class="input-group">
          <label class="input-label">Phone</label>
          <input type="tel" class="input" value="+880 1712-345678">
        </div>
        <div class="input-group">
          <label class="input-label">Location</label>
          <select class="input">
            <option value="dhaka" selected>Dhaka</option>
            <option value="chittagong">Chittagong</option>
            <option value="sylhet">Sylhet</option>
          </select>
        </div>
      </div>
      <div class="card-footer" style="display: flex; justify-content: flex-end;">
        <button class="btn btn-primary">Save Changes</button>
      </div>
    </div>
  `
}

// ===== Placeholder pages =====
function renderHistoryPage() {
  return `
    <div class="dashboard-header">
      <h1 class="dashboard-title">Recommendation History</h1>
      <p class="dashboard-subtitle">View all your past AI-generated recommendations.</p>
    </div>
    <div class="card">
      <div class="card-body" style="text-align: center; padding: var(--space-16);">
        <div style="font-size: 3rem; margin-bottom: var(--space-4);">📜</div>
        <div style="font-size: 1.25rem; font-weight: 600; margin-bottom: var(--space-2);">No History Yet</div>
        <p style="color: var(--text-secondary);">Start using our services to build your recommendation history.</p>
      </div>
    </div>
  `
}

function renderSavedPage() {
  return `
    <div class="dashboard-header">
      <h1 class="dashboard-title">Saved Items</h1>
      <p class="dashboard-subtitle">Access your bookmarked recommendations and plans.</p>
    </div>
    <div class="card">
      <div class="card-body" style="text-align: center; padding: var(--space-16);">
        <div style="font-size: 3rem; margin-bottom: var(--space-4);">📌</div>
        <div style="font-size: 1.25rem; font-weight: 600; margin-bottom: var(--space-2);">No Saved Items</div>
        <p style="color: var(--text-secondary);">Save recommendations to access them later.</p>
      </div>
    </div>
  `
}

// ===== Dashboard Layout =====
function renderDashboardLayout(content) {
  return `
    ${renderHeader()}
    <div class="dashboard-layout">
      ${renderSidebar()}
      <div class="main-content">
        ${renderTopBar()}
        <main class="main-area">
          ${content}
        </main>
      </div>
    </div>
  `
}

// ===== Main Render Function =====
function render() {
  const app = document.getElementById('app')

  let currentPage
  switch (state.currentPage) {
    case 'landing':
      currentPage = renderLandingPage()
      break
    case 'dashboard':
      currentPage = renderDashboardLayout(renderDashboard())
      break
    case 'career':
      currentPage = renderDashboardLayout(renderCareerPage())
      break
    case 'travel':
      currentPage = renderDashboardLayout(renderTravelPage())
      break
    case 'healthcare':
      currentPage = renderDashboardLayout(renderHealthcarePage())
      break
    case 'agriculture':
      currentPage = renderDashboardLayout(renderAgriculturePage())
      break
    case 'budget':
      currentPage = renderDashboardLayout(renderBudgetPage())
      break
    case 'history':
      currentPage = renderDashboardLayout(renderHistoryPage())
      break
    case 'saved':
      currentPage = renderDashboardLayout(renderSavedPage())
      break
    case 'settings':
      currentPage = renderDashboardLayout(renderSettingsPage())
      break
    default:
      currentPage = renderLandingPage()
  }

  app.innerHTML = currentPage

  // Re-add animation classes for dynamic content
  setTimeout(() => {
    const animatedElements = document.querySelectorAll('.animate-fade-in-up, .animate-fade-in')
    animatedElements.forEach(el => {
      el.style.opacity = '1'
    })
  }, 100)
}

// ===== Initialize App =====
document.addEventListener('DOMContentLoaded', () => {
  render()
})

// Make functions globally available
window.navigate = navigate
window.toggleMobileMenu = toggleMobileMenu
window.toggleSidebar = toggleSidebar
window.toggleFaq = toggleFaq
