import React from 'react'
import vendors from '../data/vendors'
import VendorCard from '../components/VendorCard'

export default function VendorList() {
  return (
    <div>
      <h2>Vendors</h2>
      <div className="grid">
        {vendors.map((v) => (
          <VendorCard key={v.id} vendor={v} />
        ))}
      </div>
    </div>
  )
}
