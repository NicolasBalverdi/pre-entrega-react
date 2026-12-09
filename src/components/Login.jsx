import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { iniciarSesion, registrar } = useAuth();
  const navigate = useNavigate();

  const [esRegistro, setEsRegistro] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  const traducirError = (codigo) => {
    switch (codigo) {
      case 'auth/invalid-credential':
        return 'Correo o contraseña incorrectos.';
      case 'auth/email-already-in-use':
        return 'Ese correo ya está registrado.';
      case 'auth/weak-password':
        return 'La contraseña debe tener al menos 6 caracteres.';
      case 'auth/invalid-email':
        return 'El formato del correo no es válido.';
      default:
        return 'No se pudo completar la operación. Intenta nuevamente.';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setEnviando(true);

    try {
      if (esRegistro) {
        await registrar(email, password);
      } else {
        await iniciarSesion(email, password);
      }
      navigate('/gestion');
    } catch (err) {
      console.error('Error de Auth:', err.code);
      setError(traducirError(err.code));
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '40px auto', padding: '20px', border: '1px solid #555' }}>
      <h2>{esRegistro ? 'Crear Cuenta' : 'Iniciar Sesión'}</h2>

      {error && <p style={{ color: '#ff6b6b' }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Contraseña (mínimo 6 caracteres)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={enviando} style={{ padding: '10px', cursor: 'pointer' }}>
          {enviando ? 'Procesando...' : esRegistro ? 'Registrarse' : 'Ingresar'}
        </button>
      </form>

      <button
        type="button"
        onClick={() => {
          setEsRegistro(!esRegistro);
          setError('');
        }}
        style={{ marginTop: '15px', background: 'none', border: 'none', color: '#61dafb', cursor: 'pointer', textDecoration: 'underline' }}
      >
        {esRegistro ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
      </button>
    </div>
  );
}