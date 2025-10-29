// src/App.jsx
import { useState, useEffect } from 'react';
import { auth } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import Login from './components/Login';
import AdminPanel from './components/AdminPanel';
import Gallery from './components/Gallery';
import About from './components/About';
import Certifications from './components/Certifications';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = () => {
    setUser(auth.currentUser);
  };

  const handleLogout = () => {
    signOut(auth);
  };

  if (loading) {
    return <div style={center}>Cargando...</div>;
  }

  return (
    <div style={container}>
      <header style={header}>
        <h1>Valen Fotografía</h1>
        {user && (
          <button onClick={handleLogout} style={logoutBtn}>
            Cerrar Sesión
          </button>
        )}
      </header>

      <main style={{ padding: '20px 0' }}>
        {!user ? (
          <Login onLogin={handleLogin} />
        ) : (
          <>
            <AdminPanel />
            <Gallery />
            <About />
            <Certifications />
          </>
        )}
      </main>
    </div>
  );
}

// ESTILOS
const container = {
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #ff9a9e, #fad0c4)',
  color: 'white',
  fontFamily: 'Arial, sans-serif'
};

const header = {
  padding: '30px',
  textAlign: 'center',
  position: 'relative'
};

const logoutBtn = {
  position: 'absolute',
  top: '20px',
  right: '20px',
  padding: '10px 20px',
  background: '#ff6b6b',
  color: 'white',
  border: 'none',
  borderRadius: '50px',
  cursor: 'pointer'
};

const center = {
  textAlign: 'center',
  padding: '20px'
};