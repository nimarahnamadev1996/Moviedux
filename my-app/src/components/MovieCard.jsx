import React from 'react'

const MovieCard = ({movie,toggleWatchList,isWatchListed}) => {

    const handelError = (e) => {
        e.target.src = 'images/default.jpg'
    }


    const getRatingClass = (rating) => {
        
      if(rating >= 8) {
         return 'rating-good'
      }else if(rating < 8 && rating >= 5){
        return 'rating-ok'
      }else{
        return 'rating-bad'
      }
    }

  return (
    <div className='movie-card' key={movie.id}>
        <img 
         src={`images/${movie.image}`} 
         alt={movie.title} 
         onError={handelError}/>

        <div className='movie-card-info'>
            <h3 className='movie-card-title'>{movie.title}</h3>
           <div>
             <span className='movie-card-genre'>{movie.genre}</span>
             <span className={`movie-card-rating ${getRatingClass(movie.rating)}`}>
                {movie.rating}
             </span>
           </div>
           
           <label className='switch'>
            <input 
              type="checkbox"
              checked={isWatchListed}
              onChange={() => toggleWatchList(movie.id)}/>

            <span className='slider'>
              <span className='slider-label'>
                {isWatchListed ? 'In watch list' : 'Add to watch list'}
              </span>
            </span>

           </label>
        </div>
    </div>
  )
}

export default MovieCard