const PICTURES_CONTAINER = document.querySelector('.pictures');
const PICTURE_TEMPLATE = document.querySelector('#picture').content.querySelector('.picture');

const renderPhotos = function (photos) {
  const fragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    const pictureElement = PICTURE_TEMPLATE.cloneNode(true);
    const img = pictureElement.querySelector('.picture__img');

    img.src = photo.url;
    img.alt = photo.description;
    pictureElement.querySelector('.picture__likes').textContent = photo.likes;
    pictureElement.querySelector('.picture__comments').textContent = photo.comments.length;

    fragment.appendChild(pictureElement);
  });

  PICTURES_CONTAINER.appendChild(fragment);
};

export { renderPhotos };
