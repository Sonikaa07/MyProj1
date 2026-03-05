import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function VendorCard({ vendor }) {
  const nav = useNavigate()

  return (
    <div
      className="card"
      onClick={() => nav(`/vendor/${vendor.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && nav(`/vendor/${vendor.id}`)}
    >
      <h3>{vendor.name}</h3>
      <p className="vendor-meta">{vendor.category}</p>
    </div>
  )
}
