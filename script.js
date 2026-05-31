/**
 * LFP Exhibition Website - Core Interactivity Engine
 * Features: Tabs, Carousel, Gallery Filter, SVG Ripple Simulator, Forms, and Dynamic Image Fallbacks
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all elements
  initFloatingPaws();
  initHeaderScroll();
  initTabSystem();
  initCarouselSystem();
  initGallerySystem();
  initRippleSimulator();
  initVolunteeringForm();
  initImageFallbacks();
  initScrollAnimations();
});

/**
 * 1. DYNAMIC FLOATING PAW PRINTS GENERATOR
 * Spawns SVG paw prints in the background with varied sizes, positions, and animation delays.
 */
function initFloatingPaws() {
  const container = document.getElementById('paw-bg-container');
  if (!container) return;

  const PAW_SVG = `
    <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
      <path d="M256 224c35.3 0 64-28.7 64-64s-28.7-64-64-64s-64 28.7-64 64s28.7 64 64 64zm-96-32c0-35.3-28.7-64-64-64s-64 28.7-64 64s28.7 64 64 64s64-28.7 64-64zm192 0c0 35.3 28.7 64 64 64s64-28.7 64-64s-28.7-64-64-64s-64 28.7-64 64zm-146.5 96c-17.7 0-32 14.3-32 32c0 48.6 30 90.2 72.8 107.5c1.4 .6 2.9 1 4.4 1.3c8 1.6 16.3 2.5 24.8 2.5c8.3 0 16.3-.8 24-2.3c1.8-.4 3.7-.9 5.5-1.7C333.6 379.7 362 337.5 362 288c0-17.7-14.3-32-32-32H181.5z"/>
    </svg>
  `;

  const pawCount = 12; // Number of floating paws

  for (let i = 0; i < pawCount; i++) {
    const paw = document.createElement('div');
    paw.classList.add('floating-paw');
    paw.innerHTML = PAW_SVG;

    // Randomize specs
    const size = Math.floor(Math.random() * 25) + 15; // 15px to 40px
    const startX = Math.random() * 95; // 0% to 95% width
    const startY = Math.random() * 95; // 0% to 95% height
    const delay = Math.random() * -20; // Random offset for animation sync
    const duration = Math.floor(Math.random() * 15) + 20; // 20s to 35s

    // Set styles
    paw.style.width = `${size}px`;
    paw.style.height = `${size}px`;
    paw.style.left = `${startX}%`;
    paw.style.top = `${startY}%`;
    paw.style.animationDelay = `${delay}s`;
    paw.style.animationDuration = `${duration}s`;
    paw.style.opacity = (Math.random() * 0.05 + 0.03).toFixed(3); // Soft alpha

    container.appendChild(paw);
  }
}

/**
 * 2. HEADER SCROLL AND PROGRESS BAR
 * Shrinks header on scroll and calculates progress along the viewport width.
 */
function initHeaderScroll() {
  const header = document.querySelector('header');
  const scrollIndicator = document.getElementById('scroll-indicator');

  window.addEventListener('scroll', () => {
    // Shrink header
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Progress bar calculation
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
    scrollIndicator.style.width = `${scrolled}%`;

    // Highlight menu items based on current section
    updateActiveNavLink();
  });
}

function updateActiveNavLink() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  let currentSecId = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.offsetHeight;
    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentSecId = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSecId}`) {
      link.classList.add('active');
    }
  });
}

/**
 * 3. WHAT WE HAVE DONE: TABS CONTROLLER
 * Toggles content and switches layout focus in LFP deliverables section.
 */
function initTabSystem() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetTab = button.dataset.tab;

      // Deactivate all
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabContents.forEach(content => content.classList.remove('active'));

      // Activate selected
      button.classList.add('active');
      const activeContent = document.getElementById(`tab-${targetTab}`);
      if (activeContent) {
        activeContent.classList.add('active');
      }
    });
  });
}

/**
 * 4. PROCESS JOURNAL: SLIDING CAROUSEL
 * Controls dot selection, next/prev slide steps, and drag behaviors.
 */
function initCarouselSystem() {
  const track = document.querySelector('.carousel-track');
  const slides = Array.from(document.querySelectorAll('.carousel-slide'));
  const prevBtn = document.querySelector('.carousel-btn.prev');
  const nextBtn = document.querySelector('.carousel-btn.next');
  const dotsContainer = document.querySelector('.carousel-dots');

  if (!track || slides.length === 0) return;

  let currentIndex = 0;

  // Create dot indicators
  slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => moveToSlide(index));
    dotsContainer.appendChild(dot);
  });

  const dots = Array.from(document.querySelectorAll('.dot'));

  function updateDots() {
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentIndex);
    });
  }

  function moveToSlide(index) {
    currentIndex = index;
    // Bounds check
    if (currentIndex < 0) currentIndex = slides.length - 1;
    if (currentIndex >= slides.length) currentIndex = 0;

    const slideWidth = 100 / slides.length;
    track.style.transform = `translateX(-${currentIndex * slideWidth}%)`;
    updateDots();
  }

  // Event Listeners
  nextBtn.addEventListener('click', () => {
    moveToSlide(currentIndex + 1);
  });

  prevBtn.addEventListener('click', () => {
    moveToSlide(currentIndex - 1);
  });

  // Optional: Auto play every 10s
  let autoPlay = setInterval(() => {
    moveToSlide(currentIndex + 1);
  }, 10000);

  // Pause autoplay on interaction
  const container = document.querySelector('.quote-carousel');
  container.addEventListener('mouseenter', () => clearInterval(autoPlay));
  container.addEventListener('mouseleave', () => {
    autoPlay = setInterval(() => {
      moveToSlide(currentIndex + 1);
    }, 10000);
  });
}

/**
 * 5. ADVOCACY AWARENESS RIPPLE SIMULATOR
 * Syncs SVG nodes, lines, and narrative cards to show how shelter advocacy cascades.
 */
function initRippleSimulator() {
  const nodes = document.querySelectorAll('.ripple-node');
  const lines = document.querySelectorAll('.ripple-connector');
  const steps = document.querySelectorAll('.ripple-step-card');

  if (nodes.length === 0) return;

  function setActiveStep(index) {
    // Deactivate all
    nodes.forEach(n => n.classList.remove('active'));
    lines.forEach(l => l.classList.remove('active'));
    steps.forEach(s => s.classList.remove('active'));

    // Activate up to index
    for (let i = 0; i <= index; i++) {
      const targetNode = document.querySelector(`.ripple-node[data-step="${i}"]`);
      if (targetNode) targetNode.classList.add('active');
      
      const targetStep = document.querySelector(`.ripple-step-card[data-step="${i}"]`);
      if (targetStep) targetStep.classList.add('active');

      if (i > 0) {
        const targetLine = document.querySelector(`.ripple-connector[data-line="${i}"]`);
        if (targetLine) targetLine.classList.add('active');
      }
    }
  }

  nodes.forEach(node => {
    node.addEventListener('click', () => {
      const stepIdx = parseInt(node.dataset.step);
      setActiveStep(stepIdx);
    });
  });

  steps.forEach(step => {
    step.addEventListener('click', () => {
      const stepIdx = parseInt(step.dataset.step);
      setActiveStep(stepIdx);
    });
  });

  // Start with first step active
  setActiveStep(0);
}

/**
 * 6. MASONRY GALLERY FILTER
 * Smooth sorting of posters, volunteering actions, and project assets.
 */
function initGallerySystem() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (filterBtns.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filterValue = btn.dataset.filter;

      // Active button toggles
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      galleryItems.forEach(item => {
        const itemCategory = item.dataset.category;

        // Apply scale transition to hide/show
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.classList.remove('hide');
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          setTimeout(() => {
            item.classList.add('hide');
          }, 350);
        }
      });
    });
  });
}

/**
 * 7. GLASSMORPHIC FORM VALIDATION & SUBMIT TOAST
 * Submits form data locally and triggers a stunning success toast.
 */
function initVolunteeringForm() {
  const form = document.getElementById('volunteer-form');
  const toast = document.getElementById('success-toast');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Field variables
    const name = document.getElementById('vol-name').value.trim();
    const email = document.getElementById('vol-email').value.trim();
    const role = document.getElementById('vol-role').value;
    const message = document.getElementById('vol-message').value.trim();

    if (!name || !email || !role) {
      alert('Please fill out all required fields.');
      return;
    }

    // Success State
    toast.querySelector('span').textContent = `Thank you, ${name}! Your interest in volunteering has been submitted successfully.`;
    toast.classList.add('show');

    // Reset Form
    form.reset();

    // Hide Toast after 5 seconds
    setTimeout(() => {
      toast.classList.remove('show');
    }, 5000);
  });
}

/**
 * 8. DYNAMIC FALLBACK IMAGES AND SUCCESS CHECKERS
 * Solves the missing asset problem. Intercepts error loads on images
 * and renders a elegant, stylized vector placeholder with instructions.
 */
function initImageFallbacks() {
  const imgs = document.querySelectorAll('img.real-image');

  imgs.forEach(img => {
    // Event listener for successful load
    img.addEventListener('load', () => {
      // Hide sibling placeholder, display self
      const placeholder = img.nextElementSibling;
      if (placeholder && placeholder.classList.contains('image-placeholder')) {
        placeholder.style.display = 'none';
      }
      img.style.display = 'block';
    });

    // Event listener for failed load
    img.addEventListener('error', () => {
      // Image failed, ensure placeholder is shown
      img.style.display = 'none';
      const placeholder = img.nextElementSibling;
      if (placeholder && placeholder.classList.contains('image-placeholder')) {
        placeholder.style.display = 'flex';
      }
    });

    // Force trigger evaluation (for cached elements or instant local failures)
    if (img.complete) {
      if (img.naturalWidth === 0) {
        img.dispatchEvent(new Event('error'));
      } else {
        img.dispatchEvent(new Event('load'));
      }
    }
  });
}

/**
 * 9. SCROLL ANIMATIONS (Intersection Observer)
 * Smoothly fades elements into view as the user scrolls through the page.
 */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.why-img-card, .why-content, .tab-info-card, .asset-frame, .quote-carousel, .ripple-simulator-card, .opp-item, .form-card, .gallery-item');

  // Add baseline styles to elements
  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = el.classList.contains('why-img-card') && el.classList.contains('offset')
      ? 'translateY(50px)' 
      : 'translateY(30px)';
    el.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
  });

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.style.opacity = '1';
        el.style.transform = el.classList.contains('why-img-card') && el.classList.contains('offset')
          ? 'translateY(30px)' 
          : 'translateY(0)';
        observer.unobserve(el);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));
}
