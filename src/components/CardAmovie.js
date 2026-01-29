import { Link } from "react-router-dom";

const CardAMovie = ({movie}) => {
    
return(
    <div>
      <video controls >
          <source src={movie.video} type="video/mp4"/>
           </video>          
            <h2> {movie.title} </h2>
            <p> {movie.description}  </p>
            <p> {movie.note}  </p>
            <Link  to={`/movies/${movie.id}`} ></Link>
            <Link  to="/"   >Allez a la page Home</Link>
       
    </div>
)
}
export default CardAMovie;