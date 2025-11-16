import React from "react";
import "./Hero.css";
import heroImg from "../../assets/heroImg.jpeg";

const Hero = () => {
  return (
    <>
      <div className="heroContainer">
        <img
          src={heroImg}
          alt="This is my Hero Section Img"
          className="heroImg"
        />
        <div className="heroText">
          <span>YANIMDA</span>
          <span>KAL</span>
          <span>Turkiye'de Bugun 4 Numara</span>
          <span>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. <br />{" "}
            Aperiam vitae porro a facere exercitationem! Odit modi <br />
            dolore sed libero, dolorem placeat consectetur, natus
            <br />
            suscipit, autem similique eligendi exercitationem voluptate
            <br />
            officiis.
          </span>
        </div>
      </div>
    </>
  );
};

export default Hero;
