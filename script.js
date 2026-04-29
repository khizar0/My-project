// ===== TOYWONDERLAND INTERACTIVITY =====

// DOM Elements
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const cartBtn = document.querySelector('.btn-cart');
const cartCount = document.querySelector('.cart-count');
const ageBtns = document.querySelectorAll('.age-btn');
const filterTabs = document.querySelectorAll('.filter-tab');
const productCards = document.querySelectorAll('.product-card');
const addCartBtns = document.querySelectorAll('.btn-add-cart');
const newsletterForm = document.querySelector('.newsletter-form');

// State
let cartItems = 0;
let currentAgeFilter = 'all';
let currentCategoryFilter = 'all';

// ===== MOBILE MENU TOGGLE =====
mobileMenuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  mobileMenuBtn.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    mobileMenuBtn.textContent = '☰';
  });
});

// ===== CART FUNCTIONALITY =====
addCartBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    const productCard = e.target.closest('.product-card');
    const productName = productCard.querySelector('h3').textContent;

    // Animate cart count
    cartItems++;
    cartCount.textContent = cartItems;
    cartCount.style.transform = 'scale(1.3)';
    setTimeout(() => {
      cartCount.style.transform = 'scale(1)';
    }, 200);

    // Show feedback animation
    btn.textContent = 'Added ✓';
    btn.style.background = 'linear-gradient(135deg, #6BCB77 0%, #4A90F9 100%)';

    setTimeout(() => {
      btn.textContent = 'Add to Cart 🛒';
      btn.style.background = '';
    }, 2000);

    // Show toast notification
    showToast(`${productName} added to cart!`);
  });
});

cartBtn.addEventListener('click', () => {
  if (cartItems === 0) {
    showToast('Your cart is empty! 🛒');
  } else {
    showToast(`You have ${cartItems} item(s) in your cart`);
  }
});

// ===== AGE FILTER =====
ageBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active state
    ageBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    currentAgeFilter = btn.dataset.age;
    filterProducts();
  });
});

// ===== CATEGORY FILTER TABS =====
filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // Update active state
    filterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    currentCategoryFilter = tab.dataset.filter;
    filterProducts();
  });
});

// ===== PRODUCT FILTERING =====
function filterProducts() {
  productCards.forEach(card => {
    const productAge = card.dataset.age;
    const productTags = card.dataset.tags;

    let ageMatch = true;
    let categoryMatch = true;

    // Age filtering
    if (currentAgeFilter !== 'all') {
      ageMatch = productAge === currentAgeFilter;
    }

    // Category filtering
    if (currentCategoryFilter !== 'all') {
      if (currentCategoryFilter === 'sale') {
        categoryMatch = productTags === 'sale';
      } else if (currentCategoryFilter === 'bestseller') {
        categoryMatch = productTags === 'bestseller';
      } else if (currentCategoryFilter === 'new') {
        categoryMatch = productTags === 'new';
      }
    }

    // Show/hide based on filters
    if (ageMatch && categoryMatch) {
      card.style.display = 'block';
      card.style.animation = 'fadeIn 0.5s ease';
    } else {
      card.style.display = 'none';
    }
  });
}

// ===== NEWSLETTER FORM =====
newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = newsletterForm.querySelector('input').value;

  // Show success message
  showToast(`Welcome! 15% off code sent to ${email} 🎁`);
  newsletterForm.reset();
});

// ===== TOAST NOTIFICATIONS =====
function showToast(message) {
  // Remove existing toast if any
  const existingToast = document.querySelector('.toast');
  if (existingToast) {
    existingToast.remove();
  }

  // Create toast element
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;

  // Style the toast
  toast.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: linear-gradient(135deg, #FF6B9D 0%, #C471ED 100%);
    color: white;
    padding: 15px 30px;
    border-radius: 16px;
    font-weight: 600;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.2);
    z-index: 9999;
    animation: slideIn 0.3s ease;
  `;

  document.body.appendChild(toast);

  // Remove after 3 seconds
  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ===== SCROLL ANIMATIONS =====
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

// Observe sections for scroll animations
document.querySelectorAll('.section-header, .category-card, .product-card, .feature-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// ===== NAVBAR SCROLL EFFECT =====
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll <= 0) {
    navbar.style.transform = 'translateY(0)';
    navbar.style.boxShadow = 'var(--shadow-soft)';
  }

  if (currentScroll > lastScroll && currentScroll > 100) {
    navbar.style.transform = 'translateY(-100%)';
  } else {
    navbar.style.transform = 'translateY(0)';
    navbar.style.boxShadow = 'var(--shadow-soft)';
  }

  lastScroll = currentScroll;
});

// ===== PARALLAX EFFECTS ON MOUSE MOVE =====
document.addEventListener('mousemove', (e) => {
  const shapes = document.querySelectorAll('.shape');
  const mouseX = e.clientX / window.innerWidth;
  const mouseY = e.clientY / window.innerHeight;

  shapes.forEach((shape, index) => {
    const speed = (index + 1) * 20;
    const x = mouseX * speed;
    const y = mouseY * speed;
    shape.style.transform = `translate(${x}px, ${y}px)`;
  });
});

// ===== DYNAMIC PRODUCT HOVER SOUND EFFECT (Optional) =====
productCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
  });
});

// ===== CATEGORY CARD CLICK NAVIGATION =====
document.querySelectorAll('.category-card').forEach(card => {
  card.addEventListener('click', () => {
    const category = card.dataset.category;
    const featuredSection = document.querySelector('#featured');
    featuredSection.scrollIntoView({ behavior: 'smooth' });

    // Auto-select the corresponding filter
    if (category === 'educational') {
      filterTabs[0].click();
    }
    showToast(`Showing ${category} toys`);
  });
});

// ===== INFINITE SCROLL ANIMATION FOR HERO SHAPES =====
function animateShapes() {
  const shapes = document.querySelectorAll('.shape');
  shapes.forEach((shape, index) => {
    const randomX = Math.random() * 100 - 50;
    const randomY = Math.random() * 100 - 50;
    shape.style.transform = `translate(${randomX}px, ${randomY}px)`;
  });
}

setInterval(animateShapes, 3000);

// ===== WELCOME MESSAGE ON PAGE LOAD =====
window.addEventListener('load', () => {
  setTimeout(() => {
    showToast('Welcome to ToyWonderland! 🎈');
  }, 1000);
});

// ===== ADD CSS FOR ANIMATIONS =====
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateX(100%);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes slideOut {
    from {
      opacity: 1;
      transform: translateX(0);
    }
    to {
      opacity: 0;
      transform: translateX(100%);
    }
  }
`;
document.head.appendChild(style);

// ===== EASTER EGG - KONAMI CODE =====
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];

document.addEventListener('keydown', (e) => {
  konamiCode.push(e.keyCode);
  if (konamiCode.length === konamiSequence.length) {
    if (konamiCode.join(',') === konamiSequence.join(',')) {
      // Activate fun mode!
      document.body.style.animation = 'rainbow 2s linear';
      showToast('🌈 Fun Mode Activated! 🎉');
    }
    konamiCode = [];
  }
});

// Add rainbow animation
const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
  @keyframes rainbow {
    0% { filter: hue-rotate(0deg); }
    100% { filter: hue-rotate(360deg); }
  }
`;
document.head.appendChild(rainbowStyle);

console.log('🎈 Welcome to ToyWonderland - Where Every Toy Sparks Joy!');
