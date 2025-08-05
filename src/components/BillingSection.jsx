import React from 'react'

export const BillingSection = () => {
  return (
    <div className="billing-section">
      <div className="bill-to">
        <h4>Billed to:</h4>
        <p>Fashion Paradise</p>
        <p>32, New Market, Bhopal, MP - 462001</p>
        <p>
          <span className="gstin-label">GSTIN / UIN</span> :
          <span className="gstin-value">23AABCF7621R1Z7</span>
        </p>
      </div>
      <div className="ship-to">
        <h4>Shipped to:</h4>
        <p>Fashion Paradise</p>
        <p>32, New Market, Bhopal, MP - 462001</p>
        <p>
          <span className="gstin-label">GSTIN / UIN</span> :
          <span className="gstin-value">23AABCF7621R1Z7</span>
        </p>
      </div>
    </div>
  )
}
