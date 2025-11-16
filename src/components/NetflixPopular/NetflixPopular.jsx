import React, { useEffect, useState } from "react";
import "./netflixPopular.css";
import Cards from "../Cards/Cards";

const NetflixPopular = () => {
  const [popularMovie, setPopularMovie] = useState([]);

  const API_KEY = import.meta.env.VITE_API_KEY;
  const URL = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=1`;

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
    <div className="netflixPopularContainer">
      <h2>Netflix Popular</h2>
      <Cards movies={popularMovie} />
    </div>
  );
};

export default NetflixPopular;
