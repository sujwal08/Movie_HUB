import MovieCard from "../Components/MovieCard"

function Home() {
    const movies = [
        {id: 1, title: "John Wick", release_date: "2020" },
        {id: 2, title: "Terminator", release_date: "1999" },
        {id: 3, title: "The Matrix", release_date: "2007" },
        {id: 4, title: "Wolf of the Wall Street", release_date: "2012" },
    ]

    return <div className="home">
        <div className="movies-grid">
            {movies.map(movie => (
            <MovieCard movie={movie} key={movie.id}/>
            ))}
        </div>
    </div>
}