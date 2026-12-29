import { MESSAGES, NAMES } from './data.js';
import { getRandomNumber, getRandomElement } from './util.js';

// Функция для генерации одного комментария
let commentId = 1;
const createComment = function () {
  const comment = {
    id: commentId++,
    avatar: `img/avatar-${getRandomNumber(1, 6)}.svg`,
    message: getRandomElement(MESSAGES),
    name: getRandomElement(NAMES)
  };

  // С вероятностью 50% добавляем второе сообщение
  if (Math.random() > 0.5) {
    comment.message += ` ${getRandomElement(MESSAGES)}`;
  }

  return comment;
};

// Функция для генерации массива комментариев
const createComments = function () {
  const commentsCount = getRandomNumber(0, 30);
  const comments = [];

  for (let i = 0; i < commentsCount; i++) {
    comments.push(createComment());
  }

  return comments;
};

// Функция для генерации одной фотографии
const createPhoto = function (id, description) {
  return {
    id: id,
    url: `photos/${id}.jpg`,
    description: description,
    likes: getRandomNumber(15, 200),
    comments: createComments()
  };
};

// Функция для генерации массива из 25 фотографий
const createPhotos = function (descriptions) {
  const photosArray = [];

  for (let i = 1; i <= 25; i++) {
    photosArray.push(createPhoto(i, descriptions[i - 1]));
  }

  return photosArray;
};

export { createPhotos };
