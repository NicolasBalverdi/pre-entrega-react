// src/components/ItemListContainer.jsx
import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';
import Item from './Item';

export default function ItemListContainer() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const productosRef = collection(db, 'productos');

    getDocs(productosRef)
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
  }, []);

  if (cargando) return <p>Cargando productos...</p>;
  if (error) return <p>{error}</p>;
  if (productos.length === 0) return <p>No hay productos cargados en Firestore.</p>;

  return (
    <div>
      <h2>Catálogo de Productos</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
        {productos.map((prod) => (
          <Item key={prod.id} producto={prod} />
        ))}
      </div>
    </div>
  );
}