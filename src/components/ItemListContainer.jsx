import { useState, useEffect } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase/config';
import Item from './Item';

export default function ItemListContainer({ soloOfertas = false }) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setCargando(true);
    setError(null);

    const productosRef = collection(db, 'productos');
    const consulta = soloOfertas
      ? query(productosRef, where('oferta', '==', true))
      : productosRef;

    getDocs(consulta)
      .then((snapshot) => {
        const lista = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProductos(lista);
      })
      .catch((err) => {
        console.error('Error al cargar productos:', err);
        setError('No se pudieron cargar los productos desde Firebase.');
      })
      .finally(() => {
        setCargando(false);
      });
  }, [soloOfertas]);

  if (cargando) return <p>Cargando productos...</p>;
  if (error) return <p>{error}</p>;
  if (productos.length === 0) {
    return <p>{soloOfertas ? 'No hay productos en oferta por el momento.' : 'No hay productos cargados.'}</p>;
  }

  return (
    <div>
      <h2>{soloOfertas ? 'Productos en Oferta' : 'Catálogo de Productos'}</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
        {productos.map((prod) => (
          <Item key={prod.id} producto={prod} />
        ))}
      </div>
    </div>
  );
}