import { Outlet } from 'react-router-dom'

function DirectorCard() {
  // Replace me
  const director = null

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
            <a>{movie.title}</a>
          </li>
        ))}
      </ul>
      <Link to={`movies/new`}>Add New Movie</Link>
      <Outlet /> {/* MovieForm or MovieCard renders here depending on the URL */}
    </div>
  )
}

export default DirectorCard