import React from 'react';

const WeatherIcon = ({ condition, size = 'w-16 h-16', className = '' }) => {
  const getIcon = (condition) => {
    const icons = {
      'clear': '☀️',
      'clouds': '☁️',
      'rain': '🌧️',
      'drizzle': '🌦️',
      'thunderstorm': '⛈️',
      'snow': '❄️',
      'mist': '🌫️',
      'smoke': '💨',
      'haze': '🌁',
      'dust': '💨',
      'fog': '🌫️',
      'sand': '💨',
      'ash': '🌋',
      'squall': '💨',
      'tornado': '🌪️',
    };
    
    const conditionLower = condition.toLowerCase();
    for (const [key, icon] of Object.entries(icons)) {
      if (conditionLower.includes(key)) {
        return icon;
      }
    }
    return '🌤️';
  };

  return (
    <div className={`text-4xl ${size} ${className}`}>
      {getIcon(condition)}
    </div>
  );
};

export default WeatherIcon;