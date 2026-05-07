import React from "react";
import NavBar from "./NavBar";

const Header = () => {
  return (
    <header className="flex items-center justify-between py-13 px-10 bg-Navy-850">
      <a href="/" className="text-2xl font-raleway font-bold">
        <img src="/public/logo.svg" alt="Logo" />
      </a>
      <NavBar />
    </header>
  );
};

export default Header;
