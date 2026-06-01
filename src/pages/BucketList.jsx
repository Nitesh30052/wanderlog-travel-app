import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function BucketList() {
    const navigate = useNavigate();
  const [bucketList, setBucketList] = useState([]);
  const [visited, setVisited] = useState([]);

  useEffect(() => {
    const bucket =
      JSON.parse(localStorage.getItem("bucketList")) || [];

    const visitedCountries =
      JSON.parse(localStorage.getItem("visited")) || [];

    setBucketList(bucket);
    setVisited(visitedCountries);
  }, []);

  return (
    <>
      <Navbar />
      <button
  className="back-btn"
  onClick={() => navigate("/explore")}
  style={{ margin: "20px" }}
>
  ← Back to Explore
</button>

      <div className="bucket-container">
        <h1>My Bucket List</h1>

        {bucketList.length === 0 ? (
          <p>No countries added yet.</p>
        ) : (
          <div className="grid">
            {bucketList.map(country => (
              <div key={country.cca3} className="card">
                <img
                  src={country.flags?.png}
                  alt={country.name?.common}
                />

                <h3>{country.name?.common}</h3>
              </div>
            ))}
          </div>
        )}

        <h1 style={{ marginTop: "40px" }}>
          Visited Countries
        </h1>

        {visited.length === 0 ? (
          <p>No visited countries yet.</p>
        ) : (
          <div className="grid">
            {visited.map(country => (
              <div key={country.cca3} className="card">
                <img
                  src={country.flags?.png}
                  alt={country.name?.common}
                />

                <h3>{country.name?.common}</h3>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default BucketList;