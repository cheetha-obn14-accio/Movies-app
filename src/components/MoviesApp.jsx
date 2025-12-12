import React, { useState } from "react";

import moviesData from "../data/moviesData";

const MoviesApp = () => {
  //   let arr = ["<h1> 1 </h1>", "<h1> 2 </h1>", "<h1> 3 </h1>", "<h1> 4 </h1>"];
  const [clickedMovies, setClickedMovies] = useState(null);

  console.log(clickedMovies);

  return (
    <div>
      {/* Movie Diaply */}
      <div className="container">
        {moviesData.map((value, index) => (
          <div key={value.id} onClick={() => setClickedMovies(value)}>
            <img src={value.poster} alt={value.movie_name} />
            <p>{value.movie_name}</p>
          </div>
        ))}
      </div>
      {/* <p> {[10,20,30]}</p> */}

      {clickedMovies && (
        <div>
          <h1> Movie Info</h1>
          <p>{clickedMovies.director}</p>
          <p>{clickedMovies.imdb_rating}</p>
          <p>{clickedMovies.lead_actors.join(",")}</p>
          <p>{clickedMovies.language}</p>
          <p>{clickedMovies.genre}</p>
          <p>{clickedMovies?.more_info?.runtime}</p>
        
        </div>
      )}
    </div>
  );
};

export default MoviesApp;

// let x = forEach

//

//   <div key={index} dangerouslySetInnerHTML={{ __html: value }}></div>

// 0,1,2,3,4
// 4, 1,2,3,4
