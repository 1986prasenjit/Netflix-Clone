import React, { useEffect, useState } from "react";
import "./TopRatedMovie.css";
import Cards from "../Cards/Cards";

const TopRatedMovie = () => {
  const [popularMovie, setPopularMovie] = useState([]);

  const API_KEY = import.meta.env.VITE_API_KEY;
  const URL = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=2`;

  useEffect(() => {
    async function fetchPopularMovie() {
      try {
        const response = await fetch(URL);
        const data = await response.json();
        setPopularMovie(data.results || []);
      } catch (error) {
        console.error(error);
      }
    }

    fetchPopularMovie();
  }, []);

  return (
    <div className="topRatedMovieContainer">
      <h2>Top Rated Movies</h2>
      <Cards movies={popularMovie} />
    </div>
  );
};

export default TopRatedMovie;
