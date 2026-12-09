import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';

export default function Nosotros() {
const [equipo, setEquipo] = useState([]);
const [cargando, setCargando] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
    getDocs(collection(db, 'equipo'))
    .then((snapshot) => {
        const lista = snapshot.docs.map((documento) => ({
        id: documento.id,
        ...documento.data(),
        }));
        setEquipo(lista);
    })
    .catch((err) => {
        console.error('Error al cargar equipo:', err);
        setError('No se pudo cargar la información del equipo.');
    })
    .finally(() => {
        setCargando(false);
    });
}, []);

if (cargando) return <p>Cargando equipo...</p>;
if (error) return <p>{error}</p>;
if (equipo.length === 0) return <p>No hay integrantes cargados en Firestore.</p>;

return (
    <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
    <h2>Nuestro Equipo</h2>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center', marginTop: '20px' }}>
        {equipo.map((miembro) => (
        <div
            key={miembro.id}
            style={{
            border: '1px solid #555',
            borderRadius: '8px',
            padding: '20px',
            width: '200px',
            }}
        >
            <h3>{miembro.nombre}</h3>
            <p>{miembro.cargo}</p>
        </div>
        ))}
    </div>
    </div>
);
}