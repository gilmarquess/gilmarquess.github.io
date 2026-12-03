/**
 * Configuração centralizada do WhatsApp, animações de rolagem
 * e cursor artístico com atraso suave (inércia)
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Configure aqui o seu número com DDI (55) + DDD (98) + Número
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

      // Calcula o progresso da seção enquanto ela passa pela tela (-1 a 1)
      const totalTravel = windowHeight + rect.height;
      const progress = (windowHeight - rect.top) / totalTravel;
      const clamped = Math.max(0, Math.min(1, progress));

      // Deslocamento vertical suave em pixels (ex.: -48px a +48px)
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

    // Quanto menor o valor (ex.: 0.065), mais lento e "pesado"/artístico é o atraso
    const delayFactor = 0.065;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.classList.add('is-active');
    });

    document.addEventListener('mouseleave', () => {
      cursorDot.classList.remove('is-active');
    });

    // Expande sutilmente o cursor ao passar sobre botões e links
    const interactiveEls = document.querySelectorAll('a, button, .photo-frame, .info-card, .guide-box');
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
});