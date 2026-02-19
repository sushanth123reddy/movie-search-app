const API_KEY = "YOUR_API_KEY"; // Replace this

async function searchMovie() {
    const movieName = document.getElementById("movieInput").value;

    if (movieName === "") {
        alert("Please enter a movie name");
        return;
    }

    const response = await fetch(
        `https://www.omdbapi.com/?s=${movieName}&apikey=${API_KEY}`
    );

    const data = await response.json();

    const moviesDiv = document.getElementById("movies");
    moviesDiv.innerHTML = "";

    if (data.Response === "False") {
        moviesDiv.innerHTML = "<p>No movies found!</p>";
        return;
    }

    data.Search.forEach(movie => {
        const card = document.createElement("div");
        card.className = "movie-card";

        card.innerHTML = `
            <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450"}">
            <h3>${movie.Title}</h3>
            <p>Year: ${movie.Year}</p>
        `;

        moviesDiv.appendChild(card);
    });
}
