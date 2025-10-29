// src/components/Gallery.jsx
import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';

export default function Gallery() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const q = query(collection(db, 'gallery'), orderBy('uploadedAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setItems(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  return (
    <div style={{ margin: '40px 0' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px', color: 'white' }}>Galería</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        {items.map((item) => (
          <div key={item.id} style={{ borderRadius: '15px', overflow: 'hidden', boxShadow: '0 5px 20px rgba(0,0,0,0.2)' }}>
            {item.type === 'video' ? (
              <video src={item.url} controls style={{ width: '100%', height: 'auto' }} />
            ) : (
              <img src={item.url} alt={item.name} style={{ width: '100%', height: 'auto' }} />
            )}
            <p style={{ padding: '10px', background: 'rgba(0,0,0,0.5)', color: 'white', textAlign: 'center' }}>
              {item.name}
            </p>
          </div>
        ))}
      </div>
      {items.length === 0 && <p style={{ textAlign: 'center', color: 'white' }}>¡Sube tu primera foto!</p>}
    </div>
  );
}