# Invoice React Application

A dynamic React.js invoice application with editable functionality, built with Vite for fast development.

## Features

### Core Functionality
- **Dynamic Invoice Display**: Professional invoice layout with company branding
- **Editable Table**: All invoice item fields are editable when in edit mode
- **Add/Remove Rows**: Dynamically add or remove invoice items
- **Save/Edit Toggle**: Switch between edit and view modes
- **Print Functionality**: Native print dialog with A4 formatting
- **Real-time Calculations**: Automatic calculation of totals, taxes, and grand total

### Invoice Components
- Company header with logo and contact information
- Billing and shipping details
- Editable items table with:
  - Description of goods
  - Size/specifications
  - HSN/SAC codes
  - Quantity and unit
  - Price and amount calculations
- Tax summary with CGST and SGST
- Bank details and QR code section
- Terms and conditions
- Signature section

### Technical Features
- **React Hooks**: Uses useState for state management
- **Responsive Design**: Mobile-friendly layout
- **Font Awesome Icons**: Professional iconography
- **Print Optimization**: Proper A4 formatting for printing
- **Input Validation**: Real-time form validation
- **Accessibility**: Keyboard navigation and screen reader support

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development
Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Usage

### Edit Mode
- Click the "Edit" button to enable editing
- All table cells become editable inputs
- Use "Add Row" button to add new invoice items
- Use trash icon to remove items (minimum 1 item required)
- Changes are calculated in real-time

### Save Mode
- Click "Save" to lock the invoice
- All inputs become read-only text
- Layout maintains professional appearance

### Printing
- Click "Print" button to open native print dialog
- Invoice is optimized for A4 paper size
- Action buttons are hidden in print view

## Project Structure

```
src/
├── Invoice.jsx          # Main invoice component
├── Invoice.css          # Invoice styling
├── App.jsx             # Root application component
└── main.jsx            # Application entry point
```

## Technologies Used

- **React.js**: Frontend framework
- **Vite**: Build tool and development server
- **Font Awesome**: Icons and typography
- **CSS3**: Styling and responsive design
- **HTML5**: Semantic markup

## Color Scheme

The application uses a professional blue color scheme:
- Primary Blue: #004080
- Light Blue: #f5f9fc
- Accent Blue: #2c5aa0

