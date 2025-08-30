// MovieList.jsx
import React from "react";
import MovieCard from "./MovieCard";

const MovieList = () => {
  const movies = [
    {
      title: "Inception",
      rating: 5,
      isTrending: true,
      poster:
        "https://m.media-amazon.com/images/I/51s+2+lq0ML._AC_.jpg",
    },
    {
      title: "Interstellar",
      rating: 4,
      isTrending: false,
      poster:
        "https://m.media-amazon.com/images/I/81r+LN16hwL._AC_SY679_.jpg",
    },
    {
      title: "The Dark Knight",
      rating: 5,
      isTrending: true,
      poster:
        "https://m.media-amazon.com/images/I/51EbJjlJtyL._AC_.jpg",
    },
  ];

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {movies.map((movie, index) => (
        <MovieCard
          key={index}
          title={movie.title}
          rating={movie.rating}
          isTrending={movie.isTrending}
          poster={movie.poster}
          footer={
            <button className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Watch Now
            </button>
          }
        />
      ))}
    </div>
  );
};

export default MovieList;
