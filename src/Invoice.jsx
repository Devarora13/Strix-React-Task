import { useState } from 'react';
import './Invoice.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

const Invoice = () => {
  const [isEditing, setIsEditing] = useState(true);
  const [invoiceItems, setInvoiceItems] = useState([
    {
      id: 1,
      description: 'Chikankari Embroidered Salwar Suit (Pink)',
      size: 'S, M, L, XL',
      hsn: '6204',
      qty: 24.00,
      unit: 'PCS',
      price: 1899.00,
      amount: 45576.00
    },
    {
      id: 2,
      description: 'Anarkali Style Cotton Suit (Blue)',
      size: 'M, L, XL',
      hsn: '6204',
      qty: 12.00,
      unit: 'PCS',
      price: 1499.00,
      amount: 17988.00
    },
    {
      id: 3,
      description: 'Designer Palazzo Suit (Mint Green)',
      size: 'S, M, L',
      hsn: '6204',
      qty: 18.00,
      unit: 'PCS',
      price: 2199.00,
      amount: 39582.00
    },
    {
      id: 4,
      description: 'Heavy Work Patiala Suit (Maroon)',
      size: 'M, L, XL',
      hsn: '6204',
      qty: 6.00,
      unit: 'PCS',
      price: 2399.00,
      amount: 14394.00
    },
    {
      id: 5,
      description: 'Printed Cotton Daily Wear Suit (Yellow)',
      size: 'XS, S, M, L, XL',
      hsn: '6204',
      qty: 30.00,
      unit: 'PCS',
      price: 999.00,
      amount: 29970.00
    }
  ]);

  const [summaryData, setSummaryData] = useState({
    subtotal: 147510.00,
    discount: 14751.00,
    sgst: 7965.54,
    cgst: 7965.54,
    roundedOff: 0.08,
    grandTotal: 148690.00
  });

  const updateItem = (id, field, value) => {
    if (!isEditing) return;
    
    setInvoiceItems(prevItems => {
      const updatedItems = prevItems.map(item => {
        if (item.id === id) {
          const updatedItem = { ...item, [field]: value };
          
          // Recalculate amount if qty or price changes
          if (field === 'qty' || field === 'price') {
            const qty = field === 'qty' ? (parseFloat(value) || 0) : (parseFloat(item.qty) || 0);
            const price = field === 'price' ? (parseFloat(value) || 0) : (parseFloat(item.price) || 0);
            updatedItem.amount = qty * price;
          }
          
          return updatedItem;
        }
        return item;
      });
      
      // Recalculate totals
      const newSubtotal = updatedItems.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);
      const newDiscount = newSubtotal * 0.10;
      const taxableAmount = newSubtotal - newDiscount;
      const newSgst = taxableAmount * 0.06;
      const newCgst = taxableAmount * 0.06;
      const newGrandTotal = taxableAmount + newSgst + newCgst - summaryData.roundedOff;
      
      setSummaryData({
        subtotal: newSubtotal,
        discount: newDiscount,
        sgst: newSgst,
        cgst: newCgst,
        roundedOff: summaryData.roundedOff,
        grandTotal: newGrandTotal
      });
      
      return updatedItems;
    });
  };

  const addNewRow = () => {
    if (!isEditing) return;
    
    const newId = Math.max(...invoiceItems.map(item => item.id)) + 1;
    const newItem = {
      id: newId,
      description: '',
      size: '',
      hsn: '',
      qty: '',
      unit: 'PCS',
      price: '',
      amount: 0
    };
    
    setInvoiceItems([...invoiceItems, newItem]);
  };

  const removeRow = (id) => {
    if (!isEditing || invoiceItems.length <= 1) return;
    
    setInvoiceItems(prevItems => {
      const updatedItems = prevItems.filter(item => item.id !== id);
      
      // Recalculate totals
      const newSubtotal = updatedItems.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);
      const newDiscount = newSubtotal * 0.10;
      const taxableAmount = newSubtotal - newDiscount;
      const newSgst = taxableAmount * 0.06;
      const newCgst = taxableAmount * 0.06;
      const newGrandTotal = taxableAmount + newSgst + newCgst - summaryData.roundedOff;
      
      setSummaryData({
        subtotal: newSubtotal,
        discount: newDiscount,
        sgst: newSgst,
        cgst: newCgst,
        roundedOff: summaryData.roundedOff,
        grandTotal: newGrandTotal
      });
      
      return updatedItems;
    });
  };

  const handleSave = () => {
    setIsEditing(false);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handlePrint = () => {
    window.print();
  };

  const formatCurrency = (amount) => {
    const numAmount = parseFloat(amount) || 0;
    return numAmount.toFixed(2);
  };

  const convertToWords = (amount) => {
    // Simplified number to words conversion for the example
    return "Rupees One Lakh Forty Eight Thousand Six Hundred Ninety Only";
  };

  return (
    <div className="invoice-container">
      {/* Header */}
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

      <hr />

      {/* Invoice Meta */}
      <div className="invoice-meta">
        <div><strong>Invoice No</strong> : ME/2023-24/256</div>
        <div><strong>Place of Supply</strong> : Madhya Pradesh (23)</div>
        <div><strong>Date</strong> : 15-09-2023</div>
        <div><strong>Reverse Charge</strong> : N</div>
      </div>

      <hr />

      {/* Billing Section */}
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

      <hr />

      {/* Invoice Table */}
      <div className="table-container">
        <table className="invoice-table">
          <thead>
            <tr>
              <th>S.N.</th>
              <th>DESCRIPTION OF GOODS</th>
              <th>SIZE</th>
              <th>HSN/SAC</th>
              <th>QTY.</th>
              <th>UNIT</th>
              <th>PRICE</th>
              <th>AMOUNT(<span className="currency">₹</span>)</th>
              {isEditing && <th>ACTION</th>}
            </tr>
          </thead>
          <tbody>
            {invoiceItems.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td className="item-name">
                  {isEditing ? (
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                      className="editable-input"
                    />
                  ) : (
                    item.description
                  )}
                </td>
                <td>
                  {isEditing ? (
                    <input
                      type="text"
                      value={item.size}
                      onChange={(e) => updateItem(item.id, 'size', e.target.value)}
                      className="editable-input"
                    />
                  ) : (
                    item.size
                  )}
                </td>
                <td>
                  {isEditing ? (
                    <input
                      type="text"
                      value={item.hsn}
                      onChange={(e) => updateItem(item.id, 'hsn', e.target.value)}
                      className="editable-input"
                    />
                  ) : (
                    item.hsn
                  )}
                </td>
                <td>
                  {isEditing ? (
                    <input
                      type="number"
                      value={item.qty}
                      onChange={(e) => updateItem(item.id, 'qty', e.target.value)}
                      className="editable-input"
                      step="0.01"
                    />
                  ) : (
                    formatCurrency(item.qty)
                  )}
                </td>
                <td>
                  {isEditing ? (
                    <select
                      value={item.unit}
                      onChange={(e) => updateItem(item.id, 'unit', e.target.value)}
                      className="editable-select"
                    >
                      <option value="PCS">PCS</option>
                      <option value="KG">KG</option>
                      <option value="M">M</option>
                      <option value="L">L</option>
                    </select>
                  ) : (
                    item.unit
                  )}
                </td>
                <td>
                  {isEditing ? (
                    <input
                      type="number"
                      value={item.price}
                      onChange={(e) => updateItem(item.id, 'price', e.target.value)}
                      className="editable-input"
                      step="0.01"
                    />
                  ) : (
                    formatCurrency(item.price)
                  )}
                </td>
                <td className="amount">{formatCurrency(item.amount)}</td>
                {isEditing && (
                  <td>
                    <button
                      onClick={() => removeRow(item.id)}
                      className="remove-btn"
                      disabled={invoiceItems.length <= 1}
                    >
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={isEditing ? "4" : "4"}>Total</td>
              <td>{invoiceItems.reduce((sum, item) => sum + (parseFloat(item.qty) || 0), 0).toFixed(2)}</td>
              <td>PCS</td>
              <td></td>
              <td className="amount">{formatCurrency(summaryData.subtotal)}</td>
              {isEditing && <td></td>}
            </tr>
          </tfoot>
        </table>
        
        {isEditing && (
          <div className="table-actions">
            <button onClick={addNewRow} className="add-row-btn">
              <i className="fa-solid fa-plus"></i> Add Row
            </button>
          </div>
        )}
      </div>

      <hr />

      {/* Summary + Tax */}
      <div className="summary-tax-wrapper">
        <div className="summary-tax-container">
          {/* Invoice Summary */}
          <div className="summary-box invoice-summary">
            <div className="summary-header">Invoice Summary</div>
            <div className="summary-content">
              <table className="invoice-summary-table">
                <tbody>
                  <tr>
                    <td><strong>Less</strong></td>
                    <td>: Discount</td>
                    <td>@</td>
                    <td>10 %</td>
                    <td className="amount">{formatCurrency(summaryData.discount)}</td>
                  </tr>
                  <tr>
                    <td><strong>Add</strong></td>
                    <td>: SGST</td>
                    <td>@</td>
                    <td>6.000 %</td>
                    <td className="amount">{formatCurrency(summaryData.sgst)}</td>
                  </tr>
                  <tr>
                    <td><strong>Add</strong></td>
                    <td>: CGST</td>
                    <td>@</td>
                    <td>6.000 %</td>
                    <td className="amount">{formatCurrency(summaryData.cgst)}</td>
                  </tr>
                  <tr>
                    <td><strong>Less</strong></td>
                    <td>: Rounded Off (-)</td>
                    <td colSpan="2"></td>
                    <td className="amount">{formatCurrency(summaryData.roundedOff)}</td>
                  </tr>
                </tbody>
              </table>
              <hr />
              <div className="grand-total">
                <span>Grand Total:</span> <strong>₹ {formatCurrency(summaryData.grandTotal)}</strong>
              </div>

              {/* In Words */}
              <div className="in-words internal">
                {convertToWords(summaryData.grandTotal)}
              </div>
            </div>
          </div>

          {/* Tax Summary */}
          <div className="summary-box right-side">
            <div className="summary-header">Tax Summary</div>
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
                  <td>{formatCurrency(summaryData.subtotal - summaryData.discount)}</td>
                  <td>{formatCurrency(summaryData.cgst)}</td>
                  <td>{formatCurrency(summaryData.sgst)}</td>
                  <td>{formatCurrency(summaryData.cgst + summaryData.sgst)}</td>
                </tr>
              </tbody>
            </table>

            {/* Bank + QR Box*/}
            <div className="bank-qr-box">
              <div className="bank-qr-section">
                <div className="bank-info">
                  <h5>
                    <i className="fa-regular fa-credit-card"></i> Bank Details
                  </h5>
                  <p><strong>Name:</strong> MAHAKALI ETHNIC COLLECTION</p>
                  <p><strong>A/C:</strong> 1234567890123456</p>
                  <p><strong>IFSC:</strong> SBIN0012345</p>
                  <p><strong>Bank:</strong> State Bank of India</p>
                  <p><strong>Branch:</strong> M.G. Road, Indore</p>
                </div>
                <div className="qr-section">
                  <img
                    src="/image.png"
                    alt="QR Code"
                    className="qr-code"
                  />
                  <p>
                    <small>
                      Scan to pay via UPI<br />
                      <strong>mahakali.ethnic@upi</strong>
                    </small>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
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

      {/* Action Buttons */}
      <div className="actions no-print">
        {isEditing ? (
          <button onClick={handleSave} className="save-btn">
            <i className="fa-solid fa-save"></i> Save
          </button>
        ) : (
          <button onClick={handleEdit} className="edit-btn">
            <i className="fa-solid fa-edit"></i> Edit
          </button>
        )}
        
        <button onClick={handlePrint} className="print-btn">
          <i className="fa-solid fa-print"></i> Print
        </button>
      </div>
    </div>
  );
};

export default Invoice;
