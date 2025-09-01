import React, { useState, useEffect } from 'react';
import { Plus, Trash2, FileText, Package } from 'lucide-react';
import OrderSummary from '../components/orders/OrderSummary';
import { OrderItem } from '../types/order';
import { generateCommercialInvoice, generatePackingList, DocumentData } from '../utils/pdfGenerator';
import { useAppStore } from '../store/appStore';

export default function Orders() {
  const { products, currentOrder, createOrder, addOrderItem, updateOrderItem, removeOrderItem, updateOrderShippingTerms, saveOrder, clearCurrentOrder } = useAppStore();
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [shippingAddress, setShippingAddress] = useState('');

  useEffect(() => {
    if (!currentOrder) {
      createOrder();
    }
  }, []);

  if (!currentOrder) return null;

  const addProduct = () => {
    const product = products.find(p => p.name === selectedProduct);
    if (!product) return;

    const basePrice = product.price * quantity;
    const dutyAmount = (basePrice * product.dutyRate) / 100;
    const total = basePrice + dutyAmount;

    const newItem: OrderItem = {
      id: Date.now().toString(),
      name: product.name,
      quantity,
      price: product.price,
      dutyRate: product.dutyRate,
      dutyAmount,
      total
    };

    addOrderItem(newItem);
    setSelectedProduct('');
    setQuantity(1);
  };

  const updateQuantity = (id: string, newQuantity: number) => {
    updateOrderItem(id, { quantity: newQuantity });
  };

  const generateDocuments = () => {
    if (!currentOrder) return;

    const documentData: DocumentData = {
      orderNumber: `ORD-${Date.now()}`,
      date: new Date().toLocaleDateString(),
      exporterDetails: {
        companyName: 'Your Company Name',
        address: 'Your Company Address',
        iecNumber: 'IEC1234567890',
        adCode: 'AD123456',
        gstLut: 'LUT/GST/2024/001',
        panNumber: 'ABCDE1234F'
      },
      importerDetails: {
        name: 'Importer Name',
        address: shippingAddress || 'Importer Address',
        country: 'Destination Country'
      },
      products: currentOrder.items.map(item => ({
        name: item.name,
        hsCode: products.find(p => p.name === item.name)?.hsCode || '',
        quantity: item.quantity,
        unitPrice: item.price,
        totalPrice: item.price * item.quantity,
        dutyRate: item.dutyRate,
        dutyAmount: item.dutyAmount
      })),
      totals: {
        subtotal: currentOrder.subtotal,
        totalDuty: currentOrder.totalDuty,
        grandTotal: currentOrder.total
      },
      shippingTerms: currentOrder.shippingTerms
    };

    // Generate Commercial Invoice
    const invoice = generateCommercialInvoice(documentData);
    invoice.save(`commercial-invoice-${documentData.orderNumber}.pdf`);

    // Generate Packing List
    const packingList = generatePackingList(documentData);
    packingList.save(`packing-list-${documentData.orderNumber}.pdf`);
  };

  const selectedProductData = products.find(p => p.name === selectedProduct);

  return (
    <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div className="px-4 sm:px-0">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-amazon-gray-dark">Create Order</h1>
            <p className="text-gray-600 mt-2">Generate orders with accurate duty calculations and compliance data</p>
          </div>
          <div className="flex items-center space-x-3">
            <Package className="h-8 w-8 text-amazon-orange" />
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Product Selection */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-amazon-gray-dark mb-6 flex items-center">
                <Plus className="h-6 w-6 text-amazon-orange mr-2" />
                Product Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Product</label>
                  <select
                    value={selectedProduct}
                    onChange={(e) => setSelectedProduct(e.target.value)}
                    className="w-full rounded-lg border-gray-300 shadow-sm focus:border-amazon-orange focus:ring-amazon-orange"
                  >
                    <option value="">Choose a product...</option>
                    {products.map((product, index) => (
                      <option key={index} value={product.name}>
                        {product.name} - {product.hsCode} ({product.dutyRate}% duty) - ₹{product.price}
                      </option>
                    ))}
                  </select>
                  {selectedProductData && (
                    <div className="mt-3 p-3 bg-amazon-orange/10 rounded-lg">
                      <p className="text-sm text-gray-700">
                        <span className="font-medium">Price:</span> ₹{selectedProductData.price}
                      </p>
                      <p className="text-sm text-gray-700">
                        <span className="font-medium">Duty Rate:</span> {selectedProductData.dutyRate}%
                      </p>
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value))}
                    className="w-full rounded-lg border-gray-300 shadow-sm focus:border-amazon-orange focus:ring-amazon-orange"
                  />
                </div>
                <div>
                  <button
                    onClick={addProduct}
                    disabled={!selectedProduct}
                    className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-amazon-orange hover:bg-amazon-orange-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amazon-orange disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    Add to Order
                  </button>
                </div>
              </div>
            </div>

            {/* Shipping Details */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-amazon-gray-dark mb-6">Shipping Details</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Shipping Terms</label>
                  <select 
                    className="w-full rounded-lg border-gray-300 shadow-sm focus:border-amazon-orange focus:ring-amazon-orange"
                    value={currentOrder.shippingTerms}
                    onChange={(e) => updateOrderShippingTerms(e.target.value as 'DAP' | 'DDP')}
                  >
                    <option value="DDP">DDP - Delivered Duty Paid</option>
                    <option value="DAP">DAP - Delivered at Place</option>
                  </select>
                  <p className="mt-2 text-sm text-gray-500">
                    {currentOrder.shippingTerms === 'DDP' 
                      ? 'Seller pays all duties and taxes' 
                      : 'Buyer pays duties and taxes upon delivery'}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Shipping Address</label>
                  <textarea 
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    className="w-full rounded-lg border-gray-300 shadow-sm focus:border-amazon-orange focus:ring-amazon-orange"
                    rows={3}
                    placeholder="Enter complete shipping address"
                  />
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-amazon-gray-dark mb-6">Order Items</h2>
              {currentOrder.items.length === 0 ? (
                <div className="text-center py-12">
                  <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">No items added yet</p>
                  <p className="text-gray-400">Add products to see your order summary</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {currentOrder.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-amazon-orange transition-colors">
                      <div className="flex-1">
                        <h3 className="font-medium text-amazon-gray-dark">{item.name}</h3>
                        <p className="text-sm text-gray-500">
                          HS Code: {products.find(p => p.name === item.name)?.hsCode} | 
                          Duty Rate: {item.dutyRate}%
                        </p>
                        <p className="text-sm text-gray-600">
                          ₹{item.price} × {item.quantity} + ₹{item.dutyAmount.toFixed(2)} duty = ₹{item.total.toFixed(2)}
                        </p>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="w-20">
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                            className="w-full text-center rounded border-gray-300 focus:border-amazon-orange focus:ring-amazon-orange"
                          />
                        </div>
                        <button
                          onClick={() => removeOrderItem(item.id)}
                          className="text-red-600 hover:text-red-800 p-2 hover:bg-red-50 rounded transition-colors"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            {currentOrder.items.length > 0 && (
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={generateDocuments}
                  className="flex-1 inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-amazon-orange hover:bg-amazon-orange-dark transition-colors"
                >
                  <FileText className="h-5 w-5 mr-2" />
                  Generate Documents
                </button>
                <button
                  onClick={() => {
                    saveOrder();
                    createOrder();
                    setShippingAddress('');
                  }}
                  className="flex-1 inline-flex items-center justify-center px-6 py-3 border-2 border-amazon-orange rounded-lg text-base font-medium text-amazon-orange hover:bg-amazon-orange hover:text-white transition-colors"
                >
                  <Plus className="h-5 w-5 mr-2" />
                  Save & Create New Order
                </button>
              </div>
            )}
          </div>

          <div>
            <OrderSummary
              items={currentOrder.items}
              subtotal={currentOrder.subtotal}
              totalDuty={currentOrder.totalDuty}
              total={currentOrder.total}
              shippingTerms={currentOrder.shippingTerms}
            />
          </div>
        </div>
      </div>
    </div>
  );
}