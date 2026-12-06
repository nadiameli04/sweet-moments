import React from 'react';
import { formatCurrency } from '../../utils/storage';
import CartItem from './CartItem';
import './CarritoSection.css';

/**
 * SECCIÓN 3: CARRITO (Rama sugerida: feature/carrito)
 * Muestra los productos seleccionados, permite aumentar/disminuir cantidades,
 * eliminar productos y calcula el total automáticamente.
 */
export default function CarritoSection({
  cartItems,
  cartSubtotal,
  cartCount,
  onIncreaseQty,
  onDecreaseQty,
  onRemoveItem,
  onClearCart,
  onGoToCatalog,
  onGoToOrders,
}) {
  return (
    <section className="carrito-section fade-in">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Tu Selección</span>
          <h1 className="section-title">Carrito de Compras</h1>
          <p className="section-subtitle">
            Revisa tus postres elegidos, ajusta las cantidades y continúa para
            programar tu pedido.
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="cart-empty-card">
            <div className="cart-empty-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="20" r="1.5" />
                <circle cx="17" cy="20" r="1.5" />
                <path d="M3 4h2l2.4 11.2a1.5 1.5 0 0 0 1.47 1.2h8.6a1.5 1.5 0 0 0 1.45-1.13L21 7H6" />
              </svg>
            </div>
            <h2>Tu carrito está vacío</h2>
            <p>
              Explora nuestro catálogo y agrega pasteles, cupcakes, brownies,
              cheesecakes o galletas para comenzar tu pedido.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={onGoToCatalog}
            >
              Ir al catálogo
            </button>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items-panel">
              <div className="cart-panel-header">
                <h2>
                  Productos seleccionados ({cartCount}{' '}
                  {cartCount === 1 ? 'unidad' : 'unidades'})
                </h2>
                <button
                  type="button"
                  className="cart-clear-btn"
                  onClick={onClearCart}
                >
                  Vaciar carrito
                </button>
              </div>

              <div className="cart-items-list">
                {cartItems.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onIncrease={onIncreaseQty}
                    onDecrease={onDecreaseQty}
                    onRemove={onRemoveItem}
                  />
                ))}
              </div>
            </div>

            <aside className="cart-summary-card">
              <h2>Resumen del Carrito</h2>

              <div className="summary-rows">
                <div className="summary-row">
                  <span>Artículos ({cartCount})</span>
                  <span>{formatCurrency(cartSubtotal)}</span>
                </div>
                <div className="summary-row">
                  <span>Empaque artesanal</span>
                  <span className="summary-free">Incluido</span>
                </div>
                <div className="summary-row summary-note">
                  <span>Entrega</span>
                  <span>Se elige en Pedidos</span>
                </div>
              </div>

              <div className="summary-total">
                <span>Total estimado</span>
                <strong>{formatCurrency(cartSubtotal)}</strong>
              </div>

              <div className="summary-actions">
                <button
                  type="button"
                  className="btn btn-primary full-width"
                  onClick={onGoToOrders}
                >
                  Continuar al pedido
                  <span aria-hidden="true">→</span>
                </button>
                <button
                  type="button"
                  className="btn btn-outline full-width"
                  onClick={onGoToCatalog}
                >
                  Agregar más postres
                </button>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
