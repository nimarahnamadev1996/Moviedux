import React, { useEffect, useState } from 'react'
import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom'

import Header from './components/Header'
import Footer from './components/Footer'
import MoviesGrid from './components/MoviesGrid'
import WatchList from './components/WatchList'

const App = () => {

   const [movies,setMovies] = useState([])
   const [watchList,setWatchList] = useState([])

    const fetchData = async() => {
       
        const response = await fetch("movies.json")
        const data = await response.json()

        setMovies(data)        
    }


    useEffect(() => {
       fetchData()
    },[])


    const toggleWatchList = (movieId) => {
      setWatchList((prev) => 
        prev.includes(movieId) ? prev.filter((id) => id !== movieId) : [...prev, movieId]
      )
    }


  return (
    <div className='App'>
      
      <div className='container'>
        <Header/>
        
        <Router>
          <nav>
            <ul>
              <li>
                <Link to='/'>
                 Home
                </Link>
              </li>
               <li>
                <Link to='/watchlist'>
                 WatchList
                </Link>
              </li>
            </ul>
          </nav>

          <Routes>
            <Route 
             path='/' 
             element={<MoviesGrid movies={movies} watchList={watchList} toggleWatchList={toggleWatchList}/>}/>

            <Route 
             path='/watchlist' 
             element={<WatchList movies={movies} watchList={watchList} toggleWatchList={toggleWatchList}/>}/>

          </Routes>
        </Router>
      </div>

      <Footer/>
    </div>
  )
}

export default App