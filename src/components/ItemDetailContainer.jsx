import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

export default function ItemDetailContainer() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch('/data/productos.json')
      .then(res => res.json())
      .then(datos => {
        const productoEncontrado = datos.find(prod => prod.id.toString() === id);
        setProducto(productoEncontrado);
      })
      .finally(() => setCargando(false));
  }, [id]);

  if (cargando) return <p>Cargando detalle...</p>;
  if (!producto) return <p>Producto no encontrado.</p>;

  return (
    <div style={{ display: 'flex', gap: '20px', padding: '20px' }}>
      <img src={producto.imagen} alt={producto.nombre} style={{ width: '300px' }} />
      <div>
        <h2>{producto.nombre}</h2>
        <p>Precio: ${producto.precio}</p>
        <p>Stock disponible: {producto.stock}</p>
        
        {}
        <button 
          onClick={() => addToCart(producto, 1)}
          style={{ padding: '10px', backgroundColor: 'green', color: 'white', cursor: 'pointer', border: 'none' }}
        >
          Agregar al Carrito
        </button>

        <br /><br />
        <Link to="/productos">Volver al catálogo</Link>
      </div>
    </div>
  );
}