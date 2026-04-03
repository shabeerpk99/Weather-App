import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ForecastCard from './components/ForecastCard';
import Footer from './components/Footer';

const API_KEY = '4bf7e2cc2b4188884ba8e1d76ffb45e8'; // Replace with your actual API key

const App = () => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [city, setCity] = useState('peshawar'); // Default city empty

  useEffect(() => {
    const fetchWeatherData = async () => {
      if (!city) return;

      setLoading(true);
      setError(null);
      try {
        // Fetch current weather
        const currentWeatherResponse = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        if (!currentWeatherResponse.ok) {
          throw new Error(`Current weather data not found for "${city}". Please check the city name.`);
        }
        const currentWeatherData = await currentWeatherResponse.json();
        setCurrentWeather(currentWeatherData);

        // Fetch 5-day forecast
        const forecastResponse = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
        );
        if (!forecastResponse.ok) {
          throw new Error(`Forecast data not found for "${city}". Please check the city name.`);
        }
        const forecastJson = await forecastResponse.json();
        setForecastData(forecastJson);

      } catch (err) {
        setError(err.message);
        setCurrentWeather(null);
        setForecastData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchWeatherData();
  }, [city]); // Re-run effect when city changes

  const handleSearch = (searchQuery) => {
    setCity(searchQuery);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-400 to-purple-600 flex flex-col items-center pt-10 text-white">
      <h1 className="text-5xl font-extrabold text-white my-10 drop-shadow-lg">Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} loading={loading} />

      {loading && <p className="text-white text-xl mt-8">Loading weather data...</p>}
      {error && <p className="text-red-300 text-xl mt-8">Error: {error}</p>}

      {!loading && !error && currentWeather && (
        <div className="w-full max-w-4xl mt-10 space-y-8">
          <WeatherCard weatherData={currentWeather} />
          {forecastData && <ForecastCard forecast={forecastData} />}
        </div>
      )}
      <Footer />
    </div>
  );
};
export default App;