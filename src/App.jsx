// App.jsx
import React from "react";
import WeatherDashboard from "./components/WeatherDashboard";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">🌤 Weather Dashboard</h1>
      <WeatherDashboard />
    </div>
  );
};

export default App;
