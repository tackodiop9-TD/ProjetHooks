import React , {useState} from "react";
import CardMovie from "./CardMovie";
import { movies } from "../data";
import { Link } from "react-router-dom"
const Movies = () => {
    const [movieList, setMovieList] = useState(movies);
   
    const [movieData, setMovieData] = useState({
        id: "",
        title: "",
        director: "",
        year: "",
        rating: "",
        poster: ""
    });

    const handleChange = (e) => {
        setMovieData(prevData => ({
            ...prevData,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Générer un ID unique pour le nouveau film 
        const newMovie = {
            ...movieData,
            id: movieList.length > 0 ? Math.max(...movieList.map(m => m.id)) + 1 : 1
        };

        setMovieList(prevList => ([
            ...prevList,
            newMovie
        ]));

        // Réinitialiser le formulaire
        setMovieData({
            id: "",
            title: "",
            director: "",
            year: "",
            rating: "",
            poster: ""
        });
    };

    console.log("movielist" , movieList);
    
    return (
        <div style={{ padding: "20px" }}>
            <div style={{ marginBottom: "30px" }}>
               <Link  to="/"   >Allez a la page Home</Link>
                <h2>Add a New Movie</h2>
                <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
                    <div style={{ marginBottom: "10px" }}>
                        <label>Title: </label>
                        <input 
                            type="text" 
                            name="title"
                            value={movieData.title}
                            onChange={handleChange}
                            style={{ width: "100%", padding: "5px" }}
                        />
                    </div>
                    <div style={{ marginBottom: "10px" }}>
                        <label>Director: </label>
                        <input 
                            type="text" 
                            name="director"
                            value={movieData.director}
                            onChange={handleChange}
                            style={{ width: "100%", padding: "5px" }}
                        />
                    </div>
                    <div style={{ marginBottom: "10px" }}>
                        <label>Year: </label>
                        <input 
                            type="number" 
                            name="year"
                            value={movieData.year} 
                            onChange={handleChange} 
                            style={{ width: "100%", padding: "5px" }}
                        />
                    </div>
                    <div style={{ marginBottom: "10px" }}>
                        <label>Rating: </label>
                        <input 
                            type="number" 
                            step="0.1" 
                            name="rating"
                            value={movieData.rating} 
                            onChange={handleChange} 
                            style={{ width: "100%", padding: "5px" }}
                        />
                    </div>
                    <div style={{ marginBottom: "10px" }}>
                        <label>Poster URL: </label>
                        <input 
                            type="text" 
                            name="poster"
                            value={movieData.poster} 
                            onChange={handleChange} 
                            style={{ width: "100%", padding: "5px" }}
                        />
                    </div>
                    <button type="submit" style={{ 
                        padding: "10px 20px", 
                        backgroundColor: "#007bff", 
                        color: "white", 
                        border: "none" 
                    }}>
                        Add Movie
                    </button>
                </form>
            </div>
            <h2>Movie List</h2>
            <div>
                {movieList.map((movieItem) => (
                    <CardMovie key={movieItem.id} movie={movieItem} />
                ))}
            </div>
        </div>
    );
}

export default Movies;