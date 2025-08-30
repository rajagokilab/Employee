// WeatherCard.jsx
import React from "react";

const WeatherCard = ({ city, temperature, condition }) => {
  return (
    <div className="border rounded-xl p-4 shadow-md w-60 text-center bg-blue-50">
      <h2 className="text-xl font-bold mb-2">{city}</h2>

      <p className="text-lg mb-1">
        Temperature: <span className="font-semibold">{temperature}°C</span>
      </p>

      {/* JSX Expression */}
      <p className="mb-2">
        {temperature > 30 ? "Hot Day 🌞" : "Cool Day ❄️"}
      </p>

      {/* Conditional Rendering for weather condition */}
      <p className="text-gray-700 font-medium">
        Condition: {condition}
      </p>
    </div>
  );
};

// Default props
WeatherCard.defaultProps = {
  condition: "Sunny",
};

export default WeatherCard;
