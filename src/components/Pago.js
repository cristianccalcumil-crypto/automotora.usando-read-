import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { obtenerVehiculoPorId } from '../data/vehiculos';

const metodosPago = [
  { id: 'efectivo', label: 'Efectivo', icon: '💵', desc: 'Pago al contado en cualquiera de nuestras sucursales.' },
  { id: 'debito', label: 'Débito', icon: '💳', desc: 'Pago con tarjeta de débito Redbanc o internacional.' },
  { id: 'credito', label: 'Crédito', icon: '🏦', desc: 'Hasta 48 cuotas sin interés con los principales bancos.' }
];

function Pago() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [vehiculo, setVehiculo] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [metodoSeleccionado, setMetodoSeleccionado] = useState(null);
  const [confirmando, setConfirmando] = useState(false);

  useEffect(() => {
    obtenerVehiculoPorId(id).then((data) => {
      setVehiculo(data);
      setCargando(false);
    });
  }, [id]);

  function handleConfirmar() {
    if (!metodoSeleccionado) return;
    setConfirmando(true);
    setTimeout(() => {
      navigate('/confirmacion', {
        state: {
          vehiculo: `${vehiculo.marca} ${vehiculo.modelo}`,
          metodo: metodoSeleccionado,
          precio: vehiculo.precio
        }
      });
    }, 1500);
  }

  if (cargando) {
    return (
      <div className="cargando">
        <div className="spinner"></div>
        <p>Preparando opciones de pago...</p>
      </div>
    );
  }

  if (!vehiculo) {
    return (
      <div className="error-page">
        <h2>Vehículo no encontrado</h2>
        <Link to="/vehiculos" className="btn btn-primary">Volver al Catálogo</Link>
      </div>
    );
  }

  return (
    <div className="pago">
      <h1>Paso 2: Elige tu método de pago</h1>

      <div className="pago-resumen">
        <p className="pago-resumen-texto">
          Vehículo: <strong>{vehiculo.marca} {vehiculo.modelo}</strong>
        </p>
        <p className="pago-resumen-precio">
          Total: <strong>${vehiculo.precio.toLocaleString('es-CL')}</strong>
        </p>
      </div>

      <div className="pago-metodos">
        {metodosPago.map((m) => (
          <div
            key={m.id}
            className={`pago-metodo ${metodoSeleccionado === m.id ? 'seleccionado' : ''}`}
            onClick={() => setMetodoSeleccionado(m.id)}
          >
            <div className="metodo-icono">{m.icon}</div>
            <div className="metodo-info">
              <h3>{m.label}</h3>
              <p>{m.desc}</p>
            </div>
            {metodoSeleccionado === m.id && <div className="metodo-check">✓</div>}
          </div>
        ))}
      </div>

      <div className="pago-acciones">
        <button
          onClick={handleConfirmar}
          disabled={!metodoSeleccionado || confirmando}
          className="btn btn-primary btn-lg"
        >
          {confirmando ? 'Procesando...' : 'Confirmar Compra'}
        </button>
        <Link to={`/compra/${id}`} className="btn btn-secondary">
          Volver al vehículo
        </Link>
      </div>

      {confirmando && (
        <div className="pago-procesando">
          <div className="spinner"></div>
          <p>Procesando tu compra, por favor espera...</p>
        </div>
      )}
    </div>
  );
}

export default Pago;
