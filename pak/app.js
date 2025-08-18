async function fetchMovies(query="") {
  const res = await fetch(`/api/search?query=${query}`);
  const data = await res.json();
  const container = document.getElementById("movies");
  container.innerHTML = "";
  data.results.forEach(movie => {
    const div = document.createElement("div");
    div.innerHTML = `<img src="${movie.image}" alt="${movie.title}" style="width:100%"><p>${movie.title}</p>`;
    container.appendChild(div);
  });
}

document.getElementById("search").addEventListener("input", e => {
  fetchMovies(e.target.value);
});

fetchMovies();