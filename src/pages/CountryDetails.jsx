import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function CountryDetails() {
  const { code } = useParams();
  const navigate = useNavigate();

  const [country, setCountry] = useState(null);

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/alpha/${code}`)
      .then(response => response.json())
      .then(data => setCountry(data[0]))
      .catch(error => console.log(error));
  }, [code]);

  const addToBucketList = () => {
    const bucket =
      JSON.parse(localStorage.getItem("bucketList")) || [];

    const exists = bucket.find(
      item => item.cca3 === country.cca3
    );

    if (!exists) {
      bucket.push(country);

      localStorage.setItem(
        "bucketList",
        JSON.stringify(bucket)
      );

      alert("Added to Bucket List");
    } else {
      alert("Already Added");
    }
  };

  const markVisited = () => {
    const visited =
      JSON.parse(localStorage.getItem("visited")) || [];

    const exists = visited.find(
      item => item.cca3 === country.cca3
    );

    if (!exists) {
      visited.push(country);

      localStorage.setItem(
        "visited",
        JSON.stringify(visited)
      );

      alert("Marked as Visited");
    } else {
      alert("Already Visited");
    }
  };

  if (!country) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="details-container">
      <button
        className="back-btn"
        onClick={() => navigate("/explore")}
      >
        ← Back
      </button>

      <img
        src={country.flags?.png}
        alt={country.name?.common}
        className="details-flag"
      />

      <h1>{country.name?.common}</h1>

      <p>
        <strong>Capital:</strong>{" "}
        {country.capital?.[0] || "N/A"}
      </p>

      <p>
        <strong>Region:</strong> {country.region}
      </p>

      <p>
        <strong>Population:</strong>{" "}
        {country.population?.toLocaleString()}
      </p>

      <button onClick={addToBucketList}>
  ❤️ Add To Bucket List
</button>

      <button onClick={markVisited}>
  ✅ Mark Visited
</button>
    </div>
  );
}

export default CountryDetails;