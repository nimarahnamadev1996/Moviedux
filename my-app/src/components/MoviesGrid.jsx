import React, { useState } from 'react'
import MovieCard from './MovieCard'

const MoviesGrid = ({movies,watchList,toggleWatchList}) => {

   
    const [searchTerm,setSearchTerm] = useState('')
    const [genre,setGenre] = useState('All Genres')
    const [rating,setRating] = useState('All')


   

    const matchGenre = (movie,genre) => {
      return genre === 'All Genres' || movie.genre.toLowerCase() === genre.toLowerCase()
    }

    const matchRating = (movie,rating) => {
      
      switch(rating) {
        case 'All':
          return true

        case 'Good':
          return movie.rating >= 8
          
        case 'Ok':
          return movie.rating >= 5 && movie.rating < 8  

        case 'Bad':
          return movie.rating < 5
          
        default:
          return false  
      }
    }

    const matchSearchTerm = (movie,searchTerm) => {
      return movie.title.toLowerCase().includes(searchTerm.toLowerCase())
    }


    const filterMovie = movies.filter((movie) => 
      matchGenre(movie,genre) &&
      matchRating(movie,rating) &&
      matchSearchTerm(movie,searchTerm) 
    )

    

  return (
    <div>
        <input
         type='text'
         placeholder='Search'
         className='search-input'
         value={searchTerm}
         onChange={(e) => setSearchTerm(e.target.value)}/>

         <div className='filter-bar'>
          <div className='filter-slot'>
            <label>Genre</label>
            <select 
             className='filter-dropdown'
             value={genre}
             onChange={(e) => setGenre(e.target.value)}>
              <option>All Genres</option>
              <option>Action</option>
              <option>Horror</option>
              <option>Drama</option>
              <option>Fantasy</option>
            </select>
          </div>

          <div className='filter-slot'>
            <label>Rating</label>
            <select 
             className='filter-dropdown'
             value={rating}
             onChange={(e) => setRating(e.target.value)}>
              <option>All</option>
              <option>Good</option>
              <option>Ok</option>
              <option>Bad</option>
            </select>
          </div>
         </div>

        <div className='movies-grid'>
       {
         filterMovie.map((movie) => (
            <MovieCard 
             movie={movie} 
             key={movie.id}
             toggleWatchList={toggleWatchList} 
             isWatchListed={watchList.includes(movie.id)}/>
         ))
       }
    </div>
    </div>
  )
}

export default MoviesGrid