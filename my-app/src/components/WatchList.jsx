import React from 'react'
import MovieCard from './MovieCard'

const WatchList = ({movies,watchList,toggleWatchList}) => {
  return (
    <div>
      <h1 className='title'>
        Your watch list
      </h1>

      <div className='watchlist'>
        {
          watchList.map(id => {
            const movie = movies.find((movie) => movie.id === id)
            return <MovieCard 
                    movie={movie} 
                    key={movie.id}
                    toggleWatchList={toggleWatchList}
                    isWatchListed={true}/>
          })
        }
      </div>
    </div>
  )
}

export default WatchList