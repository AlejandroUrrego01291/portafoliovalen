// src/components/Login.jsx
import { useState } from 'react';
import { auth } from '../firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isRegister) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      onLogin();
    } catch (err) {
      setError('Credenciales incorrectas');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '400px' }}>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        style={inputStyle}
      />
      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        style={inputStyle}
      />
      <button type="submit" style={btnStyle}>
        {isRegister ? 'Registrarse' : 'Iniciar Sesión'}
      </button>
      {error && <p style={{ color: '#ff6b6b', marginTop: '10px' }}>{error}</p>}
      <p style={{ marginTop: '15px', fontSize: '0.9rem' }}>
        <span onClick={() => setIsRegister(!isRegister)} style={{ color: '#fad0c4', cursor: 'pointer', textDecoration: 'underline' }}>
          {isRegister ? '¿Ya tienes cuenta? Inicia sesión' : '¿Primera vez? Regístrate'}
        </span>
      </p>
    </form>
  );
}

const inputStyle = {
  width: '100%',
  padding: '15px',
  margin: '10px 0',
  border: 'none',
  borderRadius: '50px',
  background: 'rgba(255,255,255,0.3)',
  color: 'white',
  fontSize: '1.1rem'
};

const btnStyle = {
  width: '100%',
  padding: '15px',
  background: '#4ecdc4',
  color: 'white',
  border: 'none',
  borderRadius: '50px',
  fontSize: '1.2rem',
  fontWeight: 'bold',
  cursor: 'pointer',
  marginTop: '10px'
};
