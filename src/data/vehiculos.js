const vehiculos = [
  {
    id: 1,
    marca: 'Toyota',
    modelo: 'Hilux SRV',
    año: 2025,
    precio: 45990000,
    imagen: 'https://images.unsplash.com/photo-1559416523-140ddc3d238c?w=400',
    descripcion: 'Pickup 4x4, diesel, cabina doble, full equipo.',
    disponible: true
  },
  {
    id: 2,
    marca: 'Mazda',
    modelo: 'CX-5 Signature',
    año: 2025,
    precio: 38990000,
    imagen: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=400',
    descripcion: 'SUV familiar, bencinero, 2.5L, tracción AWD.',
    disponible: true
  },
  {
    id: 3,
    marca: 'Ford',
    modelo: 'Mustang GT',
    año: 2024,
    precio: 52990000,
    imagen: 'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=400',
    descripcion: 'Deportivo 5.0L V8, 450 HP, transmisión automática.',
    disponible: true
  },
  {
    id: 4,
    marca: 'Chevrolet',
    modelo: 'Silverado LTZ',
    año: 2024,
    precio: 49990000,
    imagen: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400',
    descripcion: 'Camioneta full-size, V8, tiro 3500 kg.',
    disponible: true
  },
  {
    id: 5,
    marca: 'Hyundai',
    modelo: 'Tucson N-Line',
    año: 2025,
    precio: 32990000,
    imagen: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400',
    descripcion: 'SUV compacto, turbo 1.6L, 190 HP, tecnológico.',
    disponible: false
  },
  {
    id: 6,
    marca: 'BMW',
    modelo: 'X5 M60i',
    año: 2025,
    precio: 89990000,
    imagen: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400',
    descripcion: 'SUV premium, V8 twin-turbo, 523 HP, lujo total.',
    disponible: true
  }
];

export function obtenerVehiculos() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(vehiculos), 1200);
  });
}

export function obtenerVehiculoPorId(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const vehiculo = vehiculos.find(v => v.id === Number(id));
      resolve(vehiculo || null);
    }, 800);
  });
}

export default vehiculos;
