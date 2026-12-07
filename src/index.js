import modal from './modules/modal.js';
import carousel from './modules/carousel.js';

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
