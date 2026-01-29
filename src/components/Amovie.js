import { useParams } from "react-router-dom";
import { movies } from "../data";
import CardAmovie from "./CardAmovie"

const Amovie = () => {
  
    const {id}= useParams();
return(
    <div>
      
      {id}<CardAmovie    movie={movies[id]}      />
       
       
    </div>
)
}
export default Amovie;