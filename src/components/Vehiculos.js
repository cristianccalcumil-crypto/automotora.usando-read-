import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { obtenerVehiculos } from '../data/vehiculos';

function Vehiculos() {
  const [vehiculos, setVehiculos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    obtenerVehiculos().then((data) => {
      setVehiculos(data);
      setCargando(false);
    });
  }, []);

  if (cargando) {
    return (
      <div className="cargando">
        <div className="spinner"></div>
        <p>Cargando vehículos disponibles...</p>
      </div>
    );
  }

  return (
    <div className="vehiculos">
      <h1>Nuestros Vehículos</h1>
      <p className="vehiculos-subtitle">
        Todos nuestros vehículos pasan por una rigurosa inspección de calidad.
      </p>
      <div className="vehiculos-grid">
        {vehiculos.map((v) => (
          <div key={v.id} className={`vehiculo-card ${!v.disponible ? 'agotado' : ''}`}>
            <div className="vehiculo-img">
              <img src={v.imagen} alt={`${v.marca} ${v.modelo}`} />
              {!v.disponible && <span className="badge-agotado">Agotado</span>}
            </div>
            <div className="vehiculo-info">
              <h3>{v.marca} {v.modelo}</h3>
              <p className="vehiculo-año">{v.año}</p>
              <p className="vehiculo-desc">{v.descripcion}</p>
              <p className="vehiculo-precio">
                ${v.precio.toLocaleString('es-CL')}
              </p>
              <Link
                to={v.disponible ? `/compra/${v.id}` : '#'}
                className={`btn ${v.disponible ? 'btn-primary' : 'btn-disabled'}`}
              >
                {v.disponible ? 'Comprar' : 'No disponible'}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Vehiculos;
