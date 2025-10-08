import React, { useState, useEffect } from "react";
import "./Weather.css";

import search_icon from "../assets/search.png";
import clear_icon from "../assets/clear.png";
import cloud_icon from "../assets/cloud.png";
import drizzle_icon from "../assets/drizzle.png";
import rain_icon from "../assets/rain.png";
import snow_icon from "../assets/snow.png";
import wind_icon from "../assets/wind.png";
import humidity_icon from "../assets/humidity.png";

const Weather = () => {
  const [city, setCity] = useState("Hà Nội");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const apiKey = import.meta.env.VITE_APP_ID;

  const getWeather = async (cityName) => {
    if (!cityName) return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          cityName
        )}&appid=${apiKey}&units=metric&lang=vi`
      );
      const json = await res.json();
      if (json.cod !== 200) throw new Error("error");
      setData({
        name: `${json.name}`,
        temp: json.main.temp,
        humidity: json.main.humidity,
        wind: json.wind.speed,
        condition: json.weather[0].main,
      });
      setError("");
    } catch {
      setError("error");
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getWeather(city);
  }, []);

  const getIcon = (condition) => {
    switch (condition) {
      case "Clouds":
        return cloud_icon;
      case "Rain":
        return rain_icon;
      case "Drizzle":
        return drizzle_icon;
      case "Snow":
        return snow_icon;
      default:
        return clear_icon;
    }
  };

  return (
    <div className="weather">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && getWeather(city)}
        />
        <img src={search_icon} alt="search" onClick={() => getWeather(city)} />
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : data ? (
        <>
          <img
            src={getIcon(data.condition)}
            alt="weather"
            className="weather-icon"
          />
          <p className="temperature">{Math.round(data.temp)}°C</p>
          <p className="location">{data.name}</p>

          <div className="weather-data">
            <div className="col">
              <img src={humidity_icon} alt="humidity" />
              <div>
                <p>{data.humidity} %</p>
                <span>Humidity</span>
              </div>
            </div>
            <div className="col">
              <img src={wind_icon} alt="wind" />
              <div>
                <p>{Math.round(data.wind)} Km/h</p>
                <span>Wind</span>
              </div>
            </div>
          </div>
        </>
      ) : (
        <p>Search...</p>
      )}
    </div>
  );
};

export default Weather;
