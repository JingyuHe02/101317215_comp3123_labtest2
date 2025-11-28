import React from "react";

function WeatherCard({ data }) {
  const { name, sys, main, weather, wind } = data;
  const weatherInfo = weather && weather[0];
  const iconUrl = weatherInfo
    ? `https://openweathermap.org/img/wn/${weatherInfo.icon}@2x.png`
    : "";

  return (
    <div className="weather-card">
      <div className="weather-header">
        <h2 className="city-name">
          {name}, {sys?.country}
        </h2>
        <p className="description">
          {weatherInfo?.main} - {weatherInfo?.description}
        </p>
      </div>

      <div className="weather-main">
        <div className="temperature-section">
          <span className="temperature">{Math.round(main.temp)}°C</span>
          <p className="feels-like">
            Feels like {Math.round(main.feels_like)}°C
          </p>
        </div>

        {iconUrl && (
          <div className="icon-section">
            <img src={iconUrl} alt={weatherInfo?.description} />
          </div>
        )}
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <span className="label">Min</span>
          <span>{Math.round(main.temp_min)}°C</span>
        </div>
        <div className="detail-item">
          <span className="label">Max</span>
          <span>{Math.round(main.temp_max)}°C</span>
        </div>
        <div className="detail-item">
          <span className="label">Humidity</span>
          <span>{main.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="label">Pressure</span>
          <span>{main.pressure} hPa</span>
        </div>
        <div className="detail-item">
          <span className="label">Wind</span>
          <span>{wind.speed} m/s</span>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
