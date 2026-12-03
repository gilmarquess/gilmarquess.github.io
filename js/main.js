/**
 * Configuração centralizada do WhatsApp e animações sutis de entrada
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Configure aqui o seu número com DDI (55) + DDD (98) + Número
  const WHATSAPP_NUMBER = '5598999999999';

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
    // Fallback para navegadores antigos
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }
});
