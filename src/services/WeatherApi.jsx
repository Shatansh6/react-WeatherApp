import axios from "axios";
const apiKey = "7a776b6c8c5161dd4d9f1ffdea1c7e4b";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather";

export const getWeather = async (city) => {
  try {
    const response = await axios.get(apiUrl, {
      params: {
        q: city,
        units: "metric",
        appid: apiKey,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching weather:", error);
    return null;
  }
};
