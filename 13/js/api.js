const BASE_URL = 'https://31.javascript.htmlacademy.pro/kekstagram';

const getData = () => fetch(`${BASE_URL}/data`)
  .then((response) => {
    if (!response.ok) {
      throw new Error('Ошибка загрузки данных');
    }
    return response.json();
  })
  .catch((err) => {
    throw new Error(err.message);
  });

const sendData = (body) => fetch(`${BASE_URL}/`, {
  method: 'POST',
  body
})
  .then((response) => {
    if (!response.ok) {
      throw new Error('Ошибка отправки данных');
    }
    return response.json();
  })
  .catch((err) => {
    throw new Error(err.message);
  });

export { getData, sendData };
