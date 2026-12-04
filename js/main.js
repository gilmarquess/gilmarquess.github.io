/**
 * Configuração centralizada do WhatsApp, animações de rolagem,
 * cursor artístico com atraso suave e visualização de fotos em tela cheia
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Configure aqui o seu número com DDI (55) + DDD + Número
  const WHATSAPP_NUMBER = '5511985308823';

  const ctaButtons = document.querySelectorAll('.js-whatsapp-cta');
  ctaButtons.forEach((button) => {
    const customMessage =
      button.getAttribute('data-msg') ||
      'Olá! Vim pela página e gostaria de saber mais sobre os retratos de pets em aquarela.';
    const encodedMessage = encodeURIComponent(customMessage);
    button.setAttribute('href', `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`);
    button.setAttribute('target', '_blank');
    button.setAttribute('rel', 'noopener noreferrer');
  });

  // 2. Animação suave ao rolar a página (IntersectionObserver)
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // 2.5 Efeito parallax suave na foto fullframe em relação à rolagem
  const parallaxImg = document.querySelector('.fullframe-media img');
  const parallaxSection = document.querySelector('.fullframe-showcase');

  if (parallaxImg && parallaxSection) {
    let ticking = false;

    function updateParallax() {
      const rect = parallaxSection.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const totalTravel = windowHeight + rect.height;
      const progress = (windowHeight - rect.top) / totalTravel;
      const clamped = Math.max(0, Math.min(1, progress));

      const offsetY = (clamped - 0.5) * 96;
      parallaxImg.style.setProperty('--parallax-y', `${offsetY.toFixed(1)}px`);

      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(updateParallax);
          ticking = true;
        }
      },
      { passive: true }
    );

    window.addEventListener('resize', updateParallax, { passive: true });
    updateParallax();
  }

  // 3. Cursor artístico com resposta atrasada (somente dispositivos com mouse)
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

  if (!isTouchDevice) {
    const cursorDot = document.createElement('div');
    cursorDot.className = 'art-cursor';
    cursorDot.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cursorDot);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;

    const delayFactor = 0.065;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.classList.add('is-active');
    });

    document.addEventListener('mouseleave', () => {
      cursorDot.classList.remove('is-active');
    });

    const interactiveEls = document.querySelectorAll('a, button, .photo-frame, .info-card, .guide-box, .gallery-card');
    interactiveEls.forEach((el) => {
      el.addEventListener('mouseenter', () => cursorDot.classList.add('is-hover'));
      el.addEventListener('mouseleave', () => cursorDot.classList.remove('is-hover'));
    });

    function animateCursor() {
      currentX += (mouseX - currentX) * delayFactor;
      currentY += (mouseY - currentY) * delayFactor;

      cursorDot.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(animateCursor);
    }

    animateCursor();
  }

  // 4. Movimento do container e sombra projetada dinâmica com o cursor
  const heroFrame = document.querySelector('.photo-frame');

  if (heroFrame && !isTouchDevice) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const smoothFactor = 0.055;
    const maxTiltDeg = 5.5;
    const maxMovePx = 12;
    const shadowOffset = 22;

    window.addEventListener(
      'mousemove',
      (e) => {
        const rect = heroFrame.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const normX = Math.max(-1, Math.min(1, (e.clientX - centerX) / (window.innerWidth * 0.5)));
        const normY = Math.max(-1, Math.min(1, (e.clientY - centerY) / (window.innerHeight * 0.5)));

        targetX = normX;
        targetY = normY;
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => {
      targetX = 0;
      targetY = 0;
    });

    function animateFrameAndShadow() {
      currentX += (targetX - currentX) * smoothFactor;
      currentY += (targetY - currentY) * smoothFactor;

      const moveX = currentX * maxMovePx;
      const moveY = currentY * maxMovePx;
      const tiltX = -currentY * maxTiltDeg;
      const tiltY = currentX * maxTiltDeg;

      const shadowX = -currentX * shadowOffset;
      const shadowY = 22 - currentY * shadowOffset;
      const shadowBlur = 42 + (Math.abs(currentX) + Math.abs(currentY)) * 10;

      heroFrame.style.setProperty('--frame-x', `${moveX.toFixed(1)}px`);
      heroFrame.style.setProperty('--frame-y', `${moveY.toFixed(1)}px`);
      heroFrame.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
      heroFrame.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`);
      heroFrame.style.setProperty('--shadow-x', `${shadowX.toFixed(1)}px`);
      heroFrame.style.setProperty('--shadow-y', `${shadowY.toFixed(1)}px`);
      heroFrame.style.setProperty('--shadow-blur', `${shadowBlur.toFixed(1)}px`);

      requestAnimationFrame(animateFrameAndShadow);
    }

    animateFrameAndShadow();
  }

  // 5. Modal de visualização em tela cheia (Lightbox) para as fotos da galeria
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = lightbox?.querySelector('.lightbox-close');

  if (lightbox && lightboxImg && lightboxCaption) {
    function openLightbox(imgEl, captionText) {
      lightboxImg.src = imgEl.getAttribute('src');
      lightboxImg.alt = imgEl.getAttribute('alt') || 'Retrato em aquarela ampliado';
      lightboxCaption.textContent = captionText || '';
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      setTimeout(() => {
        if (!lightbox.classList.contains('is-open')) {
          lightboxImg.src = '';
        }
      }, 300);
    }

    document.querySelectorAll('.gallery-item').forEach((item) => {
      const img = item.querySelector('.gallery-card img');
      const expandBtn = item.querySelector('.gallery-expand-btn');
      const caption = item.querySelector('.gallery-caption')?.textContent.trim() || '';

      if (!img) return;

      expandBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        openLightbox(img, caption);
      });

      img.addEventListener('click', () => {
        openLightbox(img, caption);
      });
    });

    lightboxClose?.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
        closeLightbox();
      }
    });
  }
});
