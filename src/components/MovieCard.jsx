// MovieCard.jsx
import React from "react";

const MovieCard = ({ title, rating, isTrending, poster, footer }) => {
  // Convert rating (out of 5) to stars
  const stars = "⭐".repeat(Math.round(rating));

  return (
    <div className="border rounded-xl shadow-md p-4 w-64 text-center bg-gray-50">
      {/* Poster */}
      <img
        src={poster}
        alt={title}
        className="w-full h-40 object-cover rounded-lg mb-3"
      />

      {/* Title and Trending Badge */}
      <div className="flex justify-center items-center mb-2">
        <h2 className="text-lg font-semibold">{title}</h2>
        {isTrending && <span className="ml-2 text-red-500 font-bold">🔥</span>}
      </div>

      {/* Rating as stars */}
      <p className="mb-3">{stars}</p>

      {/* Footer passed as JSX prop */}
      <div>{footer}</div>
    </div>
  );
};

export default MovieCard;
