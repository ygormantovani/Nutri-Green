/**
 * Método Liberta - Hero Section Interaction Script
 */
document.addEventListener('DOMContentLoaded', () => {
  const ctaButton = document.getElementById('cta-button');
  const circularStamp = document.getElementById('circular-stamp');

  // Interactive Click on CTA
  if (ctaButton) {
    ctaButton.addEventListener('click', (e) => {
      // Create ripple effect
      const rect = ctaButton.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.style.position = 'absolute';
      ripple.style.borderRadius = '50%';
      ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.35)';
      ripple.style.transform = 'scale(0)';
      ripple.style.animation = 'rippleEffect 0.6s linear';
      ripple.style.pointerEvents = 'none';

      ctaButton.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  }

  // Stamp click interaction: subtle playful bounce
  if (circularStamp) {
    circularStamp.addEventListener('click', () => {
      circularStamp.style.transform = 'scale(0.95)';
      setTimeout(() => {
        circularStamp.style.transform = '';
      }, 200);
    });
  }

  // Reviews Slider Navigation
  const track = document.getElementById('reviews-track');
  const prevBtn = document.getElementById('reviews-prev');
  const nextBtn = document.getElementById('reviews-next');

  if (track && prevBtn && nextBtn) {
    const getScrollStep = () => {
      const card = track.querySelector('.review-card');
      return card ? card.offsetWidth + 24 : 340;
    };

    nextBtn.addEventListener('click', () => {
      track.scrollBy({ left: getScrollStep(), behavior: 'smooth' });
    });

    prevBtn.addEventListener('click', () => {
      track.scrollBy({ left: -getScrollStep(), behavior: 'smooth' });
    });
  }

  // FAQ Accordion Toggle
  const faqItems = document.querySelectorAll('.faq-item');
  if (faqItems.length > 0) {
    // Open first item by default
    faqItems[0].classList.add('active');
    faqItems[0].querySelector('.faq-question')?.setAttribute('aria-expanded', 'true');

    faqItems.forEach((item) => {
      const questionBtn = item.querySelector('.faq-question');
      if (questionBtn) {
        questionBtn.addEventListener('click', () => {
          const isActive = item.classList.contains('active');

          // Close all items
          faqItems.forEach((other) => {
            other.classList.remove('active');
            other.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
          });

          // Toggle clicked item
          if (!isActive) {
            item.classList.add('active');
            questionBtn.setAttribute('aria-expanded', 'true');
          }
        });
      }
    });
  }

  // Scroll Reveal Animations via Intersection Observer
  const revealElements = document.querySelectorAll(
    '.reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale, .reveal-pop, .reveal-leaf, .reveal-food'
  );

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.1
    });

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-revealed'));
  }
});

// Dynamic Ripple Animation style
const style = document.createElement('style');
style.textContent = `
  @keyframes rippleEffect {
    to {
      transform: scale(2.5);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);
