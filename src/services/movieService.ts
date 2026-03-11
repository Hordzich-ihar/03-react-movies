import axios from 'axios'
import type { AxiosResponse } from 'axios'
import type { Movie, MovieResponse } from '../types/movie'

const BASE_URL = 'https://api.themoviedb.org/3'

export const fetchMovies = async (
  query: string,
  page = 1,
): Promise<Movie[]> => {
  const token = import.meta.env.VITE_TMDB_TOKEN

  if (!token) {
    throw new Error('TMDB token is missing')
  }

  const response: AxiosResponse<MovieResponse> = await axios.get(
    `${BASE_URL}/search/movie`,
    {
      params: {
        query,
        include_adult: false,
        language: 'en-US',
        page,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  )

  return response.data.results
}
