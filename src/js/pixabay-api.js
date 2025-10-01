import axios from 'axios';

export function getImagesByQuery(query) {
  const API_KEY = '52541066-61f39c635ccb9e2a2a197a680';

  return axios('https://pixabay.com/api/', {
    params: {
      key: API_KEY,
      q: query,
      image_type: 'photo',
      orientation: 'horizontal',
      safesearch: 'true',
    },
  })
    .then(res => {
      return res.data.hits;
    })
    .catch(error => {
      console.error(error);
      throw error;
    });
}
