import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function CartView() {
  const { cart, removeFromCart, clearCart, cartTotal } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h2>Tu carrito está vacío</h2>
        <Link to="/productos" style={{ color: 'blue', textDecoration: 'underline' }}>
          Volver a la tienda
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Detalle de tu Carrito</h2>

      <div style={{ border: '1px solid #ccc', padding: '20px' }}>
        {cart.map((item) => (
          <div
            key={item.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '10px',
              borderBottom: '1px solid #eee',
              padding: '10px 0',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <img
                src={item.imagen}
                alt={item.nombre}
                style={{ width: '50px', height: '50px', objectFit: 'cover' }}
              />
              <div>
                <h4>{item.nombre}</h4>
                <p>Cantidad: {item.cantidad}</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <p>Subtotal: ${item.precio * item.cantidad}</p>
              <button
                onClick={() => removeFromCart(item.id)}
                style={{ backgroundColor: '#d9534f', color: 'white', border: 'none', padding: '6px 10px', cursor: 'pointer' }}
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginTop: '20px' }}>
        <button
          onClick={clearCart}
          style={{ backgroundColor: '#555', color: 'white', border: 'none', padding: '8px 14px', cursor: 'pointer' }}
        >
          Vaciar carrito
        </button>
        <h3>Total a pagar: ${cartTotal}</h3>
      </div>
    </div>
  );
}