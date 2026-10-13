import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function CartView() {
  const { cart } = useContext(CartContext);
  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h2>Tu carrito está vacío 😔</h2>
        <Link to="/productos" style={{ color: 'blue', textDecoration: 'underline' }}>
          Volver a la tienda
        </Link>
      </div>
    );
  }

  const precioTotal = cart.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);

  return (
    <div>
      <h2>Detalle de tu Carrito</h2>
      
      <div style={{ border: '1px solid #ccc', padding: '20px' }}>
        {cart.map((item) => (
          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', padding: '10px 0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <img src={item.imagen} alt={item.nombre} style={{ width: '50px', height: '50px', objectFit: 'cover' }} />
              <div>
                <h4>{item.nombre}</h4>
                <p>Cantidad: {item.cantidad}</p>
              </div>
            </div>
            <p>Subtotal: ${item.precio * item.cantidad}</p>
          </div>
        ))}
      </div>

      <h3 style={{ textAlign: 'right', marginTop: '20px' }}>Total a pagar: ${precioTotal}</h3>
    </div>
  );
}