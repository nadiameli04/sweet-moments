import React from 'react';
import './Layout.css';

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h3>Sweet Moments</h3>
          <p>
            Repostería artesanal horneada cada mañana con ingredientes frescos,
            chocolate belga y el toque cálido que convierte cada celebración en un recuerdo dulce.
          </p>
        </div>

        <div className="footer-col">
          <h4>Secciones</h4>
          <ul>
            <li>
              <button type="button" onClick={() => onNavigate('inicio')}>
                Inicio
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('catalogo')}>
                Catálogo de Postres
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('carrito')}>
                Mi Carrito
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('pedidos')}>
                Realizar y Consultar Pedidos
              </button>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Horario y Contacto</h4>
          <p>Lunes a Sábado: 9:00 a 20:00 hrs</p>
          <p>Domingo: 10:00 a 16:00 hrs</p>
          <p>Av. de las Flores #245, Col. Jardín</p>
          <p>Tel: (55) 4820-9134</p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} Sweet Moments. Todos los derechos reservados.</span>
          <span>Proyecto académico colaborativo · React + Vite</span>
        </div>
      </div>
    </footer>
  );
}
