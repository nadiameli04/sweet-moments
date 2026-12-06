import React from 'react';
import { formatCurrency } from '../../utils/storage';

/**
 * Tarjeta individual de producto dentro del catálogo.
 */
export default function ProductCard({ product, quantityInCart, onAddToCart }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="product-category-tag">{product.category}</span>
        {quantityInCart > 0 && (
          <span className="product-in-cart-tag">En carrito: {quantityInCart}</span>
        )}
      </div>

      <div className="product-card-body">
        <div className="product-meta">
          <span className="product-servings">{product.servings}</span>
        </div>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>

        <div className="product-card-footer">
          <div className="product-price-block">
            <small>Precio</small>
            <strong className="product-price">{formatCurrency(product.price)}</strong>
          </div>

          <button
            type="button"
            className="btn btn-primary product-add-btn"
            onClick={() => onAddToCart(product)}
          >
            Agregar al carrito
          </button>
        </div>
      </div>
    </article>
  );
}
