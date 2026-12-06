import React, { useEffect, useMemo, useRef, useState } from 'react';
import { PRODUCTS } from './data/products';
import {
  loadCart,
  loadOrders,
  saveCart,
  saveOrders,
} from './utils/storage';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Toast from './components/layout/Toast';
import InicioSection from './components/inicio/InicioSection';
import CatalogoSection from './components/catalogo/CatalogoSection';
import CarritoSection from './components/carrito/CarritoSection';
import PedidosSection from './components/pedidos/PedidosSection';
import './App.css';

export default function App() {
  const [activeSection, setActiveSection] = useState('inicio');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [cartItems, setCartItems] = useState(() => loadCart());
  const [orders, setOrders] = useState(() => loadOrders());
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  // Sincronizar carrito y pedidos con LocalStorage
  useEffect(() => {
    saveCart(cartItems);
  }, [cartItems]);

  useEffect(() => {
    saveOrders(orders);
  }, [orders]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message, type = 'success') => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ message, type });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3200);
  };

  // Productos destacados para la sección Inicio
  const featuredProducts = useMemo(
    () => PRODUCTS.filter((product) => product.featured),
    []
  );

  // Totales del carrito calculados automáticamente
  const cartCount = useMemo(
    () => cartItems.reduce((acc, item) => acc + item.quantity, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () => cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [cartItems]
  );

  // Acciones del carrito
  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });

    showToast(`"${product.name}" se agregó al carrito.`);
  };

  const handleIncreaseQty = (productId) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecreaseQty = (productId) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId) => {
    const target = cartItems.find((item) => item.id === productId);
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
    if (target) {
      showToast(`Se eliminó "${target.name}" del carrito.`, 'error');
    }
  };

  const handleClearCart = () => {
    setCartItems([]);
    showToast('El carrito ha sido vaciado.', 'error');
  };

  // Acciones de pedidos
  const handleSaveOrder = (newOrder) => {
    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
    showToast(`Pedido ${newOrder.code} guardado correctamente.`);
  };

  const handleDeleteOrder = (orderId) => {
    setOrders((prev) => prev.filter((order) => order.id !== orderId));
    showToast('Registro de pedido eliminado.', 'error');
  };

  // Navegación entre secciones
  const handleExploreCatalog = (category = 'Todos') => {
    setSelectedCategory(category);
    setActiveSection('catalogo');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (sectionId) => {
    setActiveSection(sectionId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        cartCount={cartCount}
        ordersCount={orders.length}
      />

      <main className="app-main">
        {activeSection === 'inicio' && (
          <InicioSection
            featuredProducts={featuredProducts}
            onExploreCatalog={handleExploreCatalog}
            onGoToOrders={() => handleNavigate('pedidos')}
            onAddToCart={handleAddToCart}
          />
        )}

        {activeSection === 'catalogo' && (
          <CatalogoSection
            products={PRODUCTS}
            cartItems={cartItems}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onAddToCart={handleAddToCart}
          />
        )}

        {activeSection === 'carrito' && (
          <CarritoSection
            cartItems={cartItems}
            cartSubtotal={cartSubtotal}
            cartCount={cartCount}
            onIncreaseQty={handleIncreaseQty}
            onDecreaseQty={handleDecreaseQty}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            onGoToCatalog={() => handleNavigate('catalogo')}
            onGoToOrders={() => handleNavigate('pedidos')}
          />
        )}

        {activeSection === 'pedidos' && (
          <PedidosSection
            cartItems={cartItems}
            cartSubtotal={cartSubtotal}
            orders={orders}
            onSaveOrder={handleSaveOrder}
            onDeleteOrder={handleDeleteOrder}
            onGoToCatalog={() => handleNavigate('catalogo')}
            onGoToCart={() => handleNavigate('carrito')}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
