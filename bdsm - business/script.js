// script.js - Full interactivity for BDSM Business Site

// Wait for page to load
document.addEventListener('DOMContentLoaded', function () {
  
  // Get elements
  const ageGate = document.getElementById('age-gate');
  const mainContent = document.getElementById('main-content');
  const enterBtn = document.getElementById('enter-btn');
  const exitBtn = document.getElementById('exit-btn');
  const signupForm = document.getElementById('signup-form');
  const contactForm = document.getElementById('contact-form');
  const navLinks = document.querySelectorAll('nav a');

  // === AGE GATE LOGIC ===
  enterBtn.addEventListener('click', function () {
    ageGate.style.display = 'none';
    mainContent.style.display = 'block';
  });

  exitBtn.addEventListener('click', function () {
    window.close(); // Close tab
    // Fallback: redirect if close fails
    setTimeout(() => {
      window.location.href = 'about:blank';
    }, 100);
  });

  // === FORM SUBMISSION (Sign Up & Contact) ===
  signupForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const age = document.getElementById('age').value;

    if (age < 18) {
      alert('Access Denied: You must be 18+ to sign up.');
    } else {
      alert(`Thank you, ${name}! You've signed up for exclusive BDSM access.`);
      signupForm.reset();
    }
  });

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const message = document.getElementById('message').value;
    alert('Message sent! A dominant will respond soon.');
    contactForm.reset();
  });

  // === SMOOTH SCROLL FOR NAV LINKS ===
  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      targetSection.scrollIntoView({
        behavior: 'smooth'
      });
    });
  });

});