import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import vendors from '../data/vendors'
import { useCartDispatch, addItemToServer } from '../store/CartContext'

export default function VendorDetail() {
  const { id } = useParams()
  const vendor = vendors.find((v) => v.id === id)
  const dispatch = useCartDispatch()
  const [qty, setQty] = useState(1)

  if (!vendor) return <div>Vendor not found</div>

  async function addToCart() {
    const item = { id: vendor.id, name: vendor.name, quantity: Number(qty || 1) }
    await addItemToServer(dispatch, item)
  }

  return (
    <div className="detail">
      <h2>{vendor.name}</h2>
      <p className="vendor-meta">Category: {vendor.category}</p>
      <p style={{ marginTop: 12 }}>{vendor.desc}</p>
      <div style={{ marginTop: 12 }} className="row">
        <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          Qty:
          <input
            type="number"
            min={1}
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            style={{ width: 60, padding: 6, borderRadius: 6, border: '1px solid #ddd' }}
          />
        </label>
        <button className="btn" onClick={addToCart}>
          Add to cart
        </button>
      </div>
    </div>
  )
}
