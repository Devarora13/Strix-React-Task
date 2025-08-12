import React from "react";

export const SummaryTax = ({ summaryData, formatCurrency }) => {
  const convertToWords = (amount) => {
    // Simplified number to words conversion for the example
    return "Rupees One Lakh Forty Eight Thousand Six Hundred Ninety Only";
  };
  return (
    <div className="summary-tax-wrapper">
      <div className="summary-tax-container">
        {/* Invoice Summary */}
        <div className="summary-box invoice-summary">
          <div className="summary-box-upper">
            <div className="summary-header">Invoice Summary</div>
          <div className="summary-content">
            <table className="invoice-summary-table">
              <tbody>
                <tr>
                  <td>
                    <strong>Less</strong>
                  </td>
                  <td>: Discount</td>
                  <td>@</td>
                  <td>10 %</td>
                  <td className="amount">
                    {formatCurrency(summaryData.discount)}
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Add</strong>
                  </td>
                  <td>: SGST</td>
                  <td>@</td>
                  <td>6.000 %</td>
                  <td className="amount">{formatCurrency(summaryData.sgst)}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Add</strong>
                  </td>
                  <td>: CGST</td>
                  <td>@</td>
                  <td>6.000 %</td>
                  <td className="amount">{formatCurrency(summaryData.cgst)}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Less</strong>
                  </td>
                  <td>: Rounded Off (-)</td>
                  <td colSpan="2"></td>
                  <td className="amount">
                    {formatCurrency(summaryData.roundedOff)}
                  </td>
                </tr>
              </tbody>
            </table>
            <hr />
            <div className="grand-total">
              <span>Grand Total:</span>{" "}
              <strong>₹ {formatCurrency(summaryData.grandTotal)}</strong>
            </div>

            
          </div>
          </div>

          {/* In Words */}
            <div className="in-words internal">
              {convertToWords(summaryData.grandTotal)}
            </div>
        </div>

        {/* Tax Summary */}
        <div className="summary-box right-side">
          <div className="summary-box-upper">
            <div className="summary-header">Tax Summary</div>
            <div className="summary-content">
              <table className="tax-table">
                <thead>
                  <tr>
                    <th>Tax Rate</th>
                    <th>Taxable</th>
                    <th>CGST</th>
                    <th>SGST</th>
                    <th>Total Tax</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>12%</td>
                    <td>
                      {formatCurrency(summaryData.subtotal - summaryData.discount)}
                    </td>
                    <td>{formatCurrency(summaryData.cgst)}</td>
                    <td>{formatCurrency(summaryData.sgst)}</td>
                    <td>{formatCurrency(summaryData.cgst + summaryData.sgst)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Bank + QR Box*/}
          <div className="bank-qr-box">
            <div className="bank-qr-section">
              <div className="bank-info">
                <h5>
                  <i className="fa-regular fa-credit-card"></i> Bank Details
                </h5>
                <p>
                  <strong>Name:</strong> MAHAKALI ETHNIC COLLECTION
                </p>
                <p>
                  <strong>A/C:</strong> 1234567890123456
                </p>
                <p>
                  <strong>IFSC:</strong> SBIN0012345
                </p>
                <p>
                  <strong>Bank:</strong> State Bank of India
                </p>
                <p>
                  <strong>Branch:</strong> M.G. Road, Indore
                </p>
              </div>
              <div className="qr-section">
                <img src="/image.png" alt="QR Code" className="qr-code" />
                <p>
                  <small>
                    Scan to pay via UPI
                    <br />
                    <strong>mahakali.ethnic@upi</strong>
                  </small>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
