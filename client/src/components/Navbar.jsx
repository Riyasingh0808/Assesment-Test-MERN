import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  useEffect(() => {
    if (token) setIsLoggedIn(true);
    else setIsLoggedIn(false);
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <nav className="bg-black shadow-md px-6 py-3 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold text-white">
        ShopEase
      </Link>

      <div className="space-x-4 flex items-center">
        <Link
          to="/shops"
          className="text-gray-700 hover:text-blue-600 transition"
        >
          Shops
        </Link>

        {isLoggedIn ? (
          <>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-600 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="bg-gray-500 text-white px-4 py-1 rounded-lg hover:bg-gray-600 transition"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-gray-500 text-white px-4 py-1 rounded-lg hover:bg-gray-600 transition"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
