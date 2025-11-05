import React, { useState } from "react";
import assets from "../assets/assets";

const SearchBar = ({ onSearch }) => {
  const [city, setCity] = useState("");

  const handleClick = () => {
    if (city.trim()) {
      onSearch(city);
    }
  };

  return (
    <div className="flex justify-center items-center gap-2 mt-5">
      <input
        type="text"
        placeholder="Enter city name"
        className="w-64 md:w-80 px-4 py-2 rounded-full bg-black/70 text-white placeholder-gray-400 outline-none"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button
        type="button"
        className="bg-black/80 p-2 rounded-full hover:bg-black transition duration-200"
        onClick={handleClick}
      >
        <img src={assets.search} alt="search" className="w-5 h-5 invert" />
      </button>
    </div>
  );
};

export default SearchBar;
