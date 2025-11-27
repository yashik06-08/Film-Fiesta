import React from 'react'
import { MovieCard, Skeleton } from '../components'
import {useDynamicTitle, useFetch} from '../hooks';

function createSkeletons(nums=3){
  const skeletons =[];
  for(let i=0;i<nums;i++){
    skeletons.push(<Skeleton  key={i}/>);
  }
  return skeletons;
}
const urlTitleMap = {
  now_playing: "Now Playing | FilmFiesta",
  popular: "Popular | FilmFiesta",
  top_rated: "Top Rated | FilmFiesta",
  upcoming: "Upcoming | FilmFiesta"
}
function MoviesPage({partUrl}) {
  const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL;
  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
  const {data, isLoading} = useFetch(`${BASE_URL}/movie/${partUrl}?page=1&api_key=${API_KEY}`)
  console.log(data)
  useDynamicTitle(urlTitleMap[partUrl]);
  return (
    <div className='container flex flex-wrap justify-content-center max-sm:flex-col'>
      {
        isLoading && createSkeletons(8)
      }
      {
        data && data.results.map(movie => <MovieCard key= {movie.id} movie={movie} />)
      }
    </div>
  )
}

export default MoviesPage