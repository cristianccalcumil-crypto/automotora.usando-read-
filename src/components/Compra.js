import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { obtenerVehiculoPorId } from '../data/vehiculos';

function Compra() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [vehiculo, setVehiculo] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    obtenerVehiculoPorId(id).then((data) => {
      setVehiculo(data);
      setCargando(false);
    });
  }, [id]);

  if (cargando) {
    return (
      <div className="cargando">
        <div className="spinner"></div>
        <p>Obteniendo información del vehículo...</p>
      </div>
    );
  }

  if (!vehiculo) {
    return (
      <div className="error-page">
        <h2>Vehículo no encontrado</h2>
        <p>El vehículo que buscas no existe en nuestro catálogo.</p>
        <Link to="/vehiculos" className="btn btn-primary">Volver al Catálogo</Link>
      </div>
    );
  }

  if (!vehiculo.disponible) {
    return (
      <div className="error-page">
        <h2>Vehículo no disponible</h2>
        <p>Este vehículo ya ha sido vendido. Revisa nuestro catálogo actualizado.</p>
        <Link to="/vehiculos" className="btn btn-primary">Ver Catálogo</Link>
      </div>
    );
  }

  return (
    <div className="compra">
      <h1>Paso 1: Confirma tu vehículo</h1>
      <div className="compra-detalle">
        <div className="compra-img">
          <img src={vehiculo.imagen} alt={`${vehiculo.marca} ${vehiculo.modelo}`} />
        </div>
        <div className="compra-info">
          <h2>{vehiculo.marca} {vehiculo.modelo}</h2>
          <p className="compra-año">Año: {vehiculo.año}</p>
          <p className="compra-desc">{vehiculo.descripcion}</p>
          <div className="compra-precio">
            <span className="label">Precio:</span>
            <span className="valor">${vehiculo.precio.toLocaleString('es-CL')}</span>
          </div>
          <button
            onClick={() => navigate(`/pago/${vehiculo.id}`)}
            className="btn btn-primary btn-lg"
          >
            Continuar al Pago
          </button>
          <Link to="/vehiculos" className="btn btn-secondary">
            Volver al Catálogo
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Compra;
