import React from 'react';
import WeatherIcon from './WeatherIcon';

const WeatherCard = ({ weatherData }) => {
  if (!weatherData) return null;

  const formatDate = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="animate-fade-in">
      <div className="glass-effect rounded-3xl p-8 shadow-2xl">
        {/* Location and Date */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {weatherData.name}, {weatherData.sys.country}
          </h1>
          <p className="text-white text-sm font-bold">{formatDate(weatherData.dt)}</p>
          <p className="text-white font-bold text-sm">
            Sunrise: {formatTime(weatherData.sys.sunrise)} • 
            Sunset: {formatTime(weatherData.sys.sunset)}
          </p>
        </div>

        {/* Main Weather Info */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-8">
          <div className="text-center md:text-left mb-6 md:mb-0">
            <div className="flex items-center justify-center md:justify-start gap-4">
              <WeatherIcon 
                condition={weatherData.weather[0].main} 
                size="w-24 h-24"
              />
              <div>
                <div className="text-6xl font-bold text-gray-800">
                  {Math.round(weatherData.main.temp)}°C
                </div>
                <p className="text-gray-600 text-xl capitalize">
                  {weatherData.weather[0].description}
                </p>
              </div>
            </div>
          </div>
          
          {/* Weather Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/50 p-4 rounded-2xl text-center">
              <p className="text-gray-500 text-sm">Feels Like</p>
              <p className="text-xl font-semibold text-gray-800">
                {Math.round(weatherData.main.feels_like)}°C
              </p>
            </div>
            <div className="bg-white/50 p-4 rounded-2xl text-center">
              <p className="text-gray-500 text-sm">Humidity</p>
              <p className="text-xl font-semibold text-gray-800">
                {weatherData.main.humidity}%
              </p>
            </div>
            <div className="bg-white/50 p-4 rounded-2xl text-center">
              <p className="text-gray-500 text-sm">Wind Speed</p>
              <p className="text-xl font-semibold text-gray-800">
                {weatherData.wind.speed} m/s
              </p>
            </div>
            <div className="bg-white/50 p-4 rounded-2xl text-center">
              <p className="text-gray-500 text-sm">Pressure</p>
              <p className="text-xl font-semibold text-gray-800">
                {weatherData.main.pressure} hPa
              </p>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-linear-to-r from-blue-100 to-cyan-100 p-4 rounded-2xl">
            <p className="text-gray-600">Visibility</p>
            <p className="text-2xl font-bold text-gray-800">
              {(weatherData.visibility / 1000).toFixed(1)} km
            </p>
          </div>
          <div className="bg-linear-to-r from-blue-100 to-cyan-100 p-4 rounded-2xl">
            <p className="text-gray-600">Cloudiness</p>
            <p className="text-2xl font-bold text-gray-800">
              {weatherData.clouds.all}%
            </p>
          </div>
          <div className="bg-linear-to-r from-blue-100 to-cyan-100 p-4 rounded-2xl">
            <p className="text-gray-600">Min/Max Temp</p>
            <p className="text-2xl font-bold text-gray-800">
              {Math.round(weatherData.main.temp_min)}° / {Math.round(weatherData.main.temp_max)}°
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;