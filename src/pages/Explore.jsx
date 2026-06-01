import { useEffect, useState } from "react";
import CountryCard from "../components/CountryCard";
import Navbar from "../components/Navbar";

function Explore() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");

  useEffect(() => {
    fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital,cca3"
    )
      .then(response => response.json())
      .then(data => setCountries(data))
      .catch(error => console.log(error));
  }, []);

  const filteredCountries = countries.filter(country => {
    const matchSearch = country.name.common
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchRegion =
      region === "" || country.region === region;

    return matchSearch && matchRegion;
  });

  return (
    <div className="explore-container">
        <Navbar />
      <h1>Explore Countries</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Search Country"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          value={region}
          onChange={e => setRegion(e.target.value)}
        >
          <option value="">All Regions</option>
          <option value="Africa">Africa</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Americas">Americas</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>

      <div className="grid">
        {filteredCountries.map(country => (
          <CountryCard
            key={country.cca3}
            country={country}
          />
        ))}
      </div>
    </div>
  );
}

export default Explore;