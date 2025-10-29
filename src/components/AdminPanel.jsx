// src/components/AdminPanel.jsx
import { useState } from 'react';
import { storage, db } from '../firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { collection, addDoc } from 'firebase/firestore';
import { v4 as uuidv4 } from 'uuid';

export default function AdminPanel() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return setError('Selecciona un archivo');

    setUploading(true);
    setError('');
    setSuccess('');

    try {
      const fileRef = ref(storage, `gallery/${uuidv4()}-${file.name}`);
      await uploadBytes(fileRef, file);
      const url = await getDownloadURL(fileRef);

      // Guardar en Firestore
      await addDoc(collection(db, 'gallery'), {
        url,
        type: file.type.startsWith('video') ? 'video' : 'image',
        name: file.name,
        uploadedAt: new Date()
      });

      setSuccess('¡Archivo subido exitosamente!');
    } catch (err) {
      setError('Error al subir: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={{ 
      background: 'rgba(255,255,255,0.2)', 
      padding: '30px', 
      borderRadius: '20px', 
      margin: '20px 0', 
      textAlign: 'center' 
    }}>
      <h2 style={{ marginBottom: '20px', color: 'white' }}>Panel de Subida</h2>
      <form onSubmit={handleUpload} style={{ maxWidth: '400px', margin: '0 auto' }}>
        <input
          type="file"
          accept="image/*,video/*"
          onChange={(e) => setFile(e.target.files[0])}
          required
          style={{ width: '100%', padding: '10px', margin: '10px 0', borderRadius: '10px' }}
        />
        <button 
          type="submit" 
          disabled={uploading}
          style={{ 
            width: '100%', 
            padding: '15px', 
            background: uploading ? '#ccc' : '#ff6b6b', 
            color: 'white', 
            border: 'none', 
            borderRadius: '50px', 
            fontSize: '1.1rem' 
          }}
        >
          {uploading ? 'Subiendo...' : 'Subir Foto/Video'}
        </button>
      </form>
      {error && <p style={{ color: '#ff6b6b', marginTop: '10px' }}>{error}</p>}
      {success && <p style={{ color: '#4ecdc4', marginTop: '10px' }}>{success}</p>}
    </div>
  );
}