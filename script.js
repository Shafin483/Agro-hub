// ====== COUNTER ANIMATION (শুধু ভিউতে এলে) ======
document.addEventListener('DOMContentLoaded', function() {
  const counters = document.querySelectorAll('.counter');
  const speed = 150;

  const animateCounter = (counter) => {
    const target = +counter.getAttribute('data-target');
    const current = +counter.innerText.replace(/,/g, '');
    const increment = Math.ceil(target / speed);
    if (current < target) {
      counter.innerText = Math.min(current + increment, target);
      setTimeout(() => animateCounter(counter), 20);
    } else {
      counter.innerText = target.toLocaleString();
    }
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        if (counter.innerText === '0' || counter.innerText === '0') {
          animateCounter(counter);
        }
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
});

// ====== BACK TO TOP BUTTON ======
const backToTopBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTopBtn.classList.toggle('d-none', window.scrollY <= 300);
});
backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});