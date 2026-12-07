import commentsUrl from '../../comments.json?url';
import face4 from '../../images/users/face4.png';
import face5 from '../../images/users/face5.png';
import face6 from '../../images/users/face6.png';

const avatars = new Map([
  ['face4.png', face4],
  ['face5.png', face5],
  ['face6.png', face6],
]);

const reviews = async () => {
  const container = document.querySelector('#reviews .comments-container');
  if (!container) return;

  const templates = [...container.children].slice(0, 3);
  if (!templates.length) return;

  const status = document.createElement('p');
  status.className = 'reviews-loading';
  status.setAttribute('role', 'status');
  status.textContent = 'Загружаем отзывы…';
  container.replaceChildren(status);

  try {
    const response = await fetch(commentsUrl);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const { comments } = await response.json();
    if (!Array.isArray(comments) || comments.length === 0) {
      throw new Error('Нет отзывов');
    }

    let firstIndex = 0;

    const render = () => {
      const cards = templates
        .slice(0, comments.length)
        .map((template, position) => {
          const { author, comment, image } =
            comments[(firstIndex + position) % comments.length];

          const card = template.cloneNode(true);
          const authorField = card.querySelector('.review-inner .text-normal');
          const avatar = card.querySelector('.review-user img');
          const avatarUrl = avatars.get(image);

          authorField.textContent = author;
          authorField.nextElementSibling.textContent = comment;

          if (avatarUrl) {
            avatar.src = avatarUrl;
          } else {
            const placeholder = document.createElement('span');
            placeholder.className = 'review-avatar-placeholder';
            placeholder.textContent = author.trim().charAt(0).toUpperCase();
            placeholder.setAttribute('aria-hidden', 'true');
            avatar.replaceWith(placeholder);
          }

          return card;
        });

      container.replaceChildren(...cards);
    };

    render();

    if (comments.length > templates.length) {
      setInterval(() => {
        firstIndex = (firstIndex + 1) % comments.length;
        render();
      }, 20000);
    }
  } catch {
    status.classList.remove('reviews-loading');
    status.textContent = 'Не удалось загрузить свежие отзывы.';
    container.replaceChildren(status, ...templates);
  }
};

export default reviews;
