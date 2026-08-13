import { Link, useOutletContext } from 'react-router-dom'

const DirectorList = () => {
    const { directors } = useOutletContext() // pulled from DirectorContainer's <Outlet context={...} />

    const displayDirectors = directors.map(d => (
        <li key={d.id}><Link to={`/directors/${d.id}`}>{d.name}</Link></li>
    ))

    return (
        <ul>
            {displayDirectors}
        </ul>
    );
}

export default DirectorList;