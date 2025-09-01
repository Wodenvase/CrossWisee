import jsPDF from 'jspdf';

export interface DocumentData {
  orderNumber: string;
  date: string;
  exporterDetails: {
    companyName: string;
    address: string;
    iecNumber: string;
    adCode: string;
    gstLut: string;
    panNumber: string;
    phone?: string;
    email?: string;
  };
  importerDetails: {
    name: string;
    address: string;
    country: string;
  };
  products: Array<{
    name: string;
    hsCode: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    dutyRate: number;
    dutyAmount: number;
  }>;
  totals: {
    subtotal: number;
    totalDuty: number;
    grandTotal: number;
  };
  shippingTerms: string;
}

export const generateCommercialInvoice = (data: DocumentData): jsPDF => {
  const pdf = new jsPDF();
  const pageWidth = pdf.internal.pageSize.width;
  let yPosition = 20;

  // Header with company branding
  pdf.setFillColor(255, 153, 0);
  pdf.rect(0, 0, pageWidth, 35, 'F');
  
  pdf.setFontSize(24);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(255, 255, 255);
  pdf.text('COMMERCIAL INVOICE', pageWidth / 2, 25, { align: 'center' });
  
  // Invoice details
  pdf.setTextColor(0, 0, 0);
  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'normal');
  yPosition = 50;
  
  pdf.setFont('helvetica', 'bold');
  pdf.text(`Invoice No: ${data.orderNumber}`, 20, yPosition);
  pdf.text(`Date: ${data.date}`, pageWidth - 20, yPosition, { align: 'right' });
  pdf.text(`Terms: ${data.shippingTerms}`, pageWidth - 20, yPosition + 8, { align: 'right' });
  
  yPosition += 25;

  // Exporter section
  pdf.setFillColor(248, 249, 250);
  pdf.rect(15, yPosition - 5, (pageWidth - 35) / 2, 70, 'F');
  pdf.setDrawColor(255, 153, 0);
  pdf.setLineWidth(2);
  pdf.rect(15, yPosition - 5, (pageWidth - 35) / 2, 70);
  
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  pdf.text('EXPORTER', 20, yPosition);
  yPosition += 10;
  
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10);
  pdf.text(data.exporterDetails.companyName, 20, yPosition);
  yPosition += 6;
  
  const addressLines = pdf.splitTextToSize(data.exporterDetails.address, 80);
  pdf.text(addressLines, 20, yPosition);
  yPosition += addressLines.length * 6;
  
  pdf.setFont('helvetica', 'bold');
  pdf.text(`IEC: ${data.exporterDetails.iecNumber}`, 20, yPosition);
  yPosition += 6;
  pdf.text(`AD Code: ${data.exporterDetails.adCode}`, 20, yPosition);
  yPosition += 6;
  pdf.text(`GST LUT: ${data.exporterDetails.gstLut}`, 20, yPosition);
  yPosition += 6;
  pdf.text(`PAN: ${data.exporterDetails.panNumber}`, 20, yPosition);

  // Importer section
  const importerX = pageWidth / 2 + 5;
  let importerY = 75;
  
  pdf.setFillColor(248, 249, 250);
  pdf.rect(importerX, importerY - 5, (pageWidth - 35) / 2, 70, 'F');
  pdf.setDrawColor(255, 153, 0);
  pdf.rect(importerX, importerY - 5, (pageWidth - 35) / 2, 70);
  
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  pdf.text('IMPORTER', importerX + 5, importerY);
  importerY += 10;
  
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10);
  pdf.text(data.importerDetails.name, importerX + 5, importerY);
  importerY += 6;
  
  const importerAddressLines = pdf.splitTextToSize(data.importerDetails.address, 80);
  pdf.text(importerAddressLines, importerX + 5, importerY);
  importerY += importerAddressLines.length * 6;
  
  pdf.setFont('helvetica', 'bold');
  pdf.text(data.importerDetails.country, importerX + 5, importerY);

  yPosition = 155;

  // Products table
  pdf.setFillColor(255, 153, 0);
  pdf.rect(15, yPosition, pageWidth - 30, 15, 'F');
  
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(12);
  pdf.setTextColor(255, 255, 255);
  pdf.text('PRODUCT DETAILS', 20, yPosition + 10);
  
  yPosition += 20;
  
  // Table headers
  pdf.setFillColor(240, 240, 240);
  pdf.rect(15, yPosition - 5, pageWidth - 30, 12, 'F');
  pdf.setDrawColor(200, 200, 200);
  pdf.rect(15, yPosition - 5, pageWidth - 30, 12);
  
  pdf.setTextColor(0, 0, 0);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(9);
  pdf.text('Description', 20, yPosition);
  pdf.text('HS Code', 85, yPosition);
  pdf.text('Qty', 120, yPosition);
  pdf.text('Unit Price', 135, yPosition);
  pdf.text('Amount', 165, yPosition);
  pdf.text('Duty', 185, yPosition);
  
  yPosition += 10;

  // Product rows
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8);
  data.products.forEach((product, index) => {
    if (index % 2 === 0) {
      pdf.setFillColor(250, 250, 250);
      pdf.rect(15, yPosition - 3, pageWidth - 30, 12, 'F');
    }
    
    pdf.setDrawColor(230, 230, 230);
    pdf.rect(15, yPosition - 3, pageWidth - 30, 12);
    
    const productName = product.name.length > 25 ? product.name.substring(0, 22) + '...' : product.name;
    pdf.text(productName, 20, yPosition + 2);
    pdf.text(product.hsCode, 85, yPosition + 2);
    pdf.text(product.quantity.toString(), 120, yPosition + 2);
    pdf.text(`₹${product.unitPrice.toLocaleString()}`, 135, yPosition + 2);
    pdf.text(`₹${product.totalPrice.toLocaleString()}`, 165, yPosition + 2);
    pdf.text(`₹${product.dutyAmount.toFixed(0)}`, 185, yPosition + 2);
    yPosition += 12;
  });

  yPosition += 10;

  // Totals section
  pdf.setFillColor(255, 153, 0);
  pdf.rect(130, yPosition - 5, pageWidth - 145, 45, 'F');
  pdf.setDrawColor(255, 153, 0);
  pdf.setLineWidth(2);
  pdf.rect(130, yPosition - 5, pageWidth - 145, 45);
  
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(11);
  pdf.setTextColor(255, 255, 255);
  pdf.text(`Subtotal: ₹${data.totals.subtotal.toLocaleString()}`, 135, yPosition + 5);
  pdf.text(`Total Duty: ₹${data.totals.totalDuty.toLocaleString()}`, 135, yPosition + 15);
  pdf.setFontSize(12);
  pdf.text(`GRAND TOTAL: ₹${data.totals.grandTotal.toLocaleString()}`, 135, yPosition + 30);

  // Declaration
  yPosition += 60;
  pdf.setTextColor(0, 0, 0);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10);
  pdf.text('DECLARATION:', 20, yPosition);
  yPosition += 8;
  
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  const declaration = 'We declare that this invoice shows the actual price of the goods described and that all particulars are true and correct. The goods are of Indian origin and comply with all applicable export regulations.';
  const declarationLines = pdf.splitTextToSize(declaration, pageWidth - 40);
  pdf.text(declarationLines, 20, yPosition);

  // Footer
  yPosition = 280;
  pdf.setFontSize(8);
  pdf.setFont('helvetica', 'italic');
  pdf.setTextColor(100, 100, 100);
  pdf.text('This is a computer generated document and does not require physical signature.', pageWidth / 2, yPosition, { align: 'center' });
  pdf.text(`Generated on ${new Date().toLocaleString()}`, pageWidth / 2, yPosition + 6, { align: 'center' });

  return pdf;
};

export const generatePackingList = (data: DocumentData): jsPDF => {
  const pdf = new jsPDF();
  const pageWidth = pdf.internal.pageSize.width;
  let yPosition = 20;

  // Header
  pdf.setFillColor(255, 153, 0);
  pdf.rect(0, 0, pageWidth, 35, 'F');
  
  pdf.setFontSize(24);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(255, 255, 255);
  pdf.text('PACKING LIST', pageWidth / 2, 25, { align: 'center' });
  
  // Document details
  pdf.setTextColor(0, 0, 0);
  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'normal');
  yPosition = 50;
  
  pdf.setFont('helvetica', 'bold');
  pdf.text(`Packing List No: ${data.orderNumber}-PL`, 20, yPosition);
  pdf.text(`Date: ${data.date}`, pageWidth - 20, yPosition, { align: 'right' });
  pdf.text(`Invoice Ref: ${data.orderNumber}`, pageWidth - 20, yPosition + 8, { align: 'right' });
  
  yPosition += 25;

  // Shipper and consignee
  pdf.setFillColor(248, 249, 250);
  pdf.rect(15, yPosition - 5, (pageWidth - 35) / 2, 50, 'F');
  pdf.setDrawColor(255, 153, 0);
  pdf.setLineWidth(1);
  pdf.rect(15, yPosition - 5, (pageWidth - 35) / 2, 50);
  
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(12);
  pdf.text('SHIPPER', 20, yPosition);
  yPosition += 8;
  
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  pdf.text(data.exporterDetails.companyName, 20, yPosition);
  yPosition += 6;
  const shipperAddress = pdf.splitTextToSize(data.exporterDetails.address, 80);
  pdf.text(shipperAddress, 20, yPosition);

  // Consignee
  const consigneeX = pageWidth / 2 + 5;
  let consigneeY = 75;
  
  pdf.setFillColor(248, 249, 250);
  pdf.rect(consigneeX, consigneeY - 5, (pageWidth - 35) / 2, 50, 'F');
  pdf.setDrawColor(255, 153, 0);
  pdf.rect(consigneeX, consigneeY - 5, (pageWidth - 35) / 2, 50);
  
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(12);
  pdf.text('CONSIGNEE', consigneeX + 5, consigneeY);
  consigneeY += 8;
  
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  pdf.text(data.importerDetails.name, consigneeX + 5, consigneeY);
  consigneeY += 6;
  const consigneeAddress = pdf.splitTextToSize(data.importerDetails.address, 80);
  pdf.text(consigneeAddress, consigneeX + 5, consigneeY);

  yPosition = 135;

  // Package contents
  pdf.setFillColor(255, 153, 0);
  pdf.rect(15, yPosition, pageWidth - 30, 15, 'F');
  
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(12);
  pdf.setTextColor(255, 255, 255);
  pdf.text('PACKAGE CONTENTS', 20, yPosition + 10);
  
  yPosition += 20;
  
  // Table headers
  pdf.setFillColor(240, 240, 240);
  pdf.rect(15, yPosition - 5, pageWidth - 30, 12, 'F');
  pdf.setDrawColor(200, 200, 200);
  pdf.rect(15, yPosition - 5, pageWidth - 30, 12);
  
  pdf.setTextColor(0, 0, 0);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(9);
  pdf.text('S.No', 20, yPosition);
  pdf.text('Description', 35, yPosition);
  pdf.text('HS Code', 100, yPosition);
  pdf.text('Quantity', 135, yPosition);
  pdf.text('Unit Weight', 155, yPosition);
  pdf.text('Total Weight', 175, yPosition);
  
  yPosition += 10;

  // Product rows
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8);
  let totalWeight = 0;
  
  data.products.forEach((product, index) => {
    if (index % 2 === 0) {
      pdf.setFillColor(250, 250, 250);
      pdf.rect(15, yPosition - 3, pageWidth - 30, 12, 'F');
    }
    
    pdf.setDrawColor(230, 230, 230);
    pdf.rect(15, yPosition - 3, pageWidth - 30, 12);
    
    const unitWeight = 0.5; // Estimated 0.5kg per unit
    const itemWeight = product.quantity * unitWeight;
    totalWeight += itemWeight;
    
    pdf.text((index + 1).toString(), 20, yPosition + 2);
    const productName = product.name.length > 20 ? product.name.substring(0, 17) + '...' : product.name;
    pdf.text(productName, 35, yPosition + 2);
    pdf.text(product.hsCode, 100, yPosition + 2);
    pdf.text(product.quantity.toString(), 135, yPosition + 2);
    pdf.text(`${unitWeight} kg`, 155, yPosition + 2);
    pdf.text(`${itemWeight.toFixed(1)} kg`, 175, yPosition + 2);
    yPosition += 12;
  });

  // Total weight
  yPosition += 5;
  pdf.setFillColor(255, 153, 0);
  pdf.rect(150, yPosition - 5, pageWidth - 165, 15, 'F');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10);
  pdf.setTextColor(255, 255, 255);
  pdf.text(`TOTAL WEIGHT: ${totalWeight.toFixed(1)} KG`, 155, yPosition + 5);

  // Package information
  yPosition += 30;
  pdf.setTextColor(0, 0, 0);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(11);
  pdf.text('PACKAGE INFORMATION:', 20, yPosition);
  yPosition += 10;
  
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  pdf.text(`Number of Packages: ${data.products.length}`, 20, yPosition);
  yPosition += 6;
  pdf.text(`Total Gross Weight: ${totalWeight.toFixed(1)} KG`, 20, yPosition);
  yPosition += 6;
  pdf.text(`Total Net Weight: ${(totalWeight * 0.9).toFixed(1)} KG`, 20, yPosition);
  yPosition += 6;
  pdf.text('Package Type: Cartons', 20, yPosition);

  // Certification
  yPosition += 20;
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10);
  pdf.text('CERTIFICATION:', 20, yPosition);
  yPosition += 8;
  
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  const certification = 'We hereby certify that the above particulars are true and correct and that the goods are properly packed and marked for export in accordance with the terms of sale.';
  const certificationLines = pdf.splitTextToSize(certification, pageWidth - 40);
  pdf.text(certificationLines, 20, yPosition);

  // Signature section
  yPosition += 30;
  pdf.setDrawColor(0, 0, 0);
  pdf.line(20, yPosition, 80, yPosition);
  pdf.text('Authorized Signature', 20, yPosition + 8);
  
  pdf.line(pageWidth - 80, yPosition, pageWidth - 20, yPosition);
  pdf.text('Date & Stamp', pageWidth - 80, yPosition + 8);

  // Footer
  yPosition = 280;
  pdf.setFontSize(8);
  pdf.setFont('helvetica', 'italic');
  pdf.setTextColor(100, 100, 100);
  pdf.text('This packing list is computer generated and certified for international shipping.', pageWidth / 2, yPosition, { align: 'center' });

  return pdf;
};