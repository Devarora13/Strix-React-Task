import React from 'react'

export const Header = () => {
  return (
    <div className="header">
      <div className="company-info">
        <h2>MAHAKALI ETHNIC COLLECTION</h2>
        <div className="upper-info">
          <p>
            <i className="fa-solid fa-location-dot"></i> Shop No. 25, Indore, MP – 452001
          </p>
          <p><i className="fa-solid fa-phone"></i> +91-1234567890</p>
          <p>
            <i className="fa-regular fa-envelope"></i> mahakali.ethnic@email.com
          </p>
        </div>
        <p>GSTIN: 23AAMFM1234A1ZT</p>
      </div>
      <div className="company-logo">
        <div className="logo-box">M<span>EC</span></div>
        <span className="tax-invoice">TAX INVOICE</span>
      </div>
    </div>
  )
}
