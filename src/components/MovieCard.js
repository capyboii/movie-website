import { Link } from "react-router-dom";

function MovieCard({ movie }) {

    return (
        <div style={{border:"1px solid gray",margin:10,padding:10}}>
            <img
                src={movie.image}
                width="200"
                alt={movie.name}
            />

            <h3>{movie.name}</h3>

            <p>{movie.description}</p>

            <Link to={`/detail/${movie.id}`}>
                Xem chi tiết
            </Link>
        </div>
    );
}

export default MovieCard;   