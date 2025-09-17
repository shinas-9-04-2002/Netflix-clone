import React, { useEffect, useState } from 'react'
import "./Banner.css"
import axios from "../../axios"
import {  imageUrl } from '../../constants/constants'
import { banner } from '../../urls'

const Banner = () => {
  const [movies, setMovies] = useState([]) // store all trending movies
  const [movie, setMovie] = useState(null) // current banner movie

  useEffect(() => {
    // fetch trending movies
    axios.get(banner).then((res) => {
      setMovies(res.data.results)
      if (res.data.results.length > 0) {
        // set initial random movie
        const randomIndex = Math.floor(Math.random() * res.data.results.length)
        setMovie(res.data.results[randomIndex])
      }
    }).catch((err) => console.error(err))
  }, [])

  useEffect(() => {
    if (movies.length === 0) return

    // set interval to change movie every 5 sec
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * movies.length)
      setMovie(movies[randomIndex])
    }, 5000)

    return () => clearInterval(interval) // cleanup on unmount
  }, [movies])

  return (
    <div
      className='banner'
      style={{
        backgroundImage: movie?.backdrop_path
          ? `url(${imageUrl + movie.backdrop_path})`
          : "none",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      <div className="content">
        <h1 className='title'>{movie?.title || "Loading..."}</h1>
        <div className="banner_btns">
          <button className='btn'>Play</button>
          <button className='btn'>My List</button>
        </div>
        <h1 className='description'>{movie?.overview || "Fetching description..."}</h1>
      </div>
      <div className="fade_bottom"></div>
    </div>
  )
}

export default Banner
