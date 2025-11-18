// Smooth scroll for navigation links
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const target = document.getElementById(targetId);
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Simple front-end form validation
const form = document.getElementById('contactForm');
form.addEventListener('submit', function(e) {
  e.preventDefault();

  let valid = true;

  // Clear previous error messages
  document.getElementById('nameError').textContent = '';
  document.getElementById('emailError').textContent = '';
  document.getElementById('messageError').textContent = '';

  // Validate name
  const name = form.name.value.trim();
  if (name.length < 2) {
    document.getElementById('nameError').textContent = 'Please enter your name (2+ chars).';
    valid = false;
  }

  // Validate email with regex
  const email = form.email.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    document.getElementById('emailError').textContent = 'Please enter a valid email.';
    valid = false;
  }

  // Validate message
  const message = form.message.value.trim();
  if (message.length < 10) {
    document.getElementById('messageError').textContent = 'Message should be at least 10 characters.';
    valid = false;
  }

  if (valid) {
    alert('Thank you for your message! (Form submission can be handled further)');
    form.reset();
  }
});
