const SCALE_MIN = 25;
const SCALE_MAX = 100;
const SCALE_STEP = 25;

const imgUploadPreview = document.querySelector('.img-upload__preview img');
const scaleControlValue = document.querySelector('.scale__control--value');
const scaleControlSmaller = document.querySelector('.scale__control--smaller');
const scaleControlBigger = document.querySelector('.scale__control--bigger');

const effectLevelSlider = document.querySelector('.effect-level__slider');
const effectLevelValue = document.querySelector('.effect-level__value');
const effectLevelContainer = document.querySelector('.effect-level');
const effectsList = document.querySelector('.effects__list');

const DEFAULT_EFFECT = 'none';
const EFFECTS = {
  none: { filter: 'none', min: 0, max: 100, step: 1 },
  chrome: { filter: (value) => `grayscale(${value})`, min: 0, max: 1, step: 0.1 },
  sepia: { filter: (value) => `sepia(${value})`, min: 0, max: 1, step: 0.1 },
  marvin: { filter: (value) => `invert(${value}%)`, min: 0, max: 100, step: 1 },
  phobos: { filter: (value) => `blur(${value}px)`, min: 0, max: 3, step: 0.1 },
  heat: { filter: (value) => `brightness(${value})`, min: 1, max: 3, step: 0.1 }
};

let currentEffect = DEFAULT_EFFECT;

// Масштаб
const updateScale = (value) => {
  const clampedValue = Math.max(SCALE_MIN, Math.min(SCALE_MAX, value));
  scaleControlValue.value = `${clampedValue}%`;
  imgUploadPreview.style.transform = `scale(${clampedValue / 100})`;
};

scaleControlSmaller.addEventListener('click', () => {
  const currentValue = parseInt(scaleControlValue.value, 10);
  updateScale(currentValue - SCALE_STEP);
});

scaleControlBigger.addEventListener('click', () => {
  const currentValue = parseInt(scaleControlValue.value, 10);
  updateScale(currentValue + SCALE_STEP);
});

// Эффекты (объявлено до initSlider, т.к. используется внутри)
const applyEffect = (value) => {
  const effect = EFFECTS[currentEffect];
  if (currentEffect === 'none') {
    imgUploadPreview.style.filter = 'none';
    effectLevelValue.value = '';
    return;
  }
  const filterValue = effect.filter(value);
  imgUploadPreview.style.filter = filterValue;
  effectLevelValue.value = value;
};

const initSlider = () => {
  noUiSlider.create(effectLevelSlider, {
    range: { min: 0, max: 100 },
    start: 100,
    step: 1,
    connect: 'lower'
  });

  effectLevelSlider.noUiSlider.on('update', () => {
    const value = effectLevelSlider.noUiSlider.get();
    applyEffect(value);
  });
};

const updateSliderForEffect = () => {
  const effect = EFFECTS[currentEffect];
  effectLevelSlider.noUiSlider.updateOptions({
    range: { min: effect.min, max: effect.max },
    step: effect.step,
    start: effect.max
  });

  if (currentEffect === 'none') {
    effectLevelContainer.classList.add('hidden');
    imgUploadPreview.style.filter = 'none';
    effectLevelValue.value = '';
  } else {
    effectLevelContainer.classList.remove('hidden');
  }
};

effectsList.addEventListener('change', (evt) => {
  if (evt.target.classList.contains('effects__radio')) {
    currentEffect = evt.target.value;
    updateSliderForEffect();
  }
});

// Инициализация
initSlider();
updateSliderForEffect();
updateScale(SCALE_MAX);
