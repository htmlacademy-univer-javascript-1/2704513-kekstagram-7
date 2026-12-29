import { getData } from './api.js';
import { renderPhotos } from './render.js';
import { openBigPicture, onDocumentKeydown } from './big-picture.js';
import { showFilters } from './filter.js';

const picturesContainer = document.querySelector('.pictures');

getData()
  .then((photos) => {
    renderPhotos(photos);
    showFilters(photos);

    picturesContainer.addEventListener('click', (evt) => {
      const pictureElement = evt.target.closest('.picture');
      if (pictureElement) {
        evt.preventDefault();
        const photoId = Number(pictureElement.dataset.photoId);
        const photo = photos.find((p) => p.id === photoId);
        if (photo) {
          openBigPicture(photo);
          document.addEventListener('keydown', onDocumentKeydown);
        }
      }
    });
  })
  .catch(() => {
    const errorTemplate = document.querySelector('#data-error').content.querySelector('.data-error');
    const errorElement = errorTemplate.cloneNode(true);
    document.body.appendChild(errorElement);
    setTimeout(() => errorElement.remove(), 5000);
  });
