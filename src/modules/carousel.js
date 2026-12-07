const carousel = ({
  section,
  slideSelector,
  prevSelector,
  nextSelector,
  desktopCount,
}) => {
  const root = document.querySelector(section);
  if (!root) return;

  const slides = [...root.querySelectorAll(slideSelector)];
  const prev = root.querySelector(prevSelector);
  const next = root.querySelector(nextSelector);

  if (!slides.length || !prev || !next) return;

  const isDesktop = window.matchMedia('(min-width: 576px)');
  let firstIndex = 0;

  const render = () => {
    const visibleCount = isDesktop.matches ? desktopCount : 1;
    const lastIndex = Math.max(0, slides.length - visibleCount);

    firstIndex = Math.min(firstIndex, lastIndex);

    slides.forEach((slide, index) => {
      slide.hidden = index < firstIndex || index >= firstIndex + visibleCount;
    });

    prev.disabled = firstIndex === 0;
    next.disabled = firstIndex === lastIndex;
  };

  prev.addEventListener('click', () => {
    firstIndex -= 1;
    render();
  });

  next.addEventListener('click', () => {
    firstIndex += 1;
    render();
  });

  isDesktop.addEventListener('change', render);
  render();
};

export default carousel;
