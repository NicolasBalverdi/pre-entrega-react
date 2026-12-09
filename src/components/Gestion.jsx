import { useState, useEffect } from 'react';
import {collection, getDocs, addDoc, updateDoc, deleteDoc, doc,} from 'firebase/firestore';
import { db } from '../firebase/config';
import Cupones from './Cupones';

const ESTADO_INICIAL = {
  nombre: '',
  precio: '',
  stock: '',
  imagen: '',
  descripcion: '',
  oferta: false,
};

export default function Gestion() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [form, setForm] = useState(ESTADO_INICIAL);
  const [errores, setErrores] = useState({});
  const [editandoId, setEditandoId] = useState(null);
  const [productoAEliminar, setProductoAEliminar] = useState(null);
  const [mensaje, setMensaje] = useState('');

  const cargarProductos = async () => {
    setCargando(true);
    try {
      const snapshot = await getDocs(collection(db, 'productos'));
      const lista = snapshot.docs.map((documento) => ({
        id: documento.id,
        ...documento.data(),
      }));
      setProductos(lista);
    } catch (err) {
      console.error('Error al leer productos:', err);
      setMensaje('No se pudieron cargar los productos.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
    ...prev,
    [name]: type === 'checkbox' ? checked : value,
    }));
};

  const validarFormulario = () => {
    const nuevosErrores = {};

    if (!form.nombre.trim()) {
      nuevosErrores.nombre = 'El nombre es obligatorio.';
    }
    if (!form.precio || Number(form.precio) <= 0) {
      nuevosErrores.precio = 'El precio debe ser mayor a 0.';
    }
    if (form.stock === '' || Number(form.stock) < 0) {
      nuevosErrores.stock = 'El stock no puede ser negativo.';
    }
    if (!form.imagen.trim()) {
      nuevosErrores.imagen = 'Indica una ruta o URL de imagen (ej. /images/Mouse.webp).';
    }
    if (form.descripcion.trim().length < 10) {
      nuevosErrores.descripcion = 'La descripción debe tener al menos 10 caracteres.';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje('');

    if (!validarFormulario()) return;

    const datosProducto = {
    nombre: form.nombre.trim(),
    precio: Number(form.precio),
    stock: Number(form.stock),
    imagen: form.imagen.trim(),
    descripcion: form.descripcion.trim(),
    oferta: Boolean(form.oferta),
    };

    try {
    if (editandoId) {
        const docRef = doc(db, 'productos', editandoId);
        await updateDoc(docRef, datosProducto);
        setMensaje('Producto actualizado correctamente.');
    } else {
        await addDoc(collection(db, 'productos'), datosProducto);
        setMensaje('Producto agregado correctamente.');
    }

    setForm(ESTADO_INICIAL);
    setEditandoId(null);
    setErrores({});
    await cargarProductos();
    } catch (err) {
    console.error('Error al guardar:', err);
    setMensaje('Ocurrió un error al guardar el producto en Firebase.');
    }
};

const iniciarEdicion = (producto) => {
    setEditandoId(producto.id);
    setForm({
    nombre: producto.nombre || '',
    precio: producto.precio ?? '',
    stock: producto.stock ?? '',
    imagen: producto.imagen || '',
    descripcion: producto.descripcion || '',
    oferta: Boolean(producto.oferta),
    });
    setErrores({});
    setMensaje('');
};

const cancelarEdicion = () => {
    setEditandoId(null);
    setForm(ESTADO_INICIAL);
    setErrores({});
};

const confirmarEliminacion = async () => {
    if (!productoAEliminar) return;

    try {
    await deleteDoc(doc(db, 'productos', productoAEliminar.id));
    setMensaje(`"${productoAEliminar.nombre}" fue eliminado.`);
    setProductoAEliminar(null);
    await cargarProductos();
    } catch (err) {
    console.error('Error al eliminar:', err);
    setMensaje('Ocurrió un error al eliminar el producto.');
    }
};

return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
    <h2>Gestión de Productos (CRUD)</h2>

    {mensaje && (
        <p style={{ padding: '10px', backgroundColor: '#1f4e3d', color: 'white', borderRadius: '4px' }}>
        {mensaje}
        </p>
    )}

    <form
        onSubmit={handleSubmit}
        style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        border: '1px solid #555',
        padding: '15px',
        marginBottom: '30px',
        }}
    >
        <h3>{editandoId ? 'Editar Producto' : 'Nuevo Producto'}</h3>

        <input
        type="text"
        name="nombre"
        placeholder="Nombre del producto"
        value={form.nombre}
        onChange={handleChange}
        />
        {errores.nombre && <small style={{ color: '#ff6b6b' }}>{errores.nombre}</small>}

        <input
        type="number"
        name="precio"
        placeholder="Precio"
        value={form.precio}
        onChange={handleChange}
        />
        {errores.precio && <small style={{ color: '#ff6b6b' }}>{errores.precio}</small>}

        <input
        type="number"
        name="stock"
        placeholder="Stock disponible"
        value={form.stock}
        onChange={handleChange}
        />
        {errores.stock && <small style={{ color: '#ff6b6b' }}>{errores.stock}</small>}

        <input
        type="text"
        name="imagen"
        placeholder="Ruta de imagen (ej: /images/Mouse.webp o URL https://...)"
        value={form.imagen}
        onChange={handleChange}
        />
        {errores.imagen && <small style={{ color: '#ff6b6b' }}>{errores.imagen}</small>}

        <textarea
        name="descripcion"
        placeholder="Descripción (mínimo 10 caracteres)"
        rows="3"
        value={form.descripcion}
        onChange={handleChange}
        />
        {errores.descripcion && <small style={{ color: '#ff6b6b' }}>{errores.descripcion}</small>}

        <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <input
        type="checkbox"
        name="oferta"
        checked={form.oferta}
        onChange={handleChange}
        />
        Producto en oferta
        </label>

        <div style={{ display: 'flex', gap: '10px' }}>
        <button type="submit" style={{ padding: '8px 14px', cursor: 'pointer' }}>
            {editandoId ? 'Guardar cambios' : 'Agregar producto'}
        </button>

        {editandoId && (
            <button type="button" onClick={cancelarEdicion} style={{ padding: '8px 14px', cursor: 'pointer' }}>
            Cancelar edición
            </button>
        )}
        </div>
    </form>

    <h3>Productos en Firestore</h3>
    {cargando ? (
        <p>Cargando lista...</p>
    ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {productos.map((prod) => (
            <div
            key={prod.id}
            style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '10px',
                border: '1px solid #444',
                padding: '10px',
            }}
            >
            <div>
                <strong>{prod.nombre}</strong> — ${prod.precio} (Stock: {prod.stock})
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => iniciarEdicion(prod)} style={{ cursor: 'pointer' }}>
                Editar
                </button>
                <button
                onClick={() => setProductoAEliminar(prod)}
                style={{ backgroundColor: '#d9534f', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
                >
                Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {productoAEliminar && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div style={{ backgroundColor: '#222', color: 'white', padding: '20px', borderRadius: '8px', maxWidth: '400px' }}>
            <h4>Confirmar eliminación</h4>
            <p>¿Seguro que deseas eliminar <strong>{productoAEliminar.nombre}</strong> de Firestore?</p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '15px' }}>
              <button onClick={() => setProductoAEliminar(null)} style={{ cursor: 'pointer' }}>
                Cancelar
              </button>
              <button
                onClick={confirmarEliminacion}
                style={{ backgroundColor: '#d9534f', color: 'white', border: 'none', padding: '6px 12px', cursor: 'pointer' }}
              >
                Sí, eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    <Cupones/>
    </div>
  );
}