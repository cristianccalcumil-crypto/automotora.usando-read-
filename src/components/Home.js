import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1>AutoPremium</h1>
        <p className="hero-subtitle">
          Tu automotora de confianza en la Región Metropolitana
        </p>
        <p className="hero-desc">
          Contamos con los mejores vehículos del mercado nacional, con
          financiamiento directo y los mejores precios. Más de 15 años
          de experiencia nos avalan.
        </p>
        <div className="hero-actions">
          <Link to="/vehiculos" className="btn btn-primary">
            Ver Vehículos
          </Link>
        </div>
      </div>

      <div className="features">
        <div className="feature-card">
          <div className="feature-icon">🚗</div>
          <h3>Vehículos Nuevos y Usados</h3>
          <p>Catalogo actualizado con las mejores marcas del mundo.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">💳</div>
          <h3>Múltiples Formas de Pago</h3>
          <p>Efectivo, débito o crédito. Tú eliges cómo pagar.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🔧</div>
          <h3>Postventa Garantizada</h3>
          <p>Servicio técnico especializado y repuestos originales.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
