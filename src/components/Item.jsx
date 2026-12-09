import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

export default function Item({ producto }) {
  const { addToCart, getCantidadActual } = useContext(CartContext);

  const cantidadEnCarrito = getCantidadActual ? getCantidadActual(producto.id) : 0;
  const stockDisponible = producto.stock - cantidadEnCarrito;

  return (
    <div
      style={{
        border: '1px solid #555',
        borderRadius: '8px',
        padding: '15px',
        width: '240px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '10px',
        textAlign: 'center',
      }}
    >
      <div>
        <h3>{producto.nombre}</h3>
        <img
          src={producto.imagen}
          alt={producto.nombre}
          style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '4px' }}
        />
        <p>Precio: ${producto.precio}</p>
        <p style={{ fontSize: '0.85rem', color: '#aaa' }}>Stock disponible: {stockDisponible}</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <button
          onClick={() => stockDisponible > 0 && addToCart(producto, 1)}
          disabled={stockDisponible <= 0}
          style={{
            padding: '8px',
            backgroundColor: stockDisponible > 0 ? '#2e7d32' : '#777',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: stockDisponible > 0 ? 'pointer' : 'not-allowed',
          }}
        >
          {stockDisponible > 0 ? 'Agregar al carrito' : 'Sin stock'}
        </button>

        <Link
          to={`/producto/${producto.id}`}
          style={{
            padding: '8px',
            backgroundColor: '#76d7c4',
            color: '#111',
            textDecoration: 'none',
            borderRadius: '4px',
          }}
        >
          Ver detalle
        </Link>
      </div>
    </div>
  );
}