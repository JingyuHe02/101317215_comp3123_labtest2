import React, { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

const API_BASE_URL = "https://api.openweathermap.org/data/2.5/weather";
// IMPORTANT:
// Create a .env file in the project root with:
// REACT_APP_WEATHER_API_KEY=your_real_api_key_here
// or replace process.env.REACT_APP_WEATHER_API_KEY with your key directly.
const API_KEY = process.env.REACT_APP_WEATHER_API_KEY || "YOUR_API_KEY_HERE";

function App() {
  const [city, setCity] = useState("Toronto");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (targetCity) => {
    if (!targetCity) return;

    try {
      setLoading(true);
      setError("");
      const url = `${API_BASE_URL}?q=${encodeURIComponent(
        targetCity
      )}&appid=${API_KEY}&units=metric`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("City not found. Please try again.");
      }

      const data = await response.json();
      setWeather(data);
      setCity(data.name);
    } catch (err) {
      console.error(err);
      setWeather(null);
      setError(err.message || "Failed to fetch weather. Please try again.");
    } finally {
      setLoading(false);
    }
  };

 useEffect(() => {
  // Fetch default city on first load
  fetchWeather(city);
}, []);


  const handleSearch = (newCity) => {
    fetchWeather(newCity);
  };

  return (
    <div className="app">
      <div className="app-container">
        <h1 className="app-title">Weather Now</h1>
        <p className="subtitle">Search for any city to see the current weather.</p>

        <SearchBar defaultCity={city} onSearch={handleSearch} />

        {loading && <p className="info-text">Loading weather data...</p>}
        {error && <p className="error-text">{error}</p>}

        {!loading && !error && weather && <WeatherCard data={weather} />}

        <p className="footer-text">
          Data from{" "}
          <a
            href="https://openweathermap.org/"
            target="_blank"
            rel="noreferrer"
          >
            OpenWeatherMap
          </a>
        </p>
      </div>
    </div>
  );
}

export default App;
