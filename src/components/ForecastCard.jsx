import React from 'react';
import WeatherIcon from './WeatherIcon';

const ForecastCard = ({ forecast }) => {
  if (!forecast || !forecast.list) return null;

  // Group forecast by day
  const dailyForecast = forecast.list.reduce((acc, item) => {
    const date = new Date(item.dt * 1000).toLocaleDateString();
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(item);
    return acc;
  }, {});

  // Get next 5 days
  const nextDays = Object.keys(dailyForecast).slice(0, 5);

  return (
    <div className="animate-slide-up">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">5-Day Forecast</h2>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {nextDays.map((date, index) => {
          const dayForecast = dailyForecast[date];
          const avgTemp = Math.round(
            dayForecast.reduce((sum, item) => sum + item.main.temp, 0) / dayForecast.length
          );
          const mainCondition = dayForecast[0].weather[0].main;

          return (
            <div 
              key={index}
              className="glass-effect rounded-2xl p-4 text-center hover:scale-105 
                       transition-transform duration-300 cursor-pointer"
            >
              <p className="font-bold text-gray-800 mb-2">
                {new Date(date).toLocaleDateString('en-US', { weekday: 'short' })}
              </p>
              <p className="text-sm text-white font-bold text-center mb-3">
                {new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </p>
              <WeatherIcon condition={mainCondition} className="mx-auto mb-3" />
              <p className="text-xl font-bold text-gray-800">{avgTemp}°C</p>
              <p className="text-sm text-white font-bold text-center capitalize mt-1">
                {dayForecast[0].weather[0].description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ForecastCard;