// Application data
const appData = {
  "sections": [
    {
      "id": "webflow",
      "title": "Webflow Approach with Figma",
      "description": "Convert Figma designs to responsive landing pages using Webflow's visual development platform",
      "steps": [
        {
          "step": 1,
          "title": "Create New Webflow Project",
          "description": "Start with a new project in Webflow and organize your files",
          "details": "Create a new project folder, choose appropriate template, and set up your workspace for efficient design-to-development workflow"
        },
        {
          "step": 2,
          "title": "Define Style Guide",
          "description": "Establish global styles for typography, colors, and spacing",
          "details": "Set up headings, paragraph styles, link appearances, and other default elements. Clone base style guides for consistency."
        },
        {
          "step": 3,
          "title": "Export Figma Assets",
          "description": "Export design assets from Figma using the official plugin",
          "details": "Use Ctrl+Shift+E (Windows) or Cmd+Shift+E (Mac) to export assets. Drag directly into Webflow or use the upload button."
        },
        {
          "step": 4,
          "title": "Create CMS Collection",
          "description": "Set up blog CMS collection with dynamic fields",
          "details": "Create 'Blog Posts' collection with Title, Slug, Featured Image, Body Content, Publication Date, and Author fields"
        },
        {
          "step": 5,
          "title": "Display Dynamic Content",
          "description": "Use Collection Lists to show blog posts on homepage",
          "details": "Add Collection List element, connect CMS fields, and design responsive templates for blog post display"
        }
      ]
    },
    {
      "id": "html-css-js",
      "title": "HTML/CSS/JavaScript Approach",
      "description": "Build responsive landing pages from scratch with clean, semantic code",
      "steps": [
        {
          "step": 1,
          "title": "HTML Structure",
          "description": "Create semantic HTML5 structure with proper accessibility",
          "details": "Use header, main, footer elements, proper navigation, and semantic tags for better SEO and accessibility"
        },
        {
          "step": 2,
          "title": "CSS Grid & Flexbox",
          "description": "Implement responsive design with modern CSS layout methods",
          "details": "Use CSS Grid for main layout, Flexbox for components, and media queries for responsive breakpoints"
        },
        {
          "step": 3,
          "title": "JavaScript Interactivity",
          "description": "Add dynamic functionality and user interactions",
          "details": "Navigation toggles, form validation, smooth scrolling, and interactive animations for enhanced UX"
        },
        {
          "step": 4,
          "title": "Blog System Integration",
          "description": "Connect to backend APIs for dynamic blog content",
          "details": "Fetch blog posts from APIs, implement pagination, search functionality, and dynamic content rendering"
        },
        {
          "step": 5,
          "title": "Performance Optimization",
          "description": "Optimize for speed and mobile experience",
          "details": "Image optimization, CSS/JS minification, lazy loading, and mobile-first responsive design"
        }
      ]
    },
    {
      "id": "mern",
      "title": "MERN Stack Implementation",
      "description": "Full-stack solution with MongoDB, Express.js, React, and Node.js",
      "steps": [
        {
          "step": 1,
          "title": "Backend Setup",
          "description": "Configure Node.js server with Express.js and MongoDB",
          "details": "Set up project structure, install dependencies, create database connection, and configure middleware"
        },
        {
          "step": 2,
          "title": "Blog API Development",
          "description": "Create RESTful APIs for blog CRUD operations",
          "details": "Design blog schema, implement GET/POST/PUT/DELETE endpoints, and add proper error handling"
        },
        {
          "step": 3,
          "title": "React Frontend",
          "description": "Build user interface with React components",
          "details": "Create reusable components, implement routing, state management, and responsive design"
        },
        {
          "step": 4,
          "title": "Blog CMS Interface",
          "description": "Admin interface for content management",
          "details": "Blog post creation, editing, deletion, media upload, and content scheduling features"
        },
        {
          "step": 5,
          "title": "Deployment",
          "description": "Deploy full-stack application to production",
          "details": "Container deployment with Docker, cloud services integration, and CI/CD pipeline setup"
        }
      ]
    }
  ],
  "features": {
    "webflow": [
      "Visual development interface",
      "Built-in CMS functionality", 
      "Automatic responsive design",
      "SEO optimization tools",
      "Client-friendly editing interface"
    ],
    "html-css-js": [
      "Complete control over code",
      "Lightweight and fast loading",
      "Custom functionality implementation",
      "No platform dependencies",
      "Enhanced SEO capabilities"
    ],
    "mern": [
      "Full-stack JavaScript development",
      "Scalable database solution",
      "Real-time content updates",
      "Advanced user management",
      "API-first architecture"
    ]
  }
};

// Application state
let currentTab = 'webflow';
let completedSteps = {
  webflow: new Set(),
  'html-css-js': new Set(),
  mern: new Set()
};

// DOM elements
const navTabs = document.querySelectorAll('.nav-tab');
const tabPanels = document.querySelectorAll('.tab-panel');
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navTabsContainer = document.querySelector('.nav-tabs');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const featureCards = document.getElementById('featureCards');

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  setupEventListeners();
  renderAllSteps();
  renderFeatureCards();
  updateProgress();
  
  // Load saved progress from sessionStorage
  loadProgress();
}

function setupEventListeners() {
  // Tab navigation
  navTabs.forEach(tab => {
    tab.addEventListener('click', function() {
      const tabId = this.dataset.tab;
      switchTab(tabId);
    });
  });

  // Mobile menu toggle
  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', function() {
      navTabsContainer.classList.toggle('mobile-open');
    });
  }

  // Keyboard navigation
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      navTabsContainer.classList.remove('mobile-open');
    }
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', function(e) {
    if (!e.target.closest('.nav-tabs') && !e.target.closest('.mobile-menu-toggle')) {
      navTabsContainer.classList.remove('mobile-open');
    }
  });
}

function switchTab(tabId) {
  if (tabId === currentTab) return;
  
  currentTab = tabId;
  
  // Update tab buttons
  navTabs.forEach(tab => {
    tab.classList.remove('active');
    tab.setAttribute('aria-selected', 'false');
    if (tab.dataset.tab === tabId) {
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
    }
  });
  
  // Update tab panels
  tabPanels.forEach(panel => {
    panel.classList.remove('active');
    if (panel.id === tabId) {
      panel.classList.add('active');
    }
  });
  
  // Update feature cards
  renderFeatureCards();
  updateProgress();
  
  // Close mobile menu
  navTabsContainer.classList.remove('mobile-open');
  
  // Save current tab
  sessionStorage.setItem('currentTab', tabId);
  
  // Scroll to top for better UX
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderAllSteps() {
  // Ensure all sections have their steps rendered
  appData.sections.forEach(section => {
    console.log(`Rendering steps for section: ${section.id}`);
    const container = document.querySelector(`[data-approach="${section.id}"]`);
    
    if (!container) {
      console.error(`Container not found for approach: ${section.id}`);
      return;
    }
    
    // Clear existing content
    container.innerHTML = '';
    
    // Check if section has steps
    if (!section.steps || section.steps.length === 0) {
      console.error(`No steps found for section: ${section.id}`);
      container.innerHTML = '<p>No steps available for this approach.</p>';
      return;
    }
    
    // Render each step
    section.steps.forEach(step => {
      const stepElement = createStepElement(step, section.id);
      container.appendChild(stepElement);
    });
    
    console.log(`Successfully rendered ${section.steps.length} steps for ${section.id}`);
  });
}

function createStepElement(step, approachId) {
  const stepDiv = document.createElement('div');
  stepDiv.className = 'step-card';
  stepDiv.dataset.step = step.step;
  stepDiv.dataset.approach = approachId;
  
  if (completedSteps[approachId].has(step.step)) {
    stepDiv.classList.add('completed');
  }
  
  stepDiv.innerHTML = `
    <div class="step-header" role="button" tabindex="0" aria-expanded="false">
      <div class="step-number">${step.step}</div>
      <div class="step-info">
        <h3 class="step-title">${step.title}</h3>
        <p class="step-description">${step.description}</p>
      </div>
      <button class="step-toggle" aria-label="Toggle step details">▼</button>
    </div>
    <div class="step-details" role="region">
      <p>${step.details}</p>
      <div class="step-actions">
        <button class="btn btn--primary btn--sm complete-step">
          ${completedSteps[approachId].has(step.step) ? 'Completed ✓' : 'Mark Complete'}
        </button>
      </div>
    </div>
  `;
  
  // Add event listeners
  const header = stepDiv.querySelector('.step-header');
  const toggle = stepDiv.querySelector('.step-toggle');
  const details = stepDiv.querySelector('.step-details');
  const completeBtn = stepDiv.querySelector('.complete-step');
  
  // Toggle details
  const toggleDetails = () => {
    const isExpanded = details.classList.contains('expanded');
    details.classList.toggle('expanded');
    toggle.textContent = isExpanded ? '▼' : '▲';
    header.setAttribute('aria-expanded', !isExpanded);
  };
  
  header.addEventListener('click', toggleDetails);
  header.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleDetails();
    }
  });
  
  // Complete step
  completeBtn.addEventListener('click', () => {
    toggleStepCompletion(step.step, approachId, stepDiv);
  });
  
  return stepDiv;
}

function toggleStepCompletion(stepNumber, approachId, stepElement) {
  const isCompleted = completedSteps[approachId].has(stepNumber);
  const completeBtn = stepElement.querySelector('.complete-step');
  
  if (isCompleted) {
    completedSteps[approachId].delete(stepNumber);
    stepElement.classList.remove('completed');
    completeBtn.textContent = 'Mark Complete';
    completeBtn.className = 'btn btn--primary btn--sm complete-step';
  } else {
    completedSteps[approachId].add(stepNumber);
    stepElement.classList.add('completed');
    completeBtn.textContent = 'Completed ✓';
    completeBtn.className = 'btn btn--secondary btn--sm complete-step';
    
    // Add completion animation
    stepElement.style.transform = 'scale(1.02)';
    setTimeout(() => {
      stepElement.style.transform = '';
    }, 200);
    
    // Show success notification
    showNotification(`Step ${stepNumber} completed!`, 'success');
  }
  
  updateProgress();
  saveProgress();
}

function updateProgress() {
  const totalSteps = 5;
  const completed = completedSteps[currentTab].size;
  const percentage = (completed / totalSteps) * 100;
  
  if (progressFill && progressText) {
    progressFill.style.width = `${percentage}%`;
    progressText.textContent = `${completed}/${totalSteps} steps completed`;
    
    // Add color coding to progress bar
    if (percentage === 100) {
      progressFill.style.background = 'var(--color-success)';
    } else if (percentage >= 60) {
      progressFill.style.background = 'var(--color-warning)';
    } else {
      progressFill.style.background = 'var(--color-primary)';
    }
  }
}

function renderFeatureCards() {
  if (!featureCards) return;
  
  const features = appData.features[currentTab];
  if (!features) return;
  
  // Get the current section data for the title
  const currentSection = appData.sections.find(section => section.id === currentTab);
  const title = currentSection ? currentSection.title : 'Features';
  
  featureCards.innerHTML = `
    <div class="feature-card active">
      <h4>${title}</h4>
      <ul class="feature-list">
        ${features.map(feature => `<li>${feature}</li>`).join('')}
      </ul>
    </div>
  `;
}

function saveProgress() {
  try {
    const progressData = {
      completedSteps: {
        webflow: Array.from(completedSteps.webflow),
        'html-css-js': Array.from(completedSteps['html-css-js']),
        mern: Array.from(completedSteps.mern)
      },
      currentTab: currentTab
    };
    sessionStorage.setItem('landingPageGuideProgress', JSON.stringify(progressData));
  } catch (error) {
    console.warn('Failed to save progress:', error);
  }
}

function loadProgress() {
  try {
    const saved = sessionStorage.getItem('landingPageGuideProgress');
    if (!saved) return;
    
    const progressData = JSON.parse(saved);
    
    // Restore completed steps
    if (progressData.completedSteps) {
      completedSteps.webflow = new Set(progressData.completedSteps.webflow || []);
      completedSteps['html-css-js'] = new Set(progressData.completedSteps['html-css-js'] || []);
      completedSteps.mern = new Set(progressData.completedSteps.mern || []);
    }
    
    // Restore current tab
    if (progressData.currentTab && progressData.currentTab !== currentTab) {
      switchTab(progressData.currentTab);
    }
    
    // Update UI to reflect loaded progress
    updateProgress();
    
  } catch (error) {
    console.warn('Failed to load saved progress:', error);
  }
}

// Utility functions for enhanced UX
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification--${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 12px 24px;
    background: var(--color-success);
    color: var(--color-btn-primary-text);
    border-radius: 8px;
    box-shadow: var(--shadow-lg);
    z-index: 1000;
    transform: translateX(100%);
    transition: transform 0.3s ease;
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
  `;
  
  if (type === 'error') {
    notification.style.background = 'var(--color-error)';
  } else if (type === 'warning') {
    notification.style.background = 'var(--color-warning)';
  }
  
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 100);
  
  // Remove after delay
  setTimeout(() => {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      if (notification.parentNode) {
        document.body.removeChild(notification);
      }
    }, 300);
  }, 3000);
}

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
  // Tab switching with Ctrl+1,2,3 (or Cmd on Mac)
  if (e.ctrlKey || e.metaKey) {
    switch(e.key) {
      case '1':
        e.preventDefault();
        switchTab('webflow');
        break;
      case '2':
        e.preventDefault();
        switchTab('html-css-js');
        break;
      case '3':
        e.preventDefault();
        switchTab('mern');
        break;
    }
  }
});

// Add resize handler for better mobile experience
let resizeTimeout;
window.addEventListener('resize', function() {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    // Close mobile menu on resize
    if (navTabsContainer) {
      navTabsContainer.classList.remove('mobile-open');
    }
  }, 250);
});

// Intersection Observer for scroll-based animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe step cards for entrance animations
function observeStepCards() {
  const stepCards = document.querySelectorAll('.step-card');
  stepCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
  });
}

// Initialize observers after steps are rendered
setTimeout(() => {
  observeStepCards();
}, 500);

// Debug function to check data integrity
function debugAppData() {
  console.log('App Data Sections:', appData.sections);
  appData.sections.forEach(section => {
    console.log(`Section ${section.id}:`, section.steps?.length || 0, 'steps');
  });
}