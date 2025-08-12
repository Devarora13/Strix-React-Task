import { useState } from 'react';
import './Invoice.css';
import { InitialInvoice } from './data/InitialInvoice';
import { InitialSummary } from './data/InitialSummary';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { Header } from './components/Header';
import { InvoiceMeta } from './components/InvoiceMeta';
import { BillingSection } from './components/BillingSection';
import { InvoiceTable } from './components/InvoiceTable';
import { SummaryTax } from './components/SummaryTax';
import { Footer } from './components/Footer';
import { ActionButtons } from './components/ActionButtons';

const Invoice = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [invoiceItems, setInvoiceItems] = useState(InitialInvoice);

  const [summaryData, setSummaryData] = useState(InitialSummary);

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


  const formatCurrency = (amount) => {
    const numAmount = parseFloat(amount) || 0;
    return numAmount.toFixed(2);
  };

  return (
    <div className="invoice-container">
      <div className="upper-two-comp">
        {/* Header */}
      <Header />
      <hr />
      {/* Invoice Meta */}
      <InvoiceMeta />
      </div>
      <hr />
      {/* Billing Section */}
      <BillingSection />
      <hr />
      {/* Invoice Table */}
      <InvoiceTable
        invoiceItems={invoiceItems}
        updateItem={updateItem}
        isEditing={isEditing}
        addNewRow={addNewRow}
        removeRow={removeRow}
        summaryData={summaryData}
        formatCurrency={formatCurrency}
      />

      <hr />

      {/* Summary + Tax */}
      <SummaryTax summaryData={summaryData} formatCurrency={formatCurrency} />
      <hr />

      {/* Footer */}
      <Footer />

      {/* Action Buttons */}
      <ActionButtons isEditing={isEditing} setIsEditing={setIsEditing} />

    </div>
  );
};

export default Invoice;
