// WeatherDashboard.jsx
import React from "react";
import WeatherCard from "./WeatherCard";

const WeatherDashboard = () => {
  const cities = [
    { city: "New York", temperature: 28, condition: "Cloudy" },
    { city: "Mumbai", temperature: 35, condition: "Sunny" },
    { city: "London", temperature: 22 }, // No condition passed → uses default
    { city: "Tokyo", temperature: 31, condition: "Rainy" },
  ];

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cities.map((data, index) => (
        <WeatherCard
          key={index}
          city={data.city}
          temperature={data.temperature}
          condition={data.condition}
        />
      ))}
    </div>
  );
};

export default WeatherDashboard;
