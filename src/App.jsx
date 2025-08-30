// App.jsx
import React from "react";
import MovieList from "./components/MovieList";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6 text-center">
        🎬 Trending Movies
      </h1>
      <MovieList />
    </div>
  );
};

export default App;
