import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function CartWidget() {
  const { cartQuantity } = useContext(CartContext);

  return (
    <Link to="/carrito" className="cart-widget">
      🛒
      {cartQuantity > 0 && <span className="badge">{cartQuantity}</span>}
    </Link>
  );
}