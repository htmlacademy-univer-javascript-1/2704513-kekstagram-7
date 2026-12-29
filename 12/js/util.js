// Функция для получения случайного числа от min до max включительно
const getRandomNumber = function (min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Функция для получения случайного элемента массива
const getRandomElement = function (array) {
  return array[Math.floor(Math.random() * array.length)];
};

export { getRandomNumber, getRandomElement };
