const modal = () => {
  const overlay = document.querySelector('.overlay');
  const headerModal = document.querySelector('.header-modal');
  const servicesModal = document.querySelector('.services-modal');

  if (!overlay || !headerModal || !servicesModal) return;

  const subjectInput = servicesModal.querySelector('input[name="subject"]');
  let activeModal = null;

  const closeModal = () => {
    if (!activeModal) return;

    activeModal.style.display = '';
    overlay.style.display = '';
    activeModal = null;
  };

  document.addEventListener('click', (event) => {
    if (event.target.closest('.header-modal__close, .services-modal__close')) {
      closeModal();
      return;
    }

    const trigger = event.target.closest(
      'a[href="#callback"], a[href="#application"]',
    );

    if (!trigger) return;

    event.preventDefault();
    closeModal();

    activeModal = trigger.hash === '#callback' ? headerModal : servicesModal;

    if (activeModal === servicesModal && subjectInput) {
      subjectInput.value = trigger.dataset.subject ?? subjectInput.defaultValue;
    }

    activeModal.style.display = 'block';
    overlay.style.display = 'block';
  });
};

export default modal;
