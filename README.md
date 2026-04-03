# 🌦️ Weather Dashboard

A modern, responsive Weather Dashboard application built with **React**, **Vite**, and **Tailwind CSS**. This app provides real-time weather information and a 5-day forecast for cities worldwide using the OpenWeatherMap API.

## 🚀 Features

- **Real-time Search:** Search for any city to get instant weather updates.
- **Current Weather:** Displays temperature, humidity, wind speed, and weather conditions.
- **5-Day Forecast:** Detailed daily forecast to help you plan ahead.
- **Error Handling:** Graceful handling of invalid city names or network issues with user-friendly feedback.
- **Loading States:** Visual indicators while data is being fetched.
- **Responsive Design:** Fully optimized for mobile, tablet, and desktop views using Tailwind's utility-first classes.
- **Dynamic Backgrounds:** Beautiful linear gradient backgrounds that enhance the user experience.

## 🛠️ Tech Stack

- **Frontend:** React (Hooks: `useState`, `useEffect`)
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **API:** OpenWeatherMap API

## 📦 Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/Weather-App.git
   cd Weather-App
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **API Configuration:**
   Open `src/App.jsx` and replace the `API_KEY` constant with your own key from OpenWeatherMap.
   ```javascript
   const API_KEY = 'your_api_key_here';
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

## 📂 Project Structure

- `src/components/` - Contains reusable UI components like `SearchBar`, `WeatherCard`, `ForecastCard`, and `Footer`.
- `src/App.jsx` - Main application logic, state management, and API integration.
- `src/index.css` - Global styles and Tailwind directives.

## 📝 License

Copyright © 2026 Shabeer Rehman. All rights reserved.
