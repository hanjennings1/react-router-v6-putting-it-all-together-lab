import { Link, Outlet, useParams, useOutletContext } from 'react-router-dom'

function DirectorCard() {
  const { id } = useParams() // grabs the :id from the URL, e.g. "/directors/3" -> id = "3"
  const { directors, setDirectors } = useOutletContext() // received from DirectorContainer

  // useParams always gives a string, so compare as strings to be safe
  const director = directors.find((d) => String(d.id) === id)

  if (!director) {
    return <h2>Director not found.</h2>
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
      {/* pass the resolved director (plus setDirectors, in case a child needs to update it) further down */}
      <Outlet context={{ director, setDirectors, directors }} />
    </div>
  )
}

export default DirectorCard