const API_KEY = "631ff27"; 
const landing = document.getElementById("landing");
const searchSection = document.getElementById("search-section");
const detailsSection = document.getElementById("details-section");
const movieList = document.getElementById("movie-list");
const movieDetails = document.getElementById("movie-details");

document.getElementById("start-btn").addEventListener("click", () => {
  landing.classList.add("hidden");
  searchSection.classList.remove("hidden");
});

document.getElementById("search-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const query = document.getElementById("search-input").value.trim();
  if (!query) return;
  fetchMovies(query);
});

async function fetchMovies(query) {
  const res = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`);
  const data = await res.json();

  if (data.Response === "True") {
    displayMovies(data.Search);
  } else {
    movieList.innerHTML = `<p>No results found.</p>`;
  }
}

function displayMovies(movies) {
  movieList.innerHTML = "";
  movies.forEach((movie) => {
    const div = document.createElement("div");
    div.classList.add("movie");
    div.innerHTML = `
      <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450"}" alt="${movie.Title}">
      <h3>${movie.Title}</h3>
      <p>${movie.Year}</p>
    `;
    div.addEventListener("click", () => showMovieDetails(movie.imdbID));
    movieList.appendChild(div);
  });
}

async function showMovieDetails(id) {
  const res = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`);
  const movie = await res.json();

  movieDetails.innerHTML = `
    <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450"}" alt="${movie.Title}">
    <h2>${movie.Title}</h2>
    <p><strong>Year:</strong> ${movie.Year}</p>
    <p><strong>Genre:</strong> ${movie.Genre}</p>
    <p><strong>Director:</strong> ${movie.Director}</p>
    <p><strong>Actors:</strong> ${movie.Actors}</p>
    <p><strong>Plot:</strong> ${movie.Plot}</p>
  `;

  searchSection.classList.add("hidden");
  detailsSection.classList.remove("hidden");
}

document.getElementById("back-btn").addEventListener("click", () => {
  detailsSection.classList.add("hidden");
  searchSection.classList.remove("hidden");
});
