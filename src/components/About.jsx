// src/components/About.jsx
export default function About() {
  return (
    <div style={{ 
      background: 'rgba(255,255,255,0.2)', 
      padding: '30px', 
      borderRadius: '20px', 
      margin: '20px 0', 
      textAlign: 'center' 
    }}>
      <h2 style={{ marginBottom: '20px', color: 'white' }}>Sobre Mí</h2>
      <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: 'white' }}>
        ¡Hola! Soy Valen, una fotógrafa apasionada por capturar momentos únicos y llenos de emoción. 
        Con años de experiencia en sesiones de retrato, eventos y paisajes, creo arte visual que cuenta historias.
      </p>
      <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: 'white' }}>
        Mi estilo es fresco, juvenil y lleno de colores vibrantes. ¡Explora mi galería y contacta para tu próxima sesión!
      </p>
    </div>
  );
}