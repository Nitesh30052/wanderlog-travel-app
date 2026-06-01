import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="navbar">
      <h2
        style={{ cursor: "pointer" }}
        onClick={() => navigate("/explore")}
      >
        WanderLog
      </h2>

      <div className="nav-buttons">
        <button onClick={() => navigate("/explore")}>
          Explore
        </button>

        <button onClick={() => navigate("/bucketlist")}>
          Bucket List
        </button>

        <button onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;