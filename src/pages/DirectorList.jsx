import { Link, useOutletContext } from 'react-router-dom'

const DirectorList = () => {
    const { directors } = useOutletContext() // received from DirectorContainer's Outlet

    // build a clickable list linking to each director's detail page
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