import React from 'react'

export const InvoiceTable = ({ invoiceItems, updateItem,isEditing, removeRow, formatCurrency, addNewRow, summaryData }) => {
  return <div className="table-container">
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
}
