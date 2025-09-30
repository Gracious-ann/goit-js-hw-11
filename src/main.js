import { getImagesByQuery } from './js/pixabay-api';

import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
} from './js/render-functions';

// Описаний у документації
import iziToast from 'izitoast';
// Додатковий імпорт стилів
import 'izitoast/dist/css/iziToast.min.css';

const form = document.querySelector('.form');
const input = document.querySelector('input');

form.addEventListener('submit', formSubmit);
let q;

function formSubmit(event) {
  event.preventDefault();
  showLoader();
  q = event.target.elements['search-text'].value.toLowerCase().trim();

  if (q === '') {
    alert('Please fill in all required fields');
  } else {
    getImagesByQuery(q)
      .then(res => {
        if (res.data.hits.length === 0) {
          hideLoader();
          clearGallery();
          input.value = '';
          iziToast.error({
            // title: 'X',
            message: `Sorry, there are no images matching your search query. Please try again!`,
            // color: 'red',
          });
        } else {
          hideLoader();
          createGallery(res.data.hits);
          input.value = '';
        }
        // console.log(res.data);
      })
      .catch(console.error());
  }
}
