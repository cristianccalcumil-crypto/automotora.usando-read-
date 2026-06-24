import { Link, useLocation, Navigate } from 'react-router-dom';

function Confirmacion() {
  const location = useLocation();
  const data = location.state;

  if (!data) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="confirmacion">
      <div className="confirmacion-card">
        <div className="confirmacion-icono">✅</div>
        <h1>¡Compra Exitosa!</h1>
        <p className="confirmacion-vehiculo">
          Has adquirido: <strong>{data.vehiculo}</strong>
        </p>
        <p className="confirmacion-metodo">
          Método de pago: <strong>{data.metodo}</strong>
        </p>
        <p className="confirmacion-monto">
          Monto total: <strong>${data.precio?.toLocaleString('es-CL')}</strong>
        </p>
        <div className="confirmacion-mensaje">
          <p>
            Gracias por preferirnos, vuelva cuando quiera, esta automotora
            es su casa.
          </p>
        </div>
        <Link to="/" className="btn btn-primary btn-lg">
          Volver al Inicio
        </Link>
      </div>
    </div>
  );
}

export default Confirmacion;
