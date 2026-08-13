import { Link } from 'react-router-dom' // client-side navigation, no page reload

const DirectorList = () => {
    // Replace me
    const directors = []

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