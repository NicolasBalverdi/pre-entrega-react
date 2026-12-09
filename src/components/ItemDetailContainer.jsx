import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { CartContext } from '../context/CartContext';

export default function ItemDetailContainer() {
  const { id } = useParams();
  const { addToCart, getCantidadActual } = useContext(CartContext);

  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setCargando(true);
    setError(null);

    const docRef = doc(db, 'productos', id);

    getDoc(docRef)
      .then((resp) => {
        console.log('Respuesta de getDoc:', resp.exists(), resp.data());
        if (resp.exists()) {
          setProducto({ id: resp.id, ...resp.data() });
        } else {
          setError('Producto no encontrado.');
        }
      })
      .catch((err) => {
        console.error('Error al cargar detalle:', err);
        setError('Error al cargar el detalle desde Firebase.');
      })
      .finally(() => {
        setCargando(false);
      });
  }, [id]);

  if (cargando) return <p>Cargando detalle...</p>;
  if (error) return <p>{error}</p>;
  if (!producto) return <p>Producto no encontrado.</p>;

  const cantidadEnCarrito = getCantidadActual ? getCantidadActual(producto.id) : 0;
  const stockDisponible = producto.stock - cantidadEnCarrito;

  const handleAgregar = () => {
    if (stockDisponible > 0) {
      addToCart(producto, 1);
    }
  };

  return (
    <div style={{ display: 'flex', gap: '20px', padding: '20px', flexWrap: 'wrap', justifyContent: 'center'}}>
      <img src={producto.imagen} alt={producto.nombre} style={{ width: '300px', maxWidth: '100%', objectFit: 'cover' }} />
      <div>
        <h2>{producto.nombre}</h2>
        {producto.descripcion && <p>{producto.descripcion}</p>}
        <p>Precio: ${producto.precio}</p>
        <p>Stock total: {producto.stock}</p>
        <p>En tu carrito: {cantidadEnCarrito}</p>

        <button
          onClick={handleAgregar}
          disabled={stockDisponible <= 0}
          style={{
            padding: '10px',
            backgroundColor: stockDisponible > 0 ? 'green' : '#999',
            color: 'white',
            cursor: stockDisponible > 0 ? 'pointer' : 'not-allowed',
            border: 'none',
          }}
        >
          {stockDisponible > 0 ? 'Agregar al Carrito' : 'Sin stock disponible'}
        </button>

        <br /><br />
        <Link to="/productos">Volver al catálogo</Link>
      </div>
    </div>
  );
}