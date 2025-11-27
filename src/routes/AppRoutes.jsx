import React from "react";
import {
  MovieDetailPage,
  MoviesPage,
  PageNotFound,
  SearchPage,
} from "../pages";
import { Route, Routes } from "react-router-dom";

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={<MoviesPage key="now_playing" partUrl="now_playing" />}
      />
      <Route
        path="/popular"
        element={<MoviesPage key="popular" partUrl="popular" />}
      />
      <Route
        path="/top-rated"
        element={<MoviesPage key="top_rated" partUrl="top_rated" />}
      />
      <Route
        path="/upcoming"
        element={<MoviesPage key="upcoming" partUrl="upcoming" />}
      />
      <Route path="/movies/search" element={<SearchPage />} />
      <Route path="/movies/:id" element={<MovieDetailPage />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

export default AppRoutes;
