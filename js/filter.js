import { debounce } from './util.js';
import { clearPhotos, renderPhotos } from './render.js';

const RANDOM_PHOTOS_COUNT = 10;
const DEBOUNCE_DELAY = 500;

const FilterType = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed'
};

const filtersContainer = document.querySelector('.img-filters');
const filtersForm = document.querySelector('.img-filters__form');

let currentPhotos = [];

const getRandomPhotos = (photos) => {
  const shuffled = [...photos].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, RANDOM_PHOTOS_COUNT);
};

const getDiscussedPhotos = (photos) => [...photos].sort((a, b) => b.comments.length - a.comments.length);

const getFilteredPhotos = (filterType) => {
  switch (filterType) {
    case FilterType.RANDOM:
      return getRandomPhotos(currentPhotos);
    case FilterType.DISCUSSED:
      return getDiscussedPhotos(currentPhotos);
    default:
      return currentPhotos;
  }
};

const onFilterClick = debounce((evt) => {
  const target = evt.target.closest('.img-filters__button');
  if (!target) {
    return;
  }

  const activeButton = filtersForm.querySelector('.img-filters__button--active');
  if (activeButton) {
    activeButton.classList.remove('img-filters__button--active');
  }
  target.classList.add('img-filters__button--active');

  const filteredPhotos = getFilteredPhotos(target.id);
  clearPhotos();
  renderPhotos(filteredPhotos);
}, DEBOUNCE_DELAY);

filtersForm.addEventListener('click', onFilterClick);

const showFilters = (photos) => {
  currentPhotos = photos;
  filtersContainer.classList.remove('img-filters--inactive');
};

export { showFilters };
