import { Link } from 'react-router-dom';
export default function Item({ producto }) {
  return (
    <div className="tarjeta-producto" style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', width: '200px', textAlign: 'center' }}>
      <h3>{producto.nombre}</h3>
      
      {}
      <img 
        src={producto.imagen} 
        alt={producto.nombre} 
        style={{ width: '100%', height: '150px', objectFit: 'cover' }}
      />
      
      <p>Precio: ${producto.precio}</p>
      
      {}
      <Link to={`/producto/${producto.id}`} style={{ display: 'block', marginTop: '10px', padding: '5px', backgroundColor: '#8DE2D6', color: 'black', textDecoration: 'none' }}>
        Ver Detalle
      </Link>
    </div>
  );
}