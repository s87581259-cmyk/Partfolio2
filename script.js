(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.nav-links');
  const toast = document.querySelector('.toast');
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 3200);
  }

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
    menu.classList.toggle('open', !isOpen);
  });

  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
    menu.classList.remove('open');
  }));

  document.querySelectorAll('.plan-button').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      const plan = button.dataset.plan;
      showToast(plan === 'Business'
        ? 'Thanks for your interest! Business plan details are part of this demo.'
        : `${plan} plan selected — this demo doesn’t collect payment.`);
    });
  });

  const form = document.querySelector('#newsletter-form');
  const email = document.querySelector('#email');
  const message = document.querySelector('.form-message');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    message.classList.remove('error', 'success');
    if (!email.value.trim()) {
      message.textContent = 'Enter your email address to subscribe.';
      message.classList.add('error');
      email.focus();
      return;
    }
    if (!email.validity.valid) {
      message.textContent = 'That email address doesn’t look quite right.';
      message.classList.add('error');
      email.focus();
      return;
    }
    message.textContent = 'Thanks! You’re on the demo list — no email was sent.';
    message.classList.add('success');
    form.reset();
  });

  const counters = document.querySelectorAll('[data-count]');
  function animateCounter(el) {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const decimalPlaces = String(target).includes('.') ? 1 : 0;
    const start = performance.now();
    const duration = 1300;
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${(target * eased).toFixed(decimalPlaces)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.45 });
    counters.forEach((counter) => observer.observe(counter));
  } else {
    counters.forEach(animateCounter);
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      history.replaceState(null, '', link.getAttribute('href'));
    });
  });
})();
