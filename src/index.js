import menu from './modules/menu.js';
import modal from './modules/modal.js';
import carousel from './modules/carousel.js';
import countdown from './modules/countdown.js';
import scrollToTop from './modules/scrollToTop.js';
import calc from './modules/calc.js';
import sendForms from './modules/sendForms.js';
import reviews from './modules/reviews.js';

menu();
modal();

carousel({
  section: '#benefits',
  slideSelector: '.benefits__item',
  prevSelector: '.benefits__arrow--left',
  nextSelector: '.benefits__arrow--right',
  desktopCount: 3,
});

carousel({
  section: '#services',
  slideSelector: '.row > .col-lg-6',
  prevSelector: '.services__arrow--left',
  nextSelector: '.services__arrow--right',
  desktopCount: 2,
});

countdown('2027-01-01T00:00:00+03:00');
scrollToTop();
calc();
sendForms(import.meta.env.VITE_FORM_URL);
reviews();
