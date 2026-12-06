import React from 'react';
import { formatCurrency } from '../../utils/storage';

/**
 * Modal de resumen previo a la confirmación definitiva del pedido.
 */
export default function OrderSummaryModal({
  draftOrder,
  onEdit,
  onConfirm,
}) {
  if (!draftOrder) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-summary-title"
    >
      <div className="modal-card fade-in">
        <div className="modal-header">
          <span className="section-eyebrow">Paso final</span>
          <h2 id="order-summary-title">Resumen de tu Pedido</h2>
          <p>Verifica tus datos y los postres seleccionados antes de confirmar.</p>
        </div>

        <div className="modal-section">
          <h3>Datos del cliente y entrega</h3>
          <dl className="modal-details-grid">
            <div>
              <dt>Cliente</dt>
              <dd>{draftOrder.customerName}</dd>
            </div>
            <div>
              <dt>Teléfono</dt>
              <dd>{draftOrder.phone}</dd>
            </div>
            <div>
              <dt>Fecha</dt>
              <dd>{draftOrder.date}</dd>
            </div>
            <div>
              <dt>Hora</dt>
              <dd>{draftOrder.time} hrs</dd>
            </div>
            <div className="full-span">
              <dt>Método de entrega</dt>
              <dd>
                {draftOrder.deliveryMethod === 'domicilio'
                  ? 'Entrega a domicilio'
                  : 'Recoger en tienda (Av. de las Flores #245)'}
              </dd>
            </div>
            {draftOrder.deliveryMethod === 'domicilio' && (
              <div className="full-span">
                <dt>Dirección de entrega</dt>
                <dd>{draftOrder.address}</dd>
              </div>
            )}
            {draftOrder.notes && (
              <div className="full-span">
                <dt>Notas especiales</dt>
                <dd>{draftOrder.notes}</dd>
              </div>
            )}
          </dl>
        </div>

        <div className="modal-section">
          <h3>Postres incluidos</h3>
          <ul className="modal-items-list">
            {draftOrder.items.map((item) => (
              <li key={item.id}>
                <span>
                  {item.quantity} × {item.name}
                </span>
                <strong>{formatCurrency(item.price * item.quantity)}</strong>
              </li>
            ))}
          </ul>

          <div className="modal-totals">
            <div>
              <span>Subtotal</span>
              <span>{formatCurrency(draftOrder.subtotal)}</span>
            </div>
            <div>
              <span>Envío</span>
              <span>
                {draftOrder.deliveryFee === 0
                  ? 'Gratis'
                  : formatCurrency(draftOrder.deliveryFee)}
              </span>
            </div>
            <div className="modal-grand-total">
              <span>Total a pagar</span>
              <strong>{formatCurrency(draftOrder.total)}</strong>
            </div>
          </div>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn btn-outline" onClick={onEdit}>
            Editar datos
          </button>
          <button type="button" className="btn btn-primary" onClick={onConfirm}>
            Confirmar pedido
          </button>
        </div>
      </div>
    </div>
  );
}
