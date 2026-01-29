import React from "react";
import { Link } from "react-router-dom";
const CardMovie = ({ movie }) => {
    return (
        <div style={{
            border: "1px solid #ccc",
            padding: "15px",
            margin: "10px",
            borderRadius: "5px",
            width: "250px",
            display: "inline-block"
        }}>
            <img 
                src={movie.poster} 
                alt={movie.title}
                style={{ width: "100%", height: "300px", objectFit: "cover" }}
            />
            <h3>{movie.title}</h3>
            <p><strong>Director:</strong> {movie.director}</p>
            <p><strong>Year:</strong> {movie.year}</p>
            <p><strong>Rating:</strong> {movie.rating}</p> 

        
             <Link  to={`/movies/${movie.id}`} >Voir les détailles</Link>
        </div>
    );
};

export default CardMovie;