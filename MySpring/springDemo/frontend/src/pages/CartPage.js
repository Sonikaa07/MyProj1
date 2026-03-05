import React from 'react'
import { useCart, useCartDispatch, updateItemOnServer, removeItemFromServer, clearCartOnServer } from '../store/CartContext'

export default function CartPage() {
  const { items } = useCart()
  const dispatch = useCartDispatch()

  if (items.length === 0) return (
    <div>
      <h2>Your Cart</h2>
      <div className="detail">Cart is empty</div>
    </div>
  )

  return (
    <div>
      <h2>Your Cart</h2>
      <div className="detail">
        {items.map((it) => (
          <div key={it.id} className="cart-item">
            <div style={{ minWidth: 200 }}>{it.name}</div>
            <div className="row" style={{ gap: 8 }}>
              <input
                type="number"
                min={1}
                value={it.quantity || 1}
                onChange={(e) => updateItemOnServer(dispatch, it.id, { ...it, quantity: Number(e.target.value) })}
                style={{ width: 70, padding: 6, borderRadius: 6, border: '1px solid #ddd' }}
              />
              <button className="btn" onClick={() => updateItemOnServer(dispatch, it.id, { ...it, quantity: (it.quantity || 1) + 1 })}>
                +
              </button>
              <button className="btn" onClick={() => {
                const newQty = (it.quantity || 1) - 1
                if (newQty <= 0) removeItemFromServer(dispatch, it.id)
                else updateItemOnServer(dispatch, it.id, { ...it, quantity: newQty })
              }}>
                -
              </button>
              <button className="btn" onClick={() => removeItemFromServer(dispatch, it.id)}>Remove</button>
            </div>
          </div>
        ))}

        <div style={{ marginTop: 12 }}>
          <button className="btn" onClick={() => clearCartOnServer(dispatch)}>Clear Cart</button>
        </div>
      </div>
    </div>
  )
}
