import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Vehiculos from './components/Vehiculos';
import Compra from './components/Compra';
import Pago from './components/Pago';
import Confirmacion from './components/Confirmacion';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/vehiculos" element={<Vehiculos />} />
          <Route path="/compra/:id" element={<Compra />} />
          <Route path="/pago/:id" element={<Pago />} />
          <Route path="/confirmacion" element={<Confirmacion />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
