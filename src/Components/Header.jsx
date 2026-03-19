import { Rainbow, Search } from "lucide-react";
import React from "react";

const Header = () => {
  return (
    <>
      <div className="navbar bg-base-100 items-center justify-center gap-3">
        <a className="text-5xl font-bold flex">
          City <Rainbow />
          Weather
        </a>
        <p>by Prachir</p>
      </div>
    </>
  );
};

export default Header;
