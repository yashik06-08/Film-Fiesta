import React from "react";
import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  const movieDescription =
    movie.overview.length > 150
      ? `${movie.overview.substr(0, 150)}..`
      : movie.overview;
  return (
    <div className="dark:bg-slate-900 sm:w-[23%]  border border-default rounded-t-lg shadow-xl me-4 mb-4 max-sm:mx-auto ">
     <Link to={`/movies/${movie.id}`} >
        <img
          className="rounded-t-lg"
          src={movie.poster_path ? `https://image.tmdb.org/t/p/w500/${movie.poster_path}` : 'https://placehold.co/291x437?text=No+Image'}
          alt=""
        />
      </Link>
      <div className="p-6">
        <Link to={`/movies/${movie.id}`}>
          <h5 className="mt-6 mb-2 text-2xl font-semibold tracking-tight text-heading capitalize dark:text-white">
            {movie.title}
          </h5>
        </Link>
        <p className="mb-6 text-body dark:text-white">{movieDescription}</p>
        <Link to={`/movies/${movie.id}`}
          className="inline-flex items-center text-body  box-border border  hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none bg-primary-800 text-white hover:bg-primary-950 hover:text-primary-100 capitalize"
        >
          Read more
          <svg
            className="w-4 h-4 ms-1.5 rtl:rotate-180 -me-0.5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 12H5m14 0-4 4m4-4-4-4"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
}

export default MovieCard;
