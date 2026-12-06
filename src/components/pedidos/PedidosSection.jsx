import React, { useState } from 'react';
import { formatCurrency, generateOrderCode } from '../../utils/storage';
import OrderSummaryModal from './OrderSummaryModal';
import OrderHistory from './OrderHistory';
import './PedidosSection.css';

const DELIVERY_FEE = 4.0;

function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const INITIAL_FORM = {
  customerName: '',
  phone: '',
  date: '',
  time: '',
  deliveryMethod: 'tienda',
  address: '',
  notes: '',
};

/**
 * SECCIÓN 4: PEDIDOS (Rama sugerida: feature/pedidos)
 * Formulario de pedido con validación de campos obligatorios,
 * vista de resumen previo a confirmar y consulta de pedidos guardados en LocalStorage.
 */
export default function PedidosSection({
  cartItems,
  cartSubtotal,
  orders,
  onSaveOrder,
  onDeleteOrder,
  onGoToCatalog,
  onGoToCart,
}) {
  const [activeTab, setActiveTab] = useState(
    cartItems.length > 0 ? 'nuevo' : orders.length > 0 ? 'historial' : 'nuevo'
  );
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [draftOrder, setDraftOrder] = useState(null);
  const [lastConfirmedOrder, setLastConfirmedOrder] = useState(null);

  const deliveryFee = formData.deliveryMethod === 'domicilio' ? DELIVERY_FEE : 0;
  const finalTotal = cartSubtotal + deliveryFee;
  const minDate = getTodayDateString();

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.customerName.trim() || formData.customerName.trim().length < 3) {
      nextErrors.customerName = 'Ingresa el nombre completo del cliente (mínimo 3 caracteres).';
    }

    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim() || digitsOnly.length < 7) {
      nextErrors.phone = 'Ingresa un número de teléfono válido (al menos 7 dígitos).';
    }

    if (!formData.date) {
      nextErrors.date = 'Selecciona la fecha deseada para tu pedido.';
    } else if (formData.date < minDate) {
      nextErrors.date = 'La fecha debe ser hoy o una fecha posterior.';
    }

    if (!formData.time) {
      nextErrors.time = 'Selecciona la hora de entrega o recolección.';
    }

    if (formData.deliveryMethod === 'domicilio' && formData.address.trim().length < 8) {
      nextErrors.address = 'Ingresa una dirección completa para la entrega a domicilio.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleReviewOrder = (event) => {
    event.preventDefault();
    if (cartItems.length === 0) return;

    if (!validateForm()) return;

    const preview = {
      id: `order-${Date.now()}`,
      code: generateOrderCode(),
      customerName: formData.customerName.trim(),
      phone: formData.phone.trim(),
      date: formData.date,
      time: formData.time,
      deliveryMethod: formData.deliveryMethod,
      address: formData.deliveryMethod === 'domicilio' ? formData.address.trim() : '',
      notes: formData.notes.trim(),
      items: cartItems.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      subtotal: cartSubtotal,
      deliveryFee,
      total: finalTotal,
      status: 'Confirmado',
      createdAt: new Date().toLocaleString('es-MX', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    setDraftOrder(preview);
  };

  const handleConfirmOrder = () => {
    if (!draftOrder) return;
    onSaveOrder(draftOrder);
    setLastConfirmedOrder(draftOrder);
    setDraftOrder(null);
    setFormData(INITIAL_FORM);
    setErrors({});
    setActiveTab('historial');
  };

  return (
    <section className="pedidos-section fade-in">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Gestión de Pedidos</span>
          <h1 className="section-title">Realiza o Consulta tus Pedidos</h1>
          <p className="section-subtitle">
            Completa tus datos de entrega, revisa el resumen antes de confirmar
            y consulta tu historial en cualquier momento.
          </p>
        </div>

        {/* Selector entre Nuevo Pedido e Historial */}
        <div className="pedidos-tabs" role="tablist" aria-label="Opciones de pedidos">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'nuevo'}
            className={`pedidos-tab ${activeTab === 'nuevo' ? 'active' : ''}`}
            onClick={() => setActiveTab('nuevo')}
          >
            Nuevo Pedido
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'historial'}
            className={`pedidos-tab ${activeTab === 'historial' ? 'active' : ''}`}
            onClick={() => setActiveTab('historial')}
          >
            Pedidos Realizados ({orders.length})
          </button>
        </div>

        {/* Banner de confirmación tras guardar un pedido */}
        {lastConfirmedOrder && (
          <div className="order-success-banner" role="status">
            <div>
              <strong>¡Pedido {lastConfirmedOrder.code} confirmado con éxito!</strong>
              <p>
                Gracias, {lastConfirmedOrder.customerName}. Tu pedido quedó guardado y
                programado para el {lastConfirmedOrder.date} a las {lastConfirmedOrder.time} hrs.
              </p>
            </div>
            <button
              type="button"
              className="banner-dismiss"
              onClick={() => setLastConfirmedOrder(null)}
              aria-label="Cerrar aviso"
            >
              ×
            </button>
          </div>
        )}

        {activeTab === 'nuevo' ? (
          cartItems.length === 0 ? (
            <div className="pedidos-empty-cart">
              <h2>Primero agrega postres a tu carrito</h2>
              <p>
                Para generar un pedido necesitas tener al menos un postre
                seleccionado en tu carrito.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={onGoToCatalog}
              >
                Explorar el catálogo
              </button>
            </div>
          ) : (
            <div className="pedidos-layout">
              <form className="order-form-card" onSubmit={handleReviewOrder} noValidate>
                <h2>Datos del Pedido</h2>
                <p className="form-hint">
                  Los campos marcados con <span>*</span> son obligatorios.
                </p>

                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="customerName">
                      Nombre del cliente <span>*</span>
                    </label>
                    <input
                      id="customerName"
                      name="customerName"
                      type="text"
                      placeholder="Ej. María Fernanda López"
                      value={formData.customerName}
                      onChange={handleFieldChange}
                      className={errors.customerName ? 'has-error' : ''}
                    />
                    {errors.customerName && (
                      <span className="field-error">{errors.customerName}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">
                      Teléfono de contacto <span>*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Ej. 55 1234 5678"
                      value={formData.phone}
                      onChange={handleFieldChange}
                      className={errors.phone ? 'has-error' : ''}
                    />
                    {errors.phone && (
                      <span className="field-error">{errors.phone}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="date">
                      Fecha de entrega <span>*</span>
                    </label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      min={minDate}
                      value={formData.date}
                      onChange={handleFieldChange}
                      className={errors.date ? 'has-error' : ''}
                    />
                    {errors.date && (
                      <span className="field-error">{errors.date}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="time">
                      Hora aproximada <span>*</span>
                    </label>
                    <input
                      id="time"
                      name="time"
                      type="time"
                      value={formData.time}
                      onChange={handleFieldChange}
                      className={errors.time ? 'has-error' : ''}
                    />
                    {errors.time && (
                      <span className="field-error">{errors.time}</span>
                    )}
                  </div>
                </div>

                {/* Método de entrega */}
                <fieldset className="delivery-fieldset">
                  <legend>
                    Método de entrega <span>*</span>
                  </legend>
                  <div className="delivery-options">
                    <label
                      className={`delivery-card ${
                        formData.deliveryMethod === 'tienda' ? 'selected' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="tienda"
                        checked={formData.deliveryMethod === 'tienda'}
                        onChange={handleFieldChange}
                      />
                      <div>
                        <strong>Recoger en tienda</strong>
                        <small>Sin costo · Av. de las Flores #245</small>
                      </div>
                      <span className="delivery-price">Gratis</span>
                    </label>

                    <label
                      className={`delivery-card ${
                        formData.deliveryMethod === 'domicilio' ? 'selected' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="domicilio"
                        checked={formData.deliveryMethod === 'domicilio'}
                        onChange={handleFieldChange}
                      />
                      <div>
                        <strong>Entrega a domicilio</strong>
                        <small>Reparto refrigerado hasta tu puerta</small>
                      </div>
                      <span className="delivery-price">
                        +{formatCurrency(DELIVERY_FEE)}
                      </span>
                    </label>
                  </div>
                </fieldset>

                {formData.deliveryMethod === 'domicilio' && (
                  <div className="form-group full-row">
                    <label htmlFor="address">
                      Dirección de entrega <span>*</span>
                    </label>
                    <input
                      id="address"
                      name="address"
                      type="text"
                      placeholder="Calle, número, colonia y referencias"
                      value={formData.address}
                      onChange={handleFieldChange}
                      className={errors.address ? 'has-error' : ''}
                    />
                    {errors.address && (
                      <span className="field-error">{errors.address}</span>
                    )}
                  </div>
                )}

                <div className="form-group full-row">
                  <label htmlFor="notes">Notas o dedicatoria (opcional)</label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows="3"
                    placeholder="Ej. Escribir 'Feliz Cumpleaños' en la tarjeta..."
                    value={formData.notes}
                    onChange={handleFieldChange}
                  />
                </div>

                <div className="form-submit-row">
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={onGoToCart}
                  >
                    ← Volver al carrito
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Revisar resumen del pedido
                  </button>
                </div>
              </form>

              {/* Resumen lateral del carrito */}
              <aside className="order-sidebar-card">
                <h2>Tu Pedido Actual</h2>
                <ul className="sidebar-items">
                  {cartItems.map((item) => (
                    <li key={item.id}>
                      <div>
                        <strong>{item.name}</strong>
                        <small>
                          {item.quantity} × {formatCurrency(item.price)}
                        </small>
                      </div>
                      <span>{formatCurrency(item.price * item.quantity)}</span>
                    </li>
                  ))}
                </ul>

                <div className="sidebar-totals">
                  <div>
                    <span>Subtotal</span>
                    <span>{formatCurrency(cartSubtotal)}</span>
                  </div>
                  <div>
                    <span>
                      {formData.deliveryMethod === 'domicilio'
                        ? 'Entrega a domicilio'
                        : 'Recoger en tienda'}
                    </span>
                    <span>
                      {deliveryFee === 0 ? 'Gratis' : formatCurrency(deliveryFee)}
                    </span>
                  </div>
                  <div className="sidebar-grand-total">
                    <span>Total</span>
                    <strong>{formatCurrency(finalTotal)}</strong>
                  </div>
                </div>
              </aside>
            </div>
          )
        ) : (
          <OrderHistory
            orders={orders}
            onDeleteOrder={onDeleteOrder}
            onGoToCatalog={onGoToCatalog}
          />
        )}
      </div>

      {/* Modal de resumen previo a confirmar */}
      <OrderSummaryModal
        draftOrder={draftOrder}
        onEdit={() => setDraftOrder(null)}
        onConfirm={handleConfirmOrder}
      />
    </section>
  );
}
