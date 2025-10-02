let moviesCounter = 4;
let seriesCounter = 4;
function openAddMovie() {
  document.getElementsByClassName("add_movie")[0].style.display = "block";
}
function closeAddItem() {
  document.getElementsByClassName("close_add_item")[0].parentNode.style.display = "none";
  document.getElementsByClassName("close_add_item")[1].parentNode.style.display = "none";
}
function openAddSeries() {
  document.getElementsByClassName("add_series")[0].style.display = "block";
}

function addMovie() {
  let movieName = document.getElementsByClassName("movie_name")[0].value;
  let moviePoster = "images/" +document.getElementsByClassName("movie_poster")[0].value;
  let htmlIndex = document.getElementsByClassName("block")[0].innerHTML;
  let target = document.getElementsByClassName("movies_row")[0];
  target.innerHTML += target.children[0].innerHTML;
  moviesCounter++;
  target.classList.add("movie" +moviesCounter);
  target.getElementsByTagName("img")[moviesCounter - 1].src = moviePoster;
  target.getElementsByTagName("p")[moviesCounter - 1].innerHTML = movieName;

  document.getElementsByClassName("movie_name")[0].value = "";
  document.getElementsByClassName("movie_poster")[0].value = "";
}
function addSeries() {
  let seriesName = document.getElementsByClassName("series_name")[0].value;
  let seriesPoster = "images/" +document.getElementsByClassName("series_poster")[0].value;
  let htmlIndex = document.getElementsByClassName("block")[0].innerHTML;
  let target = document.getElementsByClassName("series_row")[0];
  target.innerHTML += target.children[0].innerHTML;
  seriesCounter++;
  target.classList.add("series" +seriesCounter);
  target.getElementsByTagName("img")[seriesCounter - 1].src = seriesPoster;
  target.getElementsByTagName("p")[seriesCounter - 1].innerHTML = seriesName;

  document.getElementsByClassName("series_name")[0].value = "";
  document.getElementsByClassName("series_poster")[0].value = "";
}
