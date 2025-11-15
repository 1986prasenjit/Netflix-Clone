import React from "react";
import "./Header.css";
import navIcon from "../../assets/navIcon.jpeg";
import { Bell, ChevronDown, Gift, Search } from "lucide-react";

const Header = () => {
  return (
    <>
      <header className="headerContainer">
        <div className="headerLeft">
          <h1 className="headerLogo">NETFLIX</h1>
          <nav className="navBar">
            <ul>
              <li className="liText">
                <span>Ana</span>
                <span>Sayfa</span>
              </li>
              <li>Diziler</li>
              <li>Filmler</li>
              <li className="liText">
                <span>Yeni</span>
                <span>Ve</span>
                <span>Populer</span>
              </li>
              <li>Listem</li>
            </ul>
          </nav>
        </div>
        <div className="headerRight">
          <div className="headerRightContents">
            <Search />
            <h2 className="navRightText">AMIT</h2>
            <Gift />
            <Bell />
            <img src={navIcon} alt="Nav Bar Icon" />
            <ChevronDown />
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
