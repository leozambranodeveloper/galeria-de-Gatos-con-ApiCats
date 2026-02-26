import { getCats } from './api.js';

const gallery = document.getElementById('gallery');
const btnMore = document.getElementById('btnMas');

function loadCats() {
  getCats().then(cats => {
    cats.forEach(cat => {
      const card = document.createElement('div');
      card.className = 'card';

      card.innerHTML = `
        <img src="${cat.url}" alt="Gato">
        <button class="fav-btn" data-id="${cat.id}" data-url="${cat.url}">
        ❤️
        </button>
      `;

      gallery.appendChild(card);
    });
  });
}

function addToFavorites(id, url) {
  const favs = JSON.parse(localStorage.getItem('favs')) || [];
  favs.push({ id, url });
  localStorage.setItem('favs', JSON.stringify(favs));
}

gallery.addEventListener('click', e => {
  if (e.target.classList.contains('fav-btn')) {
    const id = e.target.dataset.id;
    const url = e.target.dataset.url;
    addToFavorites(id, url);
  }
});

btnMore.addEventListener('click', loadCats);

loadCats();
