# CrossWise: AI-Powered Export Compliance Platform

CrossWise is a modern web application designed to streamline global exports for Indian SMBs. It leverages AI for HS code classification, real-time duty calculations, export incentive discovery, and automated export documentation. Built with React, TypeScript, Zustand, and Tailwind CSS, CrossWise empowers businesses to manage products, orders, and compliance with ease.

---

## Features

- **AI-Powered HS Code Classification:**  
  Instantly classify products with accurate HS codes using an integrated AI chatbot.

- **Product Management:**  
  Add, edit, import (Excel), and organize products with HS codes, duty rates, and categories.

- **Order Management:**  
  Create orders, add products, calculate duties, and manage shipping terms (DAP/DDP).

- **Export Documentation:**  
  Generate professional Commercial Invoices and Packing Lists as downloadable PDFs.

- **Dashboard & Analytics:**  
  Visualize export stats, product categories, top destinations, and recent activity.

- **Data Import:**  
  Import product data from Excel or CSV files.

- **Persistent State:**  
  All data is stored locally in the browser using Zustand with persistence.

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite
- **State Management:** Zustand
- **Styling:** Tailwind CSS
- **Data Visualization:** Recharts
- **PDF Generation:** jsPDF
- **Excel/CSV Parsing:** xlsx, PapaParse
- **AI Integration:** Google Generative AI (Gemini)
- **Routing:** React Router v6

---

## Getting Started

### Installation

1. **Clone the repository:**
   ```sh
   git clone <your-repo-url>
   cd CrossWise
   ```

2. **Install dependencies:**
   ```sh
   npm install
   # or
   yarn install
   ```

3. **Start the development server:**
   ```sh
   npm run dev
   # or
   yarn dev
   ```

4. **Open in your browser:**  
   Visit [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
src/
  App.tsx                # Main app and routing
  main.tsx               # Entry point
  index.css              # Tailwind CSS imports
  components/            # Reusable UI components
    products/            # Product table, modal, filters, Excel uploader
    orders/              # Order summary
    dashboard/           # Stats cards
    documents/           # Exporter details form, document preview
    chat/                # AI-powered HS code chatbot
  data/
    products.json        # Master product list with HS codes and duty rates
  pages/                 # Main pages (Home, Products, Orders, Dashboard, Documents)
  store/
    appStore.ts          # Zustand store for app state
  types/                 # TypeScript types for products, orders, documents
  utils/                 # Utility functions (CSV, Excel, JSON, PDF generation)
```

---

## Key Functionalities

### 1. Product Management

- **Add/Edit Products:**  
  Use the "Add Product" button to add new products. Products are linked to HS codes and duty rates from the master list (`products.json`).

- **Import Products:**  
  Use the Excel uploader to bulk import products. Supported fields: `productName`, `hsCode`, `dutyRate`, `category`.

- **Search & Filter:**  
  Search products by name, HS code, or category. Filter by category.

### 2. Order Management

- **Create Orders:**  
  Select products, set quantities, and shipping terms. Duties and totals are calculated automatically.

- **Order Summary:**  
  View a detailed breakdown of items, duties, and totals.

- **Save Orders:**  
  Orders are saved locally and can be used for document generation.

### 3. Export Documentation

- **Generate Documents:**  
  Select an order and fill in exporter/importer details. Generate and download Commercial Invoice and Packing List PDFs.

- **PDF Templates:**  
  Documents are generated using [`generateCommercialInvoice`](src/utils/pdfGenerator.ts) and [`generatePackingList`](src/utils/pdfGenerator.ts).

### 4. Dashboard

- **Analytics:**  
  Visualize export stats, product categories, top destinations, and recent activity.

### 5. AI Chatbot

- **HS Code Assistant:**  
  Click the chat icon to ask the AI for HS code classification and compliance advice.

---

## Data Sources

- **Product Master List:**  
  [`src/data/products.json`](src/data/products.json)  
  Contains product names, HS codes, duty rates, categories, and descriptions.

- **Local Storage:**  
  All user data (products, orders) is persisted in the browser.

---

## Customization

- **Add More Products:**  
  Update [`src/data/products.json`](src/data/products.json) with new products.

- **Change Company Details:**  
  Edit default exporter/importer details in the Documents page.

- **AI API Key:**  
  The Google Generative AI key is set in [`src/components/chat/Chatbot.tsx`](src/components/chat/Chatbot.tsx).  
  Replace with your own key for production use.

---

## Deployment

- **Netlify:**  
  The project includes a [`netlify.toml`](netlify.toml) for easy deployment.

- **Build for Production:**
  ```sh
  npm run build
  # or
  yarn build
  ```

  The output will be in the `dist/` folder.

---

## License

This project is for educational and demonstration purposes.

---

## Acknowledgements

- [jsPDF](https://github.com/parallax/jsPDF)
- [xlsx](https://github.com/SheetJS/sheetjs)
- [PapaParse](https://www.papaparse.com/)
- [Google Generative AI](https://ai.google.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Recharts](https://recharts.org/)

---

## Screenshots

### Dashboard Page
![Dashboard Page](./Screenshots/Dashboard%20Page.png)

### Product Page
![Product Page](./Screenshots/Product%20Page.png)

### Order Page
![Order Page](./Screenshots/Order%20Page.png)

### Document Page
![Document Page](./Screenshots/Document%20Page.png)
