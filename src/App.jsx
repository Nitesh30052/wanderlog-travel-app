import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Explore from "./pages/Explore";
import ProtectedRoute from "./components/ProtectedRoute";
import CountryDetails from "./pages/CountryDetails";
import BucketList from "./pages/BucketList";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route
        path="/explore"
        element={
          <ProtectedRoute>
            <Explore />
          </ProtectedRoute>
        }
      />

      <Route
        path="/country/:code"
        element={
          <ProtectedRoute>
            <CountryDetails />
          </ProtectedRoute>
        }
      />

      <Route
        path="/bucketlist"
        element={
          <ProtectedRoute>
            <BucketList />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;