import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage } from './messages.js';

const MAX_HASHTAGS = 5;
const MAX_HASHTAG_LENGTH = 20;
const MAX_COMMENT_LENGTH = 140;

const form = document.querySelector('.img-upload__form');
const overlay = document.querySelector('.img-upload__overlay');
const cancelButton = document.querySelector('#upload-cancel');
const fileInput = document.querySelector('#upload-file');
const hashtagsInput = form.querySelector('.text__hashtags');
const descriptionInput = form.querySelector('.text__description');
const submitButton = form.querySelector('.img-upload__submit');

const pristine = new Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__error'
});

const getHashtags = (value) => value.trim().toLowerCase().split(/\s+/).filter(Boolean);

const isValidHashtags = (value) => {
  if (!value.trim()) {
    return true;
  }
  const hashtags = getHashtags(value);
  if (hashtags.length > MAX_HASHTAGS) {
    return false;
  }
  const unique = new Set(hashtags);
  if (unique.size !== hashtags.length) {
    return false;
  }
  return hashtags.every((tag) => tag.length <= MAX_HASHTAG_LENGTH && tag.startsWith('#'));
};

const getHashtagsErrorMessage = (value) => {
  if (!value.trim()) {
    return '';
  }
  const hashtags = getHashtags(value);
  if (hashtags.length > MAX_HASHTAGS) {
    return `Нельзя указать больше ${MAX_HASHTAGS} хэштегов`;
  }
  const unique = new Set(hashtags);
  if (unique.size !== hashtags.length) {
    return 'Хэштеги не должны повторяться';
  }
  if (hashtags.some((tag) => !tag.startsWith('#'))) {
    return 'Хэштег должен начинаться с #';
  }
  if (hashtags.some((tag) => tag.length > MAX_HASHTAG_LENGTH)) {
    return `Хэштег не может быть длиннее ${MAX_HASHTAG_LENGTH} символов`;
  }
  return '';
};

pristine.addValidator(hashtagsInput, isValidHashtags, getHashtagsErrorMessage);

const isValidComment = (value) => value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(descriptionInput, isValidComment, `Комментарий не может быть длиннее ${MAX_COMMENT_LENGTH} символов`);

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape' && !evt.target.matches('input, textarea')) {
    evt.preventDefault();
    closeForm();
  }
}

function closeForm() {
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  form.reset();
  pristine.reset();
  fileInput.value = '';
  document.removeEventListener('keydown', onDocumentKeydown);
}

function openForm() {
  overlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
}

cancelButton.addEventListener('click', closeForm);

fileInput.addEventListener('change', () => {
  const file = fileInput.files[0];
  if (!file) {
    return;
  }

  const previewImg = document.querySelector('.img-upload__preview img');
  previewImg.src = URL.createObjectURL(file);
  previewImg.style.transform = 'scale(1)';
  previewImg.style.filter = 'none';

  const scaleValue = document.querySelector('.scale__control--value');
  scaleValue.value = '100%';

  const noneRadio = document.querySelector('.effects__radio[value="none"]');
  if (noneRadio) {
    noneRadio.checked = true;
    noneRadio.dispatchEvent(new Event('change', { bubbles: true }));
  }

  openForm();
});


form.addEventListener('submit', (evt) => {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  submitButton.disabled = true;

  sendData(new FormData(form))
    .then(() => {
      closeForm();
      showSuccessMessage();
    })
    .catch(() => {
      showErrorMessage();
    })
    .finally(() => {
      submitButton.disabled = false;
    });
});
