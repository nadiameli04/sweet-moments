import React from 'react';
import { formatCurrency } from '../../utils/storage';

/**
 * Fila individual de producto dentro del carrito de compras.
 */
export default function CartItem({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}) {
  const lineTotal = item.price * item.quantity;

  return (
    <article className="cart-item">
      <div className="cart-item-image">
        <img src={item.image} alt={item.name} />
      </div>

      <div className="cart-item-info">
        <span className="cart-item-category">{item.category}</span>
        <h3>{item.name}</h3>
        <p className="cart-item-unit-price">
          Precio unitario: {formatCurrency(item.price)}
        </p>
      </div>

      <div className="cart-item-actions">
        <div className="qty-control" aria-label={`Cantidad de ${item.name}`}>
          <button
            type="button"
            className="qty-btn"
            onClick={() => onDecrease(item.id)}
            aria-label={`Disminuir cantidad de ${item.name}`}
          >
            −
          </button>
          <span className="qty-value">{item.quantity}</span>
          <button
            type="button"
            className="qty-btn"
            onClick={() => onIncrease(item.id)}
            aria-label={`Aumentar cantidad de ${item.name}`}
          >
            +
          </button>
        </div>

        <div className="cart-item-subtotal">
          <small>Subtotal</small>
          <strong>{formatCurrency(lineTotal)}</strong>
        </div>

        <button
          type="button"
          className="cart-remove-btn"
          onClick={() => onRemove(item.id)}
          aria-label={`Eliminar ${item.name} del carrito`}
        >
          Eliminar
        </button>
      </div>
    </article>
  );
}
