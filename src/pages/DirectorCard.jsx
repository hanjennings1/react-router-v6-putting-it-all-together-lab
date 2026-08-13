import { Link, Outlet, useParams, useOutletContext } from 'react-router-dom'

function DirectorCard() {
  const { id } = useParams() // grabs :id from the URL, e.g. "/directors/3" -> id = "3"
  const { directors, setDirectors } = useOutletContext() // received from DirectorContainer

  // useParams always returns a string, so compare as strings
  const director = directors.find((d) => String(d.id) === id)

  if (!director) {
    return <h2>Director not found.</h2> // handles invalid director IDs gracefully
  }

  return (
    <div>
      <h2>{director.name}</h2>
      <p>{director.bio}</p>
      <h3>Movies:</h3>
      <ul>
        {director.movies.map((movie) => (
          <li key={movie.id}>
            <Link to={`movies/${movie.id}`}>{movie.title}</Link>
          </li>
        ))}
      </ul>
      <Link to={`movies/new`}>Add New Movie</Link>
      {/* pass resolved director (+ shared state) down to movie routes */}
      <Outlet context={{ director, setDirectors, directors }} />
    </div>
  )
}

export default DirectorCard