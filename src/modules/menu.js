const menu = () => {
  const buttons = document.querySelectorAll('.navbar-toggle[data-target]');
  const mobile = window.matchMedia('(max-width: 992px)');

  buttons.forEach((button) => {
    const panelId = button.dataset.target.slice(1);
    const panel = document.getElementById(panelId);
    const navbar = button.closest('nav');

    if (!panel || !navbar) return;

    const setOpen = (isOpen) => {
      panel.classList.toggle('in', isOpen);
      button.classList.toggle('collapsed', !isOpen);
      button.setAttribute('aria-expanded', String(isOpen));
    };

    button.setAttribute('aria-controls', panelId);
    setOpen(false);

    button.addEventListener('click', () => {
      setOpen(!panel.classList.contains('in'));
    });

    panel.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });

    navbar.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && panel.classList.contains('in')) {
        setOpen(false);
        button.focus();
      }
    });

    mobile.addEventListener('change', () => setOpen(false));
  });
};

export default menu;
