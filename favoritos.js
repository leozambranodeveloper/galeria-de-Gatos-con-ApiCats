const favGallery = document.getElementById('favGallery');

function loadFavorites() {
  const favs = JSON.parse(localStorage.getItem('favs')) || [];

  favGallery.innerHTML = '';

  favs.forEach(cat => {
    const card = document.createElement('div');
    card.className = 'cat-card'; 

    card.innerHTML = `
      <img src="${cat.url}" alt="Gato favorito" class="cat-img">
      <button class="fav-btn remove-fav" data-id="${cat.id}">
        💔
      </button>
    `;

    favGallery.appendChild(card);
  });
}

loadFavorites();

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("remove-fav")) {
    const id = e.target.dataset.id;

    let favs = JSON.parse(localStorage.getItem("favs")) || [];

    favs = favs.filter(cat => cat.id !== id);

    localStorage.setItem("favs", JSON.stringify(favs));

    e.target.closest(".cat-card").remove();
  }
});
