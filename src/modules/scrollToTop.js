const scrollToTop = () => {
  const button = document.querySelector('.smooth-scroll');
  const firstSection = document.querySelector('#offer');

  if (!button || !firstSection) return;

  const updateButton = () => {
    button.hidden = firstSection.getBoundingClientRect().bottom > 0;
  };

  button.addEventListener('click', () => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'instant' : 'smooth',
    });
  });

  window.addEventListener('scroll', updateButton, { passive: true });
  window.addEventListener('resize', updateButton);
  updateButton();
};

export default scrollToTop;
