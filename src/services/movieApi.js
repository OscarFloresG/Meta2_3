const API_KEY = '49318529'
const BASE_URL = 'https://www.omdbapi.com/'

export const searchMovies = async (params) => {
  const url = new URL(BASE_URL)
  url.searchParams.append('apikey', API_KEY)
  url.searchParams.append('s', params.query)
  url.searchParams.append('type', params.type || 'movie')
  url.searchParams.append('y', params.year || '')
  url.searchParams.append('page', params.page || 1)

  const response = await fetch(url)
  
  if (!response.ok) {
    throw new Error('Error en la red al buscar películas')
  }

  return await response.json()
}

export const getMovieDetails = async (imdbID) => {
  const url = `${BASE_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`
  
  const response = await fetch(url)
  
  if (!response.ok) {
    throw new Error('Error al obtener detalles de la película')
  }

  return await response.json()
}