import './Country.css';
import { useState } from 'react';

const Country = ({ country, handleVisitedCountry, handleVisitedFlags }) => {
    const { name, flags, capital, population } = country;
    
    const [visited, setVisited] = useState(false);

    const handleVisited = () => {
        setVisited(!visited);
    };

    

    return (
        <div className={`country ${visited ? 'visited' : 'non-visited'}`}>
            <h2 style={{ color: visited ? 'green' : 'black' }}>{name.common}</h2>
            <img src={flags.png} alt={name.common} />
            <p>Capital: {capital}</p>
            <p>Population: {population}</p>
            <button onClick={() => handleVisitedCountry(country)}>Mark as Visited</button>
            <br />
            <button onClick={() => handleVisitedFlags(country.flags.png)}>Add Flag</button>
            <br />
            <button onClick={handleVisited}> {visited ? 'Visited' : 'Going'}</button>
            {visited ? 'I Have Visited This Country!' : 'I Want to visit'}
            
        </div>
    );
};

export default Country;