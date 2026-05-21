import { NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Navbar.css";

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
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

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <NavLink to="/">
            <span className="logo-icon">✦</span>
            Luxe<span className="logo-accent">Fashion</span>
          </NavLink>
        </div>

        {/* Menu Mobile Toggle */}
        <button
          className={`navbar-toggle ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Menu"
        >
          <span className="hamburger">
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>

        {/* Menu Principal */}
        <ul className={`navbar-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <li className="navbar-item">
            <NavLink to="/" className="navbar-link" onClick={() => setIsMobileMenuOpen(false)}>
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Home
            </NavLink>
          </li>

          {/* Dropdown Categorias */}
          <li
            className="navbar-item navbar-dropdown"
            onMouseEnter={() => setIsCategoriesOpen(true)}
            onMouseLeave={() => setIsCategoriesOpen(false)}
          >
            <span className="navbar-link dropdown-trigger">
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              Categorias
              <span className={`dropdown-arrow ${isCategoriesOpen ? 'open' : ''}`}>▼</span>
            </span>

            <ul className={`dropdown-menu ${isCategoriesOpen ? 'show' : ''}`}>
              <li className="dropdown-item">
                <NavLink to="/category/feminino" className="dropdown-link">
                  Feminino
                  <span className="dropdown-badge">Novo</span>
                </NavLink>
              </li>
              <li className="dropdown-item">
                <NavLink to="/category/masculino" className="dropdown-link">
                  Masculino
                </NavLink>
              </li>
              <li className="dropdown-item">
                <NavLink to="/category/acessorios" className="dropdown-link">
                  Acessórios
                </NavLink>
              </li>
              <li className="dropdown-divider"></li>
              <li className="dropdown-item">
                <NavLink to="/category/lancamentos" className="dropdown-link dropdown-highlight">
                  ✦ Lançamentos
                </NavLink>
              </li>
              <li className="dropdown-item">
                <NavLink to="/category/promocoes" className="dropdown-link">
                  Promoções
                </NavLink>
              </li>
            </ul>
          </li>

          <li className="navbar-item">
            <NavLink to="/products" className="navbar-link">
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              Produtos
            </NavLink>
          </li>

          <li className="navbar-item">
            <NavLink to="/lookbook" className="navbar-link">
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Lookbook
            </NavLink>
          </li>

          <li className="navbar-item">
            <NavLink to="/about" className="navbar-link">
              <svg viewBox="0 0 24 24" width="18" height="18">
                <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Sobre
            </NavLink>
          </li>
        </ul>

        {/* Barra de Busca */}
        <div className="navbar-search">
          <svg className="search-icon" viewBox="0 0 24 24" width="18" height="18">
            <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="search"
            placeholder="Buscar produtos..."
            className="search-input"
          />
        </div>

        {/* Ações */}
        <div className="navbar-actions">
          <NavLink to="/wishlist" className="navbar-action">
            <svg viewBox="0 0 24 24" width="22" height="22">
              <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span className="action-badge">3</span>
          </NavLink>

          <NavLink to="/cart" className="navbar-action">
            <svg viewBox="0 0 24 24" width="22" height="22">
              <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="action-badge">2</span>
          </NavLink>

          {/* Menu Usuário */}

          {isLoggedIn ? (
            <div className="user-menu">
              <NavLink onClick={logout} className="navbar-action">
                <button className="user-button">
                  <span className="user-avatar">D</span>
                  <span className="user-name">Sair</span>
                </button>
              </NavLink>
            </div>
          ) : (
            <div className="user-menu">
              <NavLink to="/auth" className="navbar-action">
                <button className="user-button">
                  <span className="user-avatar">?</span>
                  <span className="user-name">Login</span>
                </button>
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;