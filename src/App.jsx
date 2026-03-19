import { useState } from "react";
import "./App.css";
import Header from "./Components/Header";
import SearchBar from "./Components/SearchBar";
import WeatherCard from "./Components/WeatherCard";
import { fetchWeather } from "./Services/WeatherApi";

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async (city) => {
    if (!city.trim()) {
      alert("Please enter a city");
      return;
    }

    try {
      const data = await fetchWeather(city);

      setWeather(data);
      setError("");
    } catch (err) {
      setError(err.message);
      setWeather(null);
    }
  };
  return (
    <>
      <header>
        <Header />
        <SearchBar onSearch={handleSearch} />
        {error && <p>{error}</p>}
        <WeatherCard weather={weather} />
      </header>
    </>
  );
}

export default App;
