import React from 'react'

export const Footer = () => {
  return (
    <div className="footer">
        {/* Terms & Conditions */}
        <div className="terms">
          <h4>Terms & Conditions:</h4>
          <ol>
            <li>E & O.E.</li>
            <li>Goods once sold will not be taken back.</li>
            <li>Interest @ 18% p.a. will be charged if the payment is not made within the stipulated time.</li>
            <li>All disputes are subject to 'Indore, Madhya Pradesh' Jurisdiction only.</li>
            <li>Returns accepted only within 7 days of delivery with original packaging.</li>
          </ol>
        </div>

        {/* Receiver's Signature */}
        <div className="signatures">
          <h4>Receiver's Signature:</h4>
          <div className="signature-line"></div>
          <p className="note">
            I/We hereby confirm that I/we have received the goods as per the invoice.
          </p>
          <p className="signed-by">
            For <strong>MAHAKALI ETHNIC COLLECTION</strong>
          </p>
          <p className="authorised">Authorised Signatory</p>
        </div>
      </div>
  )
}
