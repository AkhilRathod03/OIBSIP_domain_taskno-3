// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
  hamburger.classList.remove('active');
  navMenu.classList.remove('active');
}));

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Menu tab functionality
const menuTabs = document.querySelectorAll('.menu-tab');
const menuCategories = document.querySelectorAll('.menu-category');

menuTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // Remove active class from all tabs and categories
    menuTabs.forEach(t => t.classList.remove('active'));
    menuCategories.forEach(c => c.classList.remove('active'));
    
    // Add active class to clicked tab
    tab.classList.add('active');
    
    // Show corresponding category
    const category = tab.getAttribute('data-category');
    document.getElementById(category).classList.add('active');
  });
});

// Reservation form handling
const reservationForm = document.getElementById('reservation-form');
reservationForm.addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Get form data
  const formData = new FormData(this);
  const name = this.querySelector('input[type="text"]').value;
  const email = this.querySelector('input[type="email"]').value;
  const phone = this.querySelector('input[type="tel"]').value;
  const date = this.querySelector('input[type="date"]').value;
  const time = this.querySelector('select').value;
  const partySize = this.querySelectorAll('select')[1].value;
  
  // Basic validation
  if (!name || !email || !phone || !date || !time || !partySize) {
    alert('Please fill in all fields');
    return;
  }
  
  // Simulate form submission
  alert(`Thank you ${name}! Your reservation for ${partySize} people on ${date} at ${time} has been submitted. We'll confirm via email at ${email}.`);
  
  // Reset form
  this.reset();
});

// Scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
    }
  });
}, observerOptions);

// Add scroll animation class to elements
document.addEventListener('DOMContentLoaded', () => {
  const animateElements = document.querySelectorAll('.featured-card, .about-text, .about-image, .contact-item, .menu-item');
  animateElements.forEach(el => {
    el.classList.add('scroll-animation');
    observer.observe(el);
  });
});

// Hero buttons functionality
document.querySelector('.btn-primary').addEventListener('click', () => {
  // Simulate order online action
  alert('Redirecting to online ordering system...');
});

document.querySelector('.btn-secondary').addEventListener('click', () => {
  // Scroll to menu section
  document.getElementById('menu').scrollIntoView({
    behavior: 'smooth'
  });
});

// Featured cards hover effect enhancement
document.querySelectorAll('.featured-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-15px) scale(1.02)';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0) scale(1)';
  });
});

// Dynamic pricing update simulation
const prices = {
  'Butter Chicken': 280,
  'Chicken Biryani': 320,
  'Paneer Tikka': 240,
  'Samosa (2 pcs)': 80,
  'Chicken 65': 180,
  'Dal Makhani': 200,
  'Lamb Rogan Josh': 380,
  'Gulab Jamun': 120,
  'Kulfi': 100,
  'Mango Lassi': 80,
  'Masala Chai': 40
};

// Add loading animation for form submission
const submitBtn = document.querySelector('.contact-form .btn-primary');
const originalBtnText = submitBtn.textContent;

reservationForm.addEventListener('submit', function(e) {
  submitBtn.textContent = 'Booking...';
  submitBtn.disabled = true;
  
  setTimeout(() => {
    submitBtn.textContent = originalBtnText;
    submitBtn.disabled = false;
  }, 2000);
});

// Add current date as minimum for reservation date input
const dateInput = document.querySelector('input[type="date"]');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
  // Add entrance animation to hero
  setTimeout(() => {
    document.querySelector('.hero-text').style.opacity = '1';
    document.querySelector('.hero-text').style.transform = 'translateY(0)';
  }, 100);
  
  // Set up initial styles for animated elements
  const heroText = document.querySelector('.hero-text');
  heroText.style.opacity = '0';
  heroText.style.transform = 'translateY(30px)';
  heroText.style.transition = 'all 0.8s ease';
});

console.log('🌶️ Spice Garden website loaded successfully!');