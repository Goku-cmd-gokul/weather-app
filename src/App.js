import React, { useState } from "react";
import "./App.css"; // custom styles

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [error, setError] = useState("");

  const API_KEY = process.env.REACT_APP_WEATHER_KEY;

  const getWeather = async () => {
    if (!city) {
      setError("Please enter a city name");
      return;
    }
    setError("");
    setWeather(null);
    setForecast([]);

    try {
      // if no country code provided, default to India
      const query = city.includes(",") ? city : `${city},IN`;

      // Current weather
      const res1 = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=280cf155be4234bb818ef138d89a094b&units=metric`
      );
      if (!res1.ok) throw new Error("City not found");
      const data1 = await res1.json();
      setWeather(data1);

      // Forecast
      const res2 = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${query}&appid=280cf155be4234bb818ef138d89a094b&units=metric`
      );
      if (!res2.ok) throw new Error("Forecast not available");
      const data2 = await res2.json();
      const daily = data2.list.filter((item) =>
        item.dt_txt.includes("12:00:00")
      );
      setForecast(daily);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="app-container">
      <h1 className="title">🌤 Weather Forecast</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city (e.g. Coimbatore or London,UK)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={getWeather}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <h2>{weather.name}, {weather.sys.country}</h2>
          <p className="desc">{weather.weather[0].description}</p>
          <p className="temp">{weather.main.temp}°C</p>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Wind: {weather.wind.speed} m/s</p>
        </div>
      )}

      {forecast.length > 0 && (
        <div className="forecast-grid">
          {forecast.map((day) => (
            <div key={day.dt} className="forecast-card">
              <p className="date">{day.dt_txt.split(" ")[0]}</p>
              <p>{day.weather[0].main}</p>
              <p className="temp">{day.main.temp}°C</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
