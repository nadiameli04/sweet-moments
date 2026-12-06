import React, { useState } from 'react';
import './Layout.css';

const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'catalogo', label: 'Catálogo' },
  { id: 'carrito', label: 'Carrito' },
  { id: 'pedidos', label: 'Pedidos' },
];

export default function Navbar({
  activeSection,
  onNavigate,
  cartCount,
  ordersCount,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSelect = (sectionId) => {
    onNavigate(sectionId);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button
          type="button"
          className="brand"
          onClick={() => handleSelect('inicio')}
          aria-label="Ir al inicio de Sweet Moments"
        >
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 13h14l-1.5 7.5a1.5 1.5 0 0 1-1.47 1.2H7.97a1.5 1.5 0 0 1-1.47-1.2L5 13Z" />
              <path d="M4.5 13a3 3 0 0 1 1.1-5.8A3.8 3.8 0 0 1 12 4.5a3.8 3.8 0 0 1 6.4 2.7 3 3 0 0 1 1.1 5.8" />
              <circle cx="12" cy="4.2" r="1.4" fill="currentColor" stroke="none" />
            </svg>
          </span>
          <span className="brand-text">
            <strong>Sweet Moments</strong>
            <small>Pastelería Artesanal</small>
          </span>
        </button>

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Abrir menú de navegación"
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-link ${isActive ? 'active' : ''}`}
                onClick={() => handleSelect(item.id)}
              >
                <span>{item.label}</span>
                {item.id === 'carrito' && (
                  <span className={`nav-badge ${cartCount > 0 ? 'has-items' : ''}`}>
                    {cartCount}
                  </span>
                )}
                {item.id === 'pedidos' && ordersCount > 0 && (
                  <span className="nav-badge subtle">{ordersCount}</span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
