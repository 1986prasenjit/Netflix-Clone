import React from "react";
import "./Cards.css";

const Cards = ({ movies }) => {
  return (
    <>
      <div className="cardsContainer">
        {movies?.map((item) => (
          <div key={item.id} className="movieBannerImgCont">
            <img
              src={`https://image.tmdb.org/t/p/w342/${item.poster_path}`}
              alt={item.title}
              className="movieBannerImg"
            />
          </div>
        ))}
      </div>
    </>
  );
};

export default Cards;
