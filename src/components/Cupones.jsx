import { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase/config';

export default function Cupones() {
const [cupones, setCupones] = useState([]);
const [cargando, setCargando] = useState(true);
const [codigo, setCodigo] = useState('');
const [descuento, setDescuento] = useState('');
const [error, setError] = useState('');
const [mensaje, setMensaje] = useState('');

const cargarCupones = async () => {
    setCargando(true);
    try {
    const snapshot = await getDocs(collection(db, 'cupones'));
    const lista = snapshot.docs.map((documento) => ({
        id: documento.id,
        ...documento.data(),
    }));
    setCupones(lista);
    } catch (err) {
    console.error('Error al cargar cupones:', err);
    setError('No se pudieron cargar los cupones.');
    } finally {
    setCargando(false);
    }
};

useEffect(() => {
    cargarCupones();
}, []);

const handleCrear = async (e) => {
    e.preventDefault();
    setError('');
    setMensaje('');

    const codigoLimpio = codigo.trim().toUpperCase();
    const valorDescuento = Number(descuento);

    if (!codigoLimpio) {
    setError('El código del cupón es obligatorio.');
    return;
    }
    if (!valorDescuento || valorDescuento <= 0 || valorDescuento > 100) {
    setError('El descuento debe ser un número entre 1 y 100.');
    return;
    }

    try {
    await addDoc(collection(db, 'cupones'), {
        codigo: codigoLimpio,
        descuento: valorDescuento,
    });
    setCodigo('');
    setDescuento('');
    setMensaje(`Cupón ${codigoLimpio} creado correctamente.`);
    await cargarCupones();
    } catch (err) {
    console.error('Error al crear cupón:', err);
    setError('No se pudo crear el cupón en Firebase.');
    }
};

const handleEliminar = async (id, cod) => {
    setError('');
    setMensaje('');
    try {
    await deleteDoc(doc(db, 'cupones', id));
    setMensaje(`Cupón ${cod} eliminado.`);
    await cargarCupones();
    } catch (err) {
    console.error('Error al eliminar cupón:', err);
    setError('No se pudo eliminar el cupón.');
    }
};

return (
    <div style={{ marginTop: '40px', borderTop: '1px solid #555', paddingTop: '20px' }}>
    <h2>Gestión de Cupones</h2>

    {mensaje && <p style={{ color: '#4ade80' }}>{mensaje}</p>}
    {error && <p style={{ color: '#ff6b6b' }}>{error}</p>}

    <form onSubmit={handleCrear} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
        <input
        type="text"
        placeholder="Código (ej: DESC10)"
        value={codigo}
        onChange={(e) => setCodigo(e.target.value)}
        />
        <input
        type="number"
        placeholder="Descuento (%)"
        value={descuento}
        onChange={(e) => setDescuento(e.target.value)}
        />
        <button type="submit" style={{ padding: '6px 14px', cursor: 'pointer' }}>
        Crear cupón
        </button>
    </form>

    {cargando ? (
        <p>Cargando cupones...</p>
    ) : cupones.length === 0 ? (
        <p>No hay cupones cargados.</p>
    ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {cupones.map((cupon) => (
            <div
            key={cupon.id}
            style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                border: '1px solid #444',
                padding: '10px',
            }}
            >
            <span>
                <strong>{cupon.codigo}</strong> — {cupon.descuento}% de descuento
            </span>
            <button
                onClick={() => handleEliminar(cupon.id, cupon.codigo)}
                style={{ backgroundColor: '#d9534f', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
            >
                Eliminar
            </button>
            </div>
        ))}
        </div>
    )}
    </div>
);
}