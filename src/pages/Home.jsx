import React, { useState } from "react";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import { getWeather } from "../services/WeatherApi";

const Home = () => {
  const [weatherData, setWeatherData] = useState(null);

  const handleSearch = async (city) => {
    const data = await getWeather(city);
    setWeatherData(data);
  };

  return (
    <div className="home-container h-[600px] bg-blue-950 w-[35%] rounded-3xl m-auto p-5 mt-4">
      <SearchBar onSearch={handleSearch} />
      <WeatherCard weather={weatherData} />
    </div>
  );
};

export default Home;
