import { DESCRIPTIONS } from './data.js';
import { createPhotos } from './generate.js';
import { renderPhotos } from './render.js';
import { openBigPicture, onDocumentKeydown } from './big-picture.js';

const photos = createPhotos(DESCRIPTIONS);

window.photos = photos;
renderPhotos(photos);

const picturesContainer = document.querySelector('.pictures');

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
