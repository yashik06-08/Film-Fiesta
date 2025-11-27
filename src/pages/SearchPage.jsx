import React, { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useDynamicTitle, useFetch } from "../hooks";
import { createSkeletons } from "../utils";
import { MovieCard } from "../components";

function SearchPage() {
  const [searchParams] = useSearchParams();

  if (!searchParams.has("q")) {
    return <h2>How the hell you reached here....?</h2>;
  }

  const query = searchParams.get("q");

  const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL;
  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
  const { data, isLoading, setUrl } = useFetch(
    `${BASE_URL}/search/movie?page=1&api_key=${API_KEY}&query=${query}`
  );

  useDynamicTitle(`Search: ${query} | FilmFiesta`);

  useEffect(() => {
    setUrl(`${BASE_URL}/search/movie?page=1&api_key=${API_KEY}&query=${query}`);
  }, [query]);

  return (
    <>
      {data && (
        <h1 className="text-3xl pt-4 pl-4 dark:text-white">
          Search Results for: <strong>{query}</strong>
        </h1>
      )}
      {data && data.results.length === 0 && (
        <p className="block">No Movies found!</p>
      )}
      <div className="container flex flex-wrap justify-center max-sm:flex-col">
        {isLoading && createSkeletons(8)}

        {data &&
          data.results.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
      </div>
    </>
  );
}

export default SearchPage;
