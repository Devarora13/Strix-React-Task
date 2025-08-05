import React from 'react'

export const ActionButtons = ({ isEditing, setIsEditing }) => {

    const handleSave = () => {
    setIsEditing(false);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handlePrint = () => {
    window.print();
  };
  return (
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
  )
}
