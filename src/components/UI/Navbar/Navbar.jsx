import { NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  useEffect(() => {
    const handleStorage = () => setIsLoggedIn(!!localStorage.getItem("token"));
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  function logout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/auth");
  }

  return (
    <nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/products">Produtos</NavLink>
      {isLoggedIn ? (
        <NavLink onClick={logout}>Sair</NavLink>
      ) : (
        <NavLink to="/auth">Login</NavLink>
      )}
      
    </nav>
  );
}

export default Navbar;