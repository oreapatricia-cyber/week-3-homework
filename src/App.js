import { useState } from "react";
import "./styles.css";
import axios from "axios";

export default function App() {
  const [city, setCity] = useState("");
  const [temperature, setTemperature] = useState(null);
  const [humidity, setHumidity] = useState(null);
  const [wind, setWind] = useState(null);
  const [error, setError] = useState("");

  function handleCityChange(event) {
    setCity(event.target.value);
  }

  function handleResponse(response) {
    console.log(response.data.daily[0]);

    const weather = response.data.daily[0];

    setTemperature(weather.temperature.day);
    setHumidity(weather.temperature.humidity);
    setWind(weather.wind.speed);
    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!city.trim()) {
      setError("Please enter a city.");
      return;
    }

    const apiKey = "94bo483a37241b0t66efb57f3864046e";

    const apiUrl = `https://api.shecodes.io/weather/v1/forecast?query=${encodeURIComponent(
      city.trim(),
    )}&key=${apiKey}`;

    setError("");

    axios
      .get(apiUrl)
      .then(handleResponse)
      .catch(function (error) {
        console.error("Weather API error:", error);
        setError("Unable to retrieve weather information.");
      });
  }

  return (
    <div className="App">
      <h1>Weather App</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="search"
          placeholder="Enter a City"
          value={city}
          onChange={handleCityChange}
        />

        <input type="submit" value="Search" />
      </form>

      {error && <p role="alert">{error}</p>}

      {temperature !== null && (
        <div className="weather-info">
          <h2>🌡️ Temperature: {Math.round(temperature)}°C</h2>

          {humidity !== null && <p>💧 Humidity: {humidity}%</p>}

          {wind !== null && <p>💨 Wind: {wind} km/h</p>}
        </div>
      )}
      <footer>
        This project was coded by Patricia J. Orea
        <a
          href="https://www.shecodes.io/"
          target="_blank"
          rel="noopener noreferrer"
        >
          SheCodes
        </a>{" "}
        and is{" "}
        <a
          href="https://github.com/oreapatricia-cyber/week-3-homework"
          target="_blank"
          rel="noopener noreferrer"
        >
          open-sourced on GitHub
        </a>{" "}
        and{" "}
        <a href="#" onClick={(event) => event.preventDefault()}>
          hosted on Netlify
        </a>
      </footer>
    </div>
  );
}
