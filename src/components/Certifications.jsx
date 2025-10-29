// src/components/Certifications.jsx
export default function Certifications() {
  const certs = [
    { name: 'Certificado en Fotografía Digital', issuer: 'Instituto XYZ', year: '2023' },
    { name: 'Taller de Edición Avanzada', issuer: 'Adobe Certified', year: '2024' },
    { name: 'Especialista en Fotografía de Eventos', issuer: 'Universidad ABC', year: '2022' }
  ];

  return (
    <div style={{ 
      background: 'rgba(255,255,255,0.2)', 
      padding: '30px', 
      borderRadius: '20px', 
      margin: '20px 0' 
    }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px', color: 'white' }}>Certificaciones</h2>
      <ul style={{ listStyle: 'none', display: 'grid', gap: '10px' }}>
        {certs.map((cert, index) => (
          <li key={index} style={{ 
            background: 'rgba(0,0,0,0.3)', 
            padding: '15px', 
            borderRadius: '10px', 
            color: 'white' 
          }}>
            <strong>{cert.name}</strong> - {cert.issuer} ({cert.year})
          </li>
        ))}
      </ul>
    </div>
  );
}