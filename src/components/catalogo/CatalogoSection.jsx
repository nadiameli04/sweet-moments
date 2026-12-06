import React, { useMemo, useState } from 'react';
import { CATEGORIES } from '../../data/products';
import ProductCard from './ProductCard';
import './CatalogoSection.css';

/**
 * SECCIÓN 2: CATÁLOGO (Rama sugerida: feature/catalogo)
 * Muestra pasteles, cupcakes, brownies, cheesecakes y galletas
 * con filtros por categoría, búsqueda y botón para agregar al carrito.
 */
export default function CatalogoSection({
  products,
  cartItems,
  selectedCategory,
  onSelectCategory,
  onAddToCart,
}) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'Todos' || product.category === selectedCategory;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchTerm]);

  const getCartQuantity = (productId) => {
    const found = cartItems.find((item) => item.id === productId);
    return found ? found.quantity : 0;
  };

  return (
    <section className="catalogo-section fade-in">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Menú Artesanal</span>
          <h1 className="section-title">Nuestro Catálogo de Postres</h1>
          <p className="section-subtitle">
            Elige entre pasteles, cupcakes, brownies, cheesecakes y galletas
            recién horneados para armar tu pedido ideal.
          </p>
        </div>

        {/* Barra de filtros y búsqueda */}
        <div className="catalog-controls">
          <div className="category-filters" role="tablist" aria-label="Filtrar por categoría">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`category-pill ${
                  selectedCategory === category ? 'active' : ''
                }`}
                onClick={() => onSelectCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="catalog-search">
            <label htmlFor="catalog-search-input" className="sr-only">
              Buscar postre
            </label>
            <input
              id="catalog-search-input"
              type="search"
              placeholder="Buscar postre o sabor..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>
        </div>

        <p className="catalog-results-count">
          Mostrando <strong>{filteredProducts.length}</strong>{' '}
          {filteredProducts.length === 1 ? 'postre' : 'postres'}
          {selectedCategory !== 'Todos' ? ` en ${selectedCategory}` : ''}
        </p>

        {filteredProducts.length === 0 ? (
          <div className="catalog-empty">
            <h3>No encontramos postres con esa búsqueda</h3>
            <p>
              Prueba con otro sabor o restablece los filtros para explorar todo
              nuestro menú.
            </p>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                setSearchTerm('');
                onSelectCategory('Todos');
              }}
            >
              Ver todos los postres
            </button>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                quantityInCart={getCartQuantity(product.id)}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
