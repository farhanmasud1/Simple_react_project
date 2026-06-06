import { useEffect, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css';

const Countries = () => {
    const [countries, setCountries] = useState([]);

    const [visitedCountries, setVisitedCountries] = useState([]);

    const [visitedFlags, setVisitedFlags] = useState([]);

    useEffect(() => {
        fetch('https://restcountries.com/v3.1/all?fields=name,flags,capital,population,cca3')
            .then(res => res.json())
            .then(data => setCountries(data))
    }, []);

    const handleVisitedCountry = country => {
        console.log(' Add to your Visited Country');
        //console.log(country);
        const newVisitedCountries = [...visitedCountries, country];
        setVisitedCountries(newVisitedCountries);
        
    }

    const handleVisitedFlags = flag => {
        console.log(' Add to your Visited Flags');
        const newVisitedFlags = [...visitedFlags, flag];
        setVisitedFlags(newVisitedFlags);
    }

    return (
        <div>
            <h3>Countries: {countries.length}</h3>
            <div>
                {/* visited countries */}
                <h5>Visited Countries: {visitedCountries.length}</h5>
                <ul>
                    {visitedCountries.map(country => (
                        <li key={country.cca3}>{country.name.common}</li>
                    ))}
                </ul>
            </div>

            {/* visited flags */}
            <div className="flag-container">
                {
                    visitedFlags.map((flag, idx) => <img key={idx} src={flag} alt="Flag" />)
                }
            </div>

            {/* Display countries */}
            <div className="country-container">
                {countries.map(country => (
                    <Country
                        key={country.cca3}
                        country={country}
                        handleVisitedCountry={handleVisitedCountry}
                        handleVisitedFlags={handleVisitedFlags}
                    />
                ))}
            </div>
        </div>
    );
};

export default Countries;