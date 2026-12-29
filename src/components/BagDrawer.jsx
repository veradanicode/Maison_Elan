import { useEffect, useRef } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import './BagDrawer.css';

const FREE_SHIPPING_THRESHOLD = 350;

export default function BagDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <dialog
      ref={dialogRef}
      className="bag-dialog"
      aria-label="Shopping Bag"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      <div className="bag-panel">
        <div className="bag-header">
          <h2 className="bag-title">Shopping Bag</h2>
          <button
            type="button"
            className="bag-close"
            aria-label="Close shopping bag"
            onClick={onClose}
          >
            <X size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <div className="bag-body">
          {items.length === 0 ? (
            <div className="bag-empty">
              <p className="bag-empty-title">Your Atelier Bag is Empty</p>
              <p className="bag-empty-copy">
                Select a size on any featured silhouette in the hero showcase to
                begin curating your seasonal wardrobe.
              </p>
            </div>
          ) : (
            <ul className="bag-list">
              {items.map((item) => (
                <li key={item.key} className="bag-item">
                  <img
                    src={item.image}
                    alt={item.garmentName}
                    className="bag-item-img"
                    width={72}
                    height={96}
                    loading="lazy"
                  />
                  <div className="bag-item-info">
                    <div>
                      <div className="bag-item-top">
                        <h3 className="bag-item-name">{item.garmentName}</h3>
                        <span className="bag-item-price">
                          €{item.price * item.qty}
                        </span>
                      </div>
                      <p className="bag-item-meta">
                        {item.colorName} · Size {item.size}
                      </p>
                    </div>

                    <div className="bag-item-actions">
                      <div className="qty-control" aria-label="Quantity">
                        <button
                          type="button"
                          className="qty-btn"
                          aria-label={`Decrease quantity of ${item.garmentName}`}
                          onClick={() => onUpdateQty(item.key, item.qty - 1)}
                        >
                          <Minus size={12} strokeWidth={1.6} aria-hidden="true" />
                        </button>
                        <span className="qty-val">{item.qty}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          aria-label={`Increase quantity of ${item.garmentName}`}
                          onClick={() => onUpdateQty(item.key, item.qty + 1)}
                        >
                          <Plus size={12} strokeWidth={1.6} aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        className="remove-btn"
                        onClick={() => onRemoveItem(item.key)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bag-footer">
          <div className="shipping-progress">
            <span>
              {remaining === 0 && subtotal > 0
                ? 'Complimentary Express Atelier Delivery unlocked'
                : `Add €${remaining} for complimentary Express Atelier Delivery`}
            </span>
            <div className="shipping-bar-track" aria-hidden="true">
              <div
                className="shipping-bar-fill"
                style={{ inlineSize: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="bag-subtotal-row">
            <span className="bag-subtotal-label">Estimated Subtotal</span>
            <span className="bag-subtotal-amount">€{subtotal}</span>
          </div>

          <button
            type="button"
            className="bag-checkout-btn"
            disabled={items.length === 0}
            onClick={onClose}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </dialog>
  );
}
