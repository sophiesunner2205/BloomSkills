document.addEventListener('DOMContentLoaded', () => {

  // Navbar scroll effect
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Mobile menu toggle
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      mobileToggle.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileToggle.classList.remove('open');
      });
    });
  }

  // Scroll-reveal animations
  const fadeElements = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  fadeElements.forEach(el => observer.observe(el));

  // Typewriter effect for hero tagline
  const tagline = document.querySelector('.hero .tagline');
  if (tagline) {
    const text = tagline.textContent;
    tagline.textContent = '';
    tagline.style.borderRight = '2px solid var(--sage-green-dark)';
    let i = 0;
    const type = () => {
      if (i < text.length) {
        tagline.textContent += text.charAt(i);
        i++;
        setTimeout(type, 50);
      } else {
        setTimeout(() => {
          tagline.style.borderRight = 'none';
        }, 1000);
      }
    };
    setTimeout(type, 800);
  }

  // Bloom mascot expression changes
  const mascotFace = document.querySelector('.bloom-mascot-face');
  const expressions = ['happy', 'curious', 'excited', 'thoughtful', 'cheerful'];
  let currentExpression = 0;

  function changeMascotExpression() {
    if (!mascotFace) return;
    const mouth = mascotFace.querySelector('.bloom-mouth');
    const leftEye = mascotFace.querySelector('.bloom-eye-left');
    const rightEye = mascotFace.querySelector('.bloom-eye-right');
    if (!mouth) return;

    currentExpression = (currentExpression + 1) % expressions.length;
    const expr = expressions[currentExpression];

    switch(expr) {
      case 'happy':
        mouth.setAttribute('d', 'M 35 55 Q 45 65 55 55');
        break;
      case 'curious':
        mouth.setAttribute('d', 'M 38 57 Q 45 60 52 57');
        break;
      case 'excited':
        mouth.setAttribute('d', 'M 34 54 Q 45 68 56 54');
        break;
      case 'thoughtful':
        mouth.setAttribute('d', 'M 40 57 Q 45 59 50 57');
        break;
      case 'cheerful':
        mouth.setAttribute('d', 'M 33 53 Q 45 67 57 53');
        break;
    }
  }

  setInterval(changeMascotExpression, 4000);

  // Blink animation for mascot eyes
  function blinkEyes() {
    const eyes = document.querySelectorAll('.bloom-eye');
    eyes.forEach(eye => {
      eye.style.transition = 'transform 0.15s';
      eye.style.transform = 'scaleY(0.1)';
      setTimeout(() => {
        eye.style.transform = 'scaleY(1)';
      }, 150);
    });
  }

  setInterval(blinkEyes, 3500);

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Newsletter form
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      if (input.value) {
        const btn = newsletterForm.querySelector('button');
        btn.textContent = 'Subscribed!';
        btn.style.background = 'var(--sage-green)';
        input.value = '';
        setTimeout(() => {
          btn.textContent = 'Subscribe';
          btn.style.background = '';
        }, 3000);
      }
    });
  }

  // Parallax for hero blobs
  window.addEventListener('mousemove', (e) => {
    const blobs = document.querySelectorAll('.hero-bg .blob');
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    blobs.forEach((blob, i) => {
      const factor = (i + 1) * 0.5;
      blob.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  });

  // Counter animation for stats
  function animateCounter(el) {
    const target = parseInt(el.dataset.count);
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(target * eased).toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  });
  counters.forEach(c => counterObserver.observe(c));

});
