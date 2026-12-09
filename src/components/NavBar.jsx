import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import CartWidget from './CartWidget';

export default function NavBar() {
  const { usuario, cerrarSesion } = useAuth();
  return (
    <nav style={{ display: 'flex', gap: '20px', padding: '10px', backgroundColor: '#eee', alignItems: 'center', flexWrap: 'wrap'}}>
      <Link to="/">Inicio</Link>
      <Link to="/productos">Productos</Link>
      <Link to="/nosotros">Nosotros</Link>
      {usuario ? (
        <>
          <Link to="/gestion">Gestión</Link>
          <span style={{ fontSize: '0.85rem', color: '#333' }}>{usuario.email}</span>
          <button onClick={cerrarSesion} style={{ cursor: 'pointer' }}>
            Cerrar sesión
          </button>
        </>
      ) : (
      <Link to="/login">Iniciar sesión</Link>
      )}
      <CartWidget />
    </nav>
  );
}