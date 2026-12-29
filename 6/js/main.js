import { DESCRIPTIONS } from './data.js';
import { createPhotos } from './generate.js';

// Генерируем массив фотографий
const photos = createPhotos(DESCRIPTIONS);

window.photos = photos;
