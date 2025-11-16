import React from "react";
import Header from "../components/Header/Header";
import Hero from "../components/Hero/Hero";
import NetflixPopular from "../components/NetflixPopular/NetflixPopular";
import TopRatedMovie from "../components/TopRatedMovie/TopRatedMovie";

const Home = () => {
  return (
    <>
      <Header />
      <Hero />
      <NetflixPopular />
      <TopRatedMovie />
    </>
  );
};

export default Home;
