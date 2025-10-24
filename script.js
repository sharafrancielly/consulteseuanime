
const searchBtn = document.getElementById('searchBtn');
const animeInput = document.getElementById('animeInput');
const animeInfo = document.getElementById('animeInfo');

searchBtn.addEventListener('click', async () => {
  const query = animeInput.value.trim();
  if (!query) {
    alert('Digite o nome de um anime!');
    return;
  }

  animeInfo.innerHTML = '🔍 Buscando...';

  try {
    const response = await fetch(`https://api.jikan.moe/v4/anime?q=${encodeURIComponent(query)}&limit=1`);
    const data = await response.json();

    const anime = data.data[0];
    if (!anime) {
      animeInfo.innerHTML = 'Nenhum anime encontrado.';
      return;
    }

    animeInfo.innerHTML = `
      <img src="${anime.images.jpg.image_url}" alt="${anime.title}" width="150">
      <h2>${anime.title}</h2>
      <p><strong>Episódios:</strong> ${anime.episodes || 'N/A'}</p>
      <p><strong>Score:</strong> ${anime.score || 'N/A'}</p>
      <p>${anime.synopsis ? anime.synopsis.substring(0, 300) + '...' : 'Sem sinopse disponível.'}</p>
    `;
  } catch (error) {
    console.error(error);
    animeInfo.innerHTML = 'Erro ao buscar o anime.';
  }
});
