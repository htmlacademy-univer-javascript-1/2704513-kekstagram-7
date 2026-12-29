const SUCCESS_TEMPLATE = document.querySelector('#success').content.querySelector('.success');
const ERROR_TEMPLATE = document.querySelector('#error').content.querySelector('.error');

const showMessage = (template) => {
  const messageElement = template.cloneNode(true);
  document.body.appendChild(messageElement);

  const onCloseClick = () => {
    messageElement.remove();
    document.removeEventListener('keydown', onDocumentKeydown);
    document.removeEventListener('click', onDocumentClick);
  };

  function onDocumentKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      onCloseClick();
    }
  }

  function onDocumentClick(evt) {
    if (evt.target === messageElement || evt.target.closest(`.${messageElement.classList[0]}__inner`)) {
      return;
    }
    onCloseClick();
  }

  const closeButton = messageElement.querySelector(`.${messageElement.classList[0]}__button`);
  if (closeButton) {
    closeButton.addEventListener('click', onCloseClick);
  }

  document.addEventListener('keydown', onDocumentKeydown);
  document.addEventListener('click', onDocumentClick);
};

const showSuccessMessage = () => showMessage(SUCCESS_TEMPLATE);
const showErrorMessage = () => showMessage(ERROR_TEMPLATE);

export { showSuccessMessage, showErrorMessage };
