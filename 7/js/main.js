import { DESCRIPTIONS } from './data.js';
import { createPhotos } from './generate.js';
import { renderPhotos } from './render.js';

const photos = createPhotos(DESCRIPTIONS);

window.photos = photos;
renderPhotos(photos);
