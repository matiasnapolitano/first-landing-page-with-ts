import React from "react";

const NavBar = () => {
  return (
    <nav>
      <ul className="flex gap-6">
        <li>
          <a href="#" className="hover:text-Cyan-500  ">
            Features
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-Cyan-500 ">
            Team
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-Cyan-500 ">
            Sign In
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default NavBar;
