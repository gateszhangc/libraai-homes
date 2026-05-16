// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');

    document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('open'));

    if (!isOpen) {
      item.classList.add('open');
    }
  });
});

// Pricing Toggle
let isYearly = false;

document.getElementById('pricingToggle').addEventListener('click', () => {
  isYearly = !isYearly;
  document.getElementById('pricingToggle').classList.toggle('active');
  document.querySelectorAll('.toggle-label').forEach(el => el.classList.toggle('active'));
  updatePrices();
});

function updatePrices() {
  const prices = document.querySelectorAll('.price-amount');
  const periods = document.querySelectorAll('.price-period');

  if (isYearly) {
    prices[0].textContent = '$0';
    prices[1].textContent = '$29';
    prices[2].textContent = '$99';
    periods.forEach(p => p.textContent = '/month, billed annually');
  } else {
    prices[0].textContent = '$0';
    prices[1].textContent = '$39';
    prices[2].textContent = '$129';
    periods.forEach(p => p.textContent = '/month');
  }
}

// Mobile Menu
document.getElementById('mobileMenuBtn').addEventListener('click', () => {
  document.querySelector('.navbar-links').classList.toggle('mobile-open');
});

// Close mobile menu on link click
document.querySelectorAll('.navbar-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.navbar-links').classList.remove('mobile-open');
  });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
