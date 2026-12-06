import React from 'react';
import { formatCurrency } from '../../utils/storage';
import './InicioSection.css';

/**
 * SECCIÓN 1: INICIO (Rama sugerida: feature/inicio)
 * Presentación de la pastelería, banner principal, postres destacados
 * y acceso directo para explorar el catálogo completo.
 */
export default function InicioSection({
  featuredProducts,
  onExploreCatalog,
  onGoToOrders,
  onAddToCart,
}) {
  return (
    <section className="inicio-section fade-in">
      {/* Banner Principal */}
      <div className="hero-wrapper">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="section-eyebrow">Pastelería Artesanal · Desde 2020</span>
            <h1 className="hero-title">
              Endulza cada celebración con <span>Sweet Moments</span>
            </h1>
            <p className="hero-description">
              Preparamos pasteles, cupcakes, brownies, cheesecakes y galletas
              recién horneados con ingredientes seleccionados, recetas caseras y
              una presentación delicada para tus momentos más especiales.
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onExploreCatalog('Todos')}
              >
                Explorar el catálogo
                <span aria-hidden="true">→</span>
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={onGoToOrders}
              >
                Consultar mis pedidos
              </button>
            </div>

            <div className="hero-metrics">
              <div>
                <strong>100%</strong>
                <span>Artesanal</span>
              </div>
              <div>
                <strong>5 líneas</strong>
                <span>De repostería</span>
              </div>
              <div>
                <strong>Entrega</strong>
                <span>Tienda y domicilio</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <img
                src="/images/hero-bakery.jpg"
                alt="Mesa de pastelería artesanal Sweet Moments con pastel rosa, cupcakes y repostería"
              />
            </div>
            <div className="hero-floating-card">
              <span className="floating-dot" aria-hidden="true" />
              <div>
                <strong>Horneado hoy</strong>
                <small>Frescura garantizada en cada pedido</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pilares de la pastelería */}
      <div className="container pillars-grid">
        <article className="pillar-card">
          <div className="pillar-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 21c4.5-2.5 7-6.2 7-10.5A7 7 0 0 0 5 10.5C5 14.8 7.5 18.5 12 21Z" />
              <path d="M12 10.5v4" />
            </svg>
          </div>
          <h3>Ingredientes Frescos</h3>
          <p>
            Mantequilla real, fruta fresca de temporada y chocolate belga en cada
            preparación.
          </p>
        </article>

        <article className="pillar-card">
          <div className="pillar-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
          </div>
          <h3>Horneado al Día</h3>
          <p>
            Elaboramos cada pedido bajo solicitud para conservar la suavidad,
            aroma y textura ideal.
          </p>
        </article>

        <article className="pillar-card">
          <div className="pillar-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="8" width="18" height="12" rx="2" />
              <path d="M12 8v12" />
              <path d="M3 12h18" />
              <path d="M8.5 8a2.5 2.5 0 1 1 3.5-2.3A2.5 2.5 0 1 1 15.5 8" />
            </svg>
          </div>
          <h3>Empaque de Regalo</h3>
          <p>
            Cajas pastel diseñadas para proteger tus postres y sorprender desde
            el primer instante.
          </p>
        </article>
      </div>

      {/* Postres Destacados */}
      <div className="container featured-block">
        <div className="section-header">
          <span className="section-eyebrow">Favoritos de la casa</span>
          <h2 className="section-title">Postres Destacados</h2>
          <p className="section-subtitle">
            Una selección especial de las creaciones más pedidas por nuestros clientes.
          </p>
        </div>

        <div className="featured-grid">
          {featuredProducts.map((product) => (
            <article key={product.id} className="featured-card">
              <div className="featured-img-wrap">
                <img src={product.image} alt={product.name} loading="lazy" />
                <span className="featured-category">{product.category}</span>
              </div>
              <div className="featured-body">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="featured-footer">
                  <span className="featured-price">
                    {formatCurrency(product.price)}
                  </span>
                  <button
                    type="button"
                    className="btn btn-soft btn-sm"
                    onClick={() => onAddToCart(product)}
                  >
                    + Agregar
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="featured-cta">
          <button
            type="button"
            className="btn btn-pink"
            onClick={() => onExploreCatalog('Todos')}
          >
            Ver todo el catálogo de postres
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      {/* Presentación de la Pastelería */}
      <div className="container">
        <div className="story-banner">
          <div className="story-text">
            <span className="section-eyebrow">Nuestra esencia</span>
            <h2>Repostería hecha con calma, detalle y sabor inolvidable</h2>
            <p>
              En <strong>Sweet Moments</strong> creemos que un postre bien hecho
              reúne a las personas. Desde un detalle espontáneo con galletas
              tibias hasta el pastel central de un cumpleaños, cuidamos cada
              receta para ofrecerte equilibrio perfecto entre dulzura y suavidad.
            </p>
          </div>
          <div className="story-categories">
            {['Pasteles', 'Cupcakes', 'Brownies', 'Cheesecakes', 'Galletas'].map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  className="story-pill"
                  onClick={() => onExploreCatalog(cat)}
                >
                  Explorar {cat}
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
