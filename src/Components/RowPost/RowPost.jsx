import React, { useEffect, useState } from "react";
import "./RowPost.css";
import axios from '../../axios'
import YouTube from "react-youtube";
import { API_KEY,imageUrl } from "../../constants/constants";
const RowPost = (props) => {
  const [movies, setMovies] = useState([]);
  const [urlId, setUrlId] = useState('');
  
  useEffect(()=>{
    axios.get(props.url).then((res)=>{
        setMovies(res.data.results)
        
    }).catch((err)=>alert(err.message))
  },[])

  const opts = {
      height: '390',
      width: '100%',
      playerVars: {
        autoplay: 1,
      },
       };

      const handleMovie = (id) => {
  axios
    .get(`movie/${id}/videos?language=en&api_key=${API_KEY}`)
    .then((res) => {
      if (res.data.results.length !== 0) {
        setUrlId(res.data.results[0].key); 
      } else {
        alert("Sorry!! trailer not available");
      }
    });
};
  
    return (
        <div className="row">
            <h2>{props.title}</h2>
            <div className="posters">
                {movies.map((movie,index)=>(
                    <img key={index}
                    className={props.isSmall?"smallPost":"poster"}
                    src={`${imageUrl+movie.backdrop_path}`}
                    alt="poster"
                    onClick={()=>handleMovie(movie.id)}
                />
                
                
                ))}

                
                
            </div>
            {urlId && <YouTube videoId={urlId} opts={opts} />}
        </div>
        
    );
};

export default RowPost;
