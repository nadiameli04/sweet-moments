import React from 'react';
import { formatCurrency } from '../../utils/storage';

/**
 * Historial de pedidos guardados en LocalStorage.
 */
export default function OrderHistory({ orders, onDeleteOrder, onGoToCatalog }) {
  if (orders.length === 0) {
    return (
      <div className="history-empty">
        <h3>Aún no hay pedidos registrados</h3>
        <p>
          Cuando confirmes un pedido, quedará guardado automáticamente en este
          dispositivo para que puedas consultarlo en cualquier momento.
        </p>
        <button type="button" className="btn btn-outline" onClick={onGoToCatalog}>
          Explorar el catálogo
        </button>
      </div>
    );
  }

  return (
    <div className="history-list">
      {orders.map((order) => (
        <article key={order.id} className="order-history-card">
          <div className="order-history-top">
            <div>
              <span className="order-code">{order.code}</span>
              <span className="order-status">{order.status}</span>
            </div>
            <span className="order-created-at">
              Registrado: {order.createdAt}
            </span>
          </div>

          <div className="order-history-meta">
            <div>
              <small>Cliente</small>
              <strong>{order.customerName}</strong>
            </div>
            <div>
              <small>Teléfono</small>
              <strong>{order.phone}</strong>
            </div>
            <div>
              <small>Entrega programada</small>
              <strong>
                {order.date} · {order.time} hrs
              </strong>
            </div>
            <div>
              <small>Método</small>
              <strong>
                {order.deliveryMethod === 'domicilio'
                  ? 'Entrega a domicilio'
                  : 'Recoger en tienda'}
              </strong>
            </div>
          </div>

          {order.deliveryMethod === 'domicilio' && order.address && (
            <p className="order-extra-line">
              <strong>Dirección:</strong> {order.address}
            </p>
          )}

          {order.notes && (
            <p className="order-extra-line">
              <strong>Notas:</strong> {order.notes}
            </p>
          )}

          <div className="order-history-items">
            <h4>Detalle de productos</h4>
            <ul>
              {order.items.map((item) => (
                <li key={`${order.id}-${item.id}`}>
                  <span>
                    {item.quantity} × {item.name}
                  </span>
                  <span>{formatCurrency(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-history-footer">
            <div className="order-total-display">
              <small>
                {order.deliveryFee > 0
                  ? `Incluye envío (${formatCurrency(order.deliveryFee)})`
                  : 'Sin costo de envío'}
              </small>
              <strong>Total: {formatCurrency(order.total)}</strong>
            </div>

            <button
              type="button"
              className="history-delete-btn"
              onClick={() => onDeleteOrder(order.id)}
            >
              Eliminar registro
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
