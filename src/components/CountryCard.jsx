import { Link } from "react-router-dom";

function CountryCard({ country }) {
  return (
    <Link
      to={`/country/${country.cca3}`}
      className="country-link"
    >
      <div className="card">
        <img
          src={country.flags.png}
          alt={country.name.common}
        />

        <h3>{country.name.common}</h3>

        <p>
          <strong>Region:</strong> {country.region}
        </p>

        <p>
          <strong>Capital:</strong>{" "}
          {country.capital?.[0]}
        </p>

        <p>
          <strong>Population:</strong>{" "}
          {country.population.toLocaleString()}
        </p>
      </div>
    </Link>
  );
}

export default CountryCard;