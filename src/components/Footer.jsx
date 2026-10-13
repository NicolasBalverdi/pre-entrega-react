export default function Footer() {
  return (
    <footer style={{ marginTop: '50px', padding: '20px', backgroundColor: '#333', color: 'white' }}>
      <div className="empresa-info">
        <h3>Mi Tienda S.A.</h3>
        <p>Tu lugar de compras favorito.</p>
      </div>
      
      <div className="tarjetas-personas" style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        <div className="tarjeta">
          <h4>Juan Pérez</h4>
          <p>CEO</p>
        </div>
        <div className="tarjeta">
          <h4>Ana Gómez</h4>
          <p>CTO</p>
        </div>
        <div className="tarjeta">
          <h4>Carlos López</h4>
          <p>Lead Developer</p>
        </div>
      </div>
    </footer>
  );
}