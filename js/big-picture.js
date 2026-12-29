const BIG_PICTURE = document.querySelector('.big-picture');
const BIG_PICTURE_IMG = BIG_PICTURE.querySelector('.big-picture__img img');
const LIKES_COUNT = BIG_PICTURE.querySelector('.likes-count');
const COMMENTS_COUNT = BIG_PICTURE.querySelector('.comments-count');
const SOCIAL_CAPTION = BIG_PICTURE.querySelector('.social__caption');
const SOCIAL_COMMENTS = BIG_PICTURE.querySelector('.social__comments');
const COMMENT_COUNT_BLOCK = BIG_PICTURE.querySelector('.social__comment-count');
const COMMENTS_LOADER = BIG_PICTURE.querySelector('.comments-loader');
const CLOSE_BUTTON = BIG_PICTURE.querySelector('.big-picture__cancel');

const COMMENT_TEMPLATE = document.querySelector('.social__comment');

const COMMENTS_PER_PAGE = 5;
let currentComments = [];
let shownCommentsCount = 0;

const renderComments = () => {
  const fragment = document.createDocumentFragment();
  const nextComments = currentComments.slice(shownCommentsCount, shownCommentsCount + COMMENTS_PER_PAGE);

  nextComments.forEach((comment) => {
    const commentElement = COMMENT_TEMPLATE.cloneNode(true);
    const img = commentElement.querySelector('.social__picture');

    img.src = comment.avatar;
    img.alt = comment.name;
    commentElement.querySelector('.social__text').textContent = comment.message;

    fragment.appendChild(commentElement);
  });

  SOCIAL_COMMENTS.appendChild(fragment);
  shownCommentsCount += nextComments.length;

  COMMENT_COUNT_BLOCK.textContent = `${shownCommentsCount} из ${currentComments.length} комментариев`;

  if (shownCommentsCount >= currentComments.length) {
    COMMENTS_LOADER.classList.add('hidden');
  } else {
    COMMENTS_LOADER.classList.remove('hidden');
  }
};

const openBigPicture = (photo) => {
  BIG_PICTURE_IMG.src = photo.url;
  BIG_PICTURE_IMG.alt = photo.description;
  LIKES_COUNT.textContent = photo.likes;
  COMMENTS_COUNT.textContent = photo.comments.length;
  SOCIAL_CAPTION.textContent = photo.description;

  currentComments = photo.comments.slice();
  shownCommentsCount = 0;
  SOCIAL_COMMENTS.innerHTML = '';

  renderComments();

  BIG_PICTURE.classList.remove('hidden');
  document.body.classList.add('modal-open');
};

const closeBigPicture = () => {
  BIG_PICTURE.classList.add('hidden');
  document.body.classList.remove('modal-open');
};

const onDocumentKeydown = (evt) => {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeBigPicture();
    document.removeEventListener('keydown', onDocumentKeydown);
  }
};

const onBigPictureCloseClick = () => {
  closeBigPicture();
  document.removeEventListener('keydown', onDocumentKeydown);
};

const onCommentsLoaderClick = () => {
  renderComments();
};

CLOSE_BUTTON.addEventListener('click', onBigPictureCloseClick);
COMMENTS_LOADER.addEventListener('click', onCommentsLoaderClick);

export { openBigPicture, closeBigPicture, onDocumentKeydown };
