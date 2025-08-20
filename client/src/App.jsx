import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ShopList from "./pages/ShopList";
import CreateShop from "./pages/CreateShop";
import ShopDetail from "./pages/ShopDetail";
import CreateProduct from "./pages/CreateProduct";

function App() {
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem("token"));

  useEffect(() => {
    setIsAuth(!!localStorage.getItem("token"));
  }, []);

  return (
    <BrowserRouter>
      <Navbar isAuth={isAuth} setIsAuth={setIsAuth} />
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login setIsAuth={setIsAuth} />} />

        {isAuth ? (
          <>
            <Route path="/shops" element={<ShopList />} />
            <Route path="/shops/create" element={<CreateShop />} />
            <Route path="/shops/:id" element={<ShopDetail />} />
            <Route path="/products/create" element={<CreateProduct />} />
            <Route path="*" element={<Navigate to="/shops" />} />
          </>
        ) : (
          <Route path="*" element={<Navigate to="/login" />} />
        )}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
