import React from "react";
import assets from "../assets/assets";

const WeatherCard = ({ weather }) => {
  if (!weather) {
    return (
      <p className="text-center text-gray-300 mt-5">
        Search for a city to see the weather
      </p>
    );
  }

  return (
    <div className="flex flex-col items-center text-white mt-8 space-y-4">
      <h2 className="text-4xl font-semibold">{Math.round(weather.main.temp)}°C</h2>
      <h3 className="text-xl font-medium text-gray-200">{weather.name}</h3>

      <div className="flex justify-between items-center w-64 bg-black/40 rounded-xl p-4 mt-4">
        <div className="flex items-center gap-2">
          <img src={assets.humidity} alt="humidity" className="w-6 h-6 invert" />
          <p className="text-sm">
            {weather.main.humidity}%<br />
            <span className="text-gray-400 text-xs">Humidity</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <img src={assets.windspeed} alt="wind" className="w-6 h-6 invert" />
          <p className="text-sm">
            {weather.wind.speed} km/h<br />
            <span className="text-gray-400 text-xs">Wind Speed</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
