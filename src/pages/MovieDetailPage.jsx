import React from "react";
import { useDynamicTitle, useFetch } from "../hooks";
import { useParams } from "react-router-dom";
import { useEffect } from "react";

function MovieDetailPageSekeleton() {
  return (
    <div
      role="status"
      className="border border-default rounded-t-lg shadow-xs animate-pulse me-4 mb-4 flex flex-col"
    >
      <div
        role="status"
        className="flex items-center justify-center h-[436px] max-w-sm bg-neutral-quaternary rounded-t-lg animate-pulse mb-4 sm:mb-6"
      >
        <svg
          className="w-11 h-11 text-fg-disabled"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            stroke="currentColor"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M10 3v4a1 1 0 0 1-1 1H5m14-4v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7.914a1 1 0 0 1 .293-.707l3.914-3.914A1 1 0 0 1 9.914 3H18a1 1 0 0 1 1 1ZM9 12h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1Zm5.697 2.395v-.733l1.269-1.219v2.984l-1.268-1.032Z"
          />
        </svg>
        <span className="sr-only">Loading...</span>
      </div>
      <div className="p-6">
        <div className="h-6 bg-neutral-quaternary rounded-full w-48 mb-4"></div>
        <div className="h-2 bg-neutral-quaternary rounded-full mb-2.5"></div>
        <div className="h-2 bg-neutral-quaternary rounded-full mb-2.5"></div>
        <div className="h-2 bg-neutral-quaternary rounded-full w-48 mb-4"></div>
        <div className="h-9 bg-neutral-quaternary rounded-base w-32 mb-4"></div>
      </div>
    </div>
  );
}

function MovieDetailPage() {
  const params = useParams();
  const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL;
  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
  const URL = `${BASE_URL}/movie/${params.id}?api_key=${API_KEY}`;
  const { data: movie, isLoading } = useFetch(URL);

  useDynamicTitle(`Movie Detail Page!`);
  return (
    <div>
      {isLoading && <MovieDetailPageSekeleton />}
      {movie && (
        <div className="flex flex-col items-center bg-neutral-primary-soft p-6 border border-default rounded-base shadow-xs md:flex-row w-full md:flex-row mb-12">
          <img
            className="w-full rounded-base h-[532px] mb-4 md:mb-0 flex-1"
            src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
            alt=""
          />
          <div className="flex flex-col justify-between md:p-4 leading-normal flex-2">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-heading">
              {movie.title}
            </h5>
            <p className="mb-6 text-body">{movie.overview}</p>
            <div>
              <div className="relative overflow-x-auto bg-neutral-primary shadow-xs rounded-base border border-default">
                <table className="w-full text-sm text-left rtl:text-right text-body">
                  <tbody>
                    <tr className="border-b border-default">
                      <th
                        scope="row"
                        className="px-6 py-4 font-medium text-heading whitespace-nowrap bg-neutral-secondary-soft"
                      >
                        Budget
                      </th>
                      <td className="px-6 py-4">{movie.budget}</td>
                    </tr>
                    <tr className="border-b border-default">
                      <th
                        scope="row"
                        className="px-6 py-4 font-medium text-heading whitespace-nowrap bg-neutral-secondary-soft"
                      >
                        Genres
                      </th>
                      <td className="px-6 py-4">
                        {movie.genres.map((genre) => (
                          <span className="bg-brand-softer border border-brand-subtle text-fg-brand-strong text-xs font-medium px-1.5 py-0.5 rounded-full me-3">
                            {genre.name}
                          </span>
                        ))}
                      </td>
                    </tr>
                    <tr className="border-b border-default">
                      <th
                        scope="row"
                        className="px-6 py-4 font-medium text-heading whitespace-nowrap bg-neutral-secondary-soft"
                      >
                        Home Page
                      </th>
                      <td className="px-6 py-4">
                        <a href={movie.homepage} target="_blank">
                          Movie Home Page
                        </a>
                      </td>
                    </tr>
                    <tr className="border-b border-default">
                      <th
                        scope="row"
                        className="px-6 py-4 font-medium text-heading whitespace-nowrap bg-neutral-secondary-soft"
                      >
                        Release Date
                      </th>
                      <td className="px-6 py-4">{movie.release_date}</td>
                    </tr>
                    <tr className="border-b border-default">
                      <th
                        scope="row"
                        className="px-6 py-4 font-medium text-heading whitespace-nowrap bg-neutral-secondary-soft"
                      >
                        Revenue
                      </th>
                      <td className="px-6 py-4">{movie.revenue}</td>
                    </tr>
                    <tr className="border-b border-default">
                      <th
                        scope="row"
                        className="px-6 py-4 font-medium text-heading whitespace-nowrap bg-neutral-secondary-soft"
                      >
                        Runtime{" "}
                      </th>
                      <td className="px-6 py-4">{movie.runtime}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MovieDetailPage;
