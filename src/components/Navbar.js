import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        AutoPremium
      </Link>
      <div className="navbar-links">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
          Inicio
        </Link>
        <Link to="/vehiculos" className={location.pathname === '/vehiculos' ? 'active' : ''}>
          Catálogo
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
