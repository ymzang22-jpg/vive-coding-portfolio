document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Portfolio card interaction (index page)
  const cards = document.querySelectorAll('.portfolio-card');
  const titleEl = document.getElementById('portfolio-title');
  const descEl = document.getElementById('portfolio-desc');

  if (cards.length && titleEl && descEl) {
    const defaultTitle = 'Bogeta Packing & Branding';
    const defaultDesc = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.';

    const cardData = {
      pink: { title: 'Business Card Design', desc: 'Modern minimalist business card design for a tech startup company.' },
      gray: { title: 'Flyer & Poster Design', desc: 'Creative flyer designs for marketing campaigns and events.' },
      beige: { title: 'Bogeta Packing & Branding', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.' },
      blue: { title: 'Magazine Layout', desc: 'Editorial magazine layout with clean typography and visual hierarchy.' },
      lightgray: { title: 'Product Mockup', desc: 'Custom merchandise design featuring brand identity elements.' }
    };

    cards.forEach(card => {
      card.addEventListener('click', () => {
        cards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');

        const bg = card.dataset.bg;
        const data = cardData[bg] || { title: defaultTitle, desc: defaultDesc };

        titleEl.style.opacity = '0';
        descEl.style.opacity = '0';

        setTimeout(() => {
          titleEl.textContent = card.dataset.title || data.title;
          descEl.textContent = card.dataset.desc || data.desc;
          titleEl.style.opacity = '1';
          descEl.style.opacity = '1';
        }, 200);

        card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      });
    });

    titleEl.style.transition = 'opacity 0.2s ease';
    descEl.style.transition = 'opacity 0.2s ease';

    const featuredCard = document.querySelector('.portfolio-card--featured');
    if (featuredCard) {
      setTimeout(() => {
        featuredCard.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }, 800);
    }
  }

  // Scroll fade-in animations (index page)
  const fadeElements = document.querySelectorAll(
    '.hero-content, .hero-image, .works-left, .works-right, .portfolio-footer'
  );

  if (fadeElements.length) {
    fadeElements.forEach(el => el.classList.add('fade-in'));

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    fadeElements.forEach(el => observer.observe(el));
  }

  // Skill bar animation (about page)
  const skillBarEls = document.querySelectorAll('.skill-bar');
  if (skillBarEls.length) {
    skillBarEls.forEach(bar => {
      const fill = bar.querySelector('span');
      if (fill) {
        fill.style.setProperty('--w', fill.dataset.width || '0%');
      }
    });

    const skillObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            skillObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    skillBarEls.forEach(bar => skillObserver.observe(bar));
  }
});
