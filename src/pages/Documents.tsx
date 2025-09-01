import React, { useState } from 'react';
import { FileText, Download, Package, Building, Globe, CheckCircle, AlertCircle } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { generateCommercialInvoice, generatePackingList, DocumentData } from '../utils/pdfGenerator';

export default function Documents() {
  const { orders, products } = useAppStore();
  const [selectedOrderId, setSelectedOrderId] = useState<string>('');
  const [exporterDetails, setExporterDetails] = useState({
    companyName: 'Your Export Company Ltd.',
    address: '123 Business District, Mumbai, Maharashtra 400001, India',
    iecNumber: 'IEC1234567890',
    adCode: 'AD123456',
    gstLut: 'LUT/GST/2024/001',
    panNumber: 'ABCDE1234F',
    phone: '+91 98765 43210',
    email: 'exports@yourcompany.com'
  });
  const [importerDetails, setImporterDetails] = useState({
    name: 'International Buyer Inc.',
    address: '456 Trade Avenue, New York, NY 10001, USA',
    country: 'United States'
  });

  const selectedOrder = orders.find(order => order.id === selectedOrderId);

  const generateDocuments = () => {
    if (!selectedOrder) return;

    const documentData: DocumentData = {
      orderNumber: `INV-${selectedOrder.id.slice(-6)}`,
      date: new Date().toLocaleDateString('en-GB'),
      exporterDetails,
      importerDetails,
      products: selectedOrder.items.map(item => {
        const product = products.find(p => p.name === item.name);
        return {
          name: item.name,
          hsCode: product?.hsCode || '',
          quantity: item.quantity,
          unitPrice: item.price,
          totalPrice: item.price * item.quantity,
          dutyRate: item.dutyRate,
          dutyAmount: item.dutyAmount
        };
      }),
      totals: {
        subtotal: selectedOrder.subtotal,
        totalDuty: selectedOrder.totalDuty,
        grandTotal: selectedOrder.total
      },
      shippingTerms: selectedOrder.shippingTerms
    };

    // Generate and download both documents
    const invoice = generateCommercialInvoice(documentData);
    invoice.save(`commercial-invoice-${documentData.orderNumber}.pdf`);

    const packingList = generatePackingList(documentData);
    packingList.save(`packing-list-${documentData.orderNumber}.pdf`);
  };

  return (
    <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div className="px-4 sm:px-0">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-amazon-gray-dark">Export Documents</h1>
            <p className="text-gray-600 mt-2">Generate professional export documentation from your orders</p>
          </div>
          <div className="flex items-center space-x-3">
            <FileText className="h-8 w-8 text-amazon-orange" />
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Orders Available</h3>
            <p className="text-gray-500 mb-6">Create an order first to generate export documents</p>
            <a
              href="/orders"
              className="inline-flex items-center px-6 py-3 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-amazon-orange hover:bg-amazon-orange-dark transition-colors"
            >
              <Package className="h-5 w-5 mr-2" />
              Create Order
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Order Selection */}
            <div className="lg:col-span-2 space-y-6">
              {/* Order Selection Card */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center mb-6">
                  <Package className="h-6 w-6 text-amazon-orange mr-2" />
                  <h2 className="text-xl font-semibold text-amazon-gray-dark">Select Order</h2>
                </div>
                <div className="space-y-3">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                        selectedOrderId === order.id
                          ? 'border-amazon-orange bg-amazon-orange/5'
                          : 'border-gray-200 hover:border-amazon-orange/50'
                      }`}
                      onClick={() => setSelectedOrderId(order.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center">
                            <div className={`w-4 h-4 rounded-full mr-3 ${
                              selectedOrderId === order.id ? 'bg-amazon-orange' : 'bg-gray-300'
                            }`}></div>
                            <h3 className="font-semibold text-amazon-gray-dark">
                              Order #{order.id.slice(-6)}
                            </h3>
                            <span className={`ml-3 px-2 py-1 text-xs rounded-full ${
                              order.status === 'completed' ? 'bg-green-100 text-green-800' :
                              order.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {order.status}
                            </span>
                          </div>
                          <div className="mt-2 grid grid-cols-2 gap-4 text-sm text-gray-600">
                            <div>
                              <span className="font-medium">{order.items.length}</span> items
                            </div>
                            <div>
                              <span className="font-medium">₹{order.total.toLocaleString()}</span> total
                            </div>
                            <div>
                              Terms: <span className="font-medium">{order.shippingTerms}</span>
                            </div>
                            <div>
                              Duty: <span className="font-medium">₹{order.totalDuty.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {selectedOrderId === order.id && (
                        <div className="mt-4 pt-4 border-t border-amazon-orange/20">
                          <h4 className="font-medium text-amazon-gray-dark mb-2">Order Items:</h4>
                          <div className="space-y-2">
                            {order.items.map((item) => {
                              const product = products.find(p => p.name === item.name);
                              return (
                                <div key={item.id} className="flex justify-between items-center text-sm">
                                  <div>
                                    <span className="font-medium">{item.name}</span>
                                    <span className="text-gray-500 ml-2">({product?.hsCode})</span>
                                  </div>
                                  <div className="text-right">
                                    <div>Qty: {item.quantity} × ₹{item.price}</div>
                                    <div className="text-xs text-gray-500">
                                      +₹{item.dutyAmount.toFixed(2)} duty ({item.dutyRate}%)
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Company Details */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center mb-6">
                  <Building className="h-6 w-6 text-amazon-orange mr-2" />
                  <h2 className="text-xl font-semibold text-amazon-gray-dark">Exporter Details</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                    <input
                      type="text"
                      value={exporterDetails.companyName}
                      onChange={(e) => setExporterDetails({ ...exporterDetails, companyName: e.target.value })}
                      className="w-full rounded-lg border-gray-300 shadow-sm focus:border-amazon-orange focus:ring-amazon-orange"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">IEC Number</label>
                    <input
                      type="text"
                      value={exporterDetails.iecNumber}
                      onChange={(e) => setExporterDetails({ ...exporterDetails, iecNumber: e.target.value })}
                      className="w-full rounded-lg border-gray-300 shadow-sm focus:border-amazon-orange focus:ring-amazon-orange"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Company Address</label>
                    <textarea
                      value={exporterDetails.address}
                      onChange={(e) => setExporterDetails({ ...exporterDetails, address: e.target.value })}
                      rows={3}
                      className="w-full rounded-lg border-gray-300 shadow-sm focus:border-amazon-orange focus:ring-amazon-orange"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">AD Code</label>
                    <input
                      type="text"
                      value={exporterDetails.adCode}
                      onChange={(e) => setExporterDetails({ ...exporterDetails, adCode: e.target.value })}
                      className="w-full rounded-lg border-gray-300 shadow-sm focus:border-amazon-orange focus:ring-amazon-orange"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">GST LUT</label>
                    <input
                      type="text"
                      value={exporterDetails.gstLut}
                      onChange={(e) => setExporterDetails({ ...exporterDetails, gstLut: e.target.value })}
                      className="w-full rounded-lg border-gray-300 shadow-sm focus:border-amazon-orange focus:ring-amazon-orange"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">PAN Number</label>
                    <input
                      type="text"
                      value={exporterDetails.panNumber}
                      onChange={(e) => setExporterDetails({ ...exporterDetails, panNumber: e.target.value })}
                      className="w-full rounded-lg border-gray-300 shadow-sm focus:border-amazon-orange focus:ring-amazon-orange"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Contact Email</label>
                    <input
                      type="email"
                      value={exporterDetails.email}
                      onChange={(e) => setExporterDetails({ ...exporterDetails, email: e.target.value })}
                      className="w-full rounded-lg border-gray-300 shadow-sm focus:border-amazon-orange focus:ring-amazon-orange"
                    />
                  </div>
                </div>
              </div>

              {/* Importer Details */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center mb-6">
                  <Globe className="h-6 w-6 text-amazon-orange mr-2" />
                  <h2 className="text-xl font-semibold text-amazon-gray-dark">Importer Details</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                    <input
                      type="text"
                      value={importerDetails.name}
                      onChange={(e) => setImporterDetails({ ...importerDetails, name: e.target.value })}
                      className="w-full rounded-lg border-gray-300 shadow-sm focus:border-amazon-orange focus:ring-amazon-orange"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
                    <select
                      value={importerDetails.country}
                      onChange={(e) => setImporterDetails({ ...importerDetails, country: e.target.value })}
                      className="w-full rounded-lg border-gray-300 shadow-sm focus:border-amazon-orange focus:ring-amazon-orange"
                    >
                      <option value="United States">United States</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Germany">Germany</option>
                      <option value="Canada">Canada</option>
                      <option value="Australia">Australia</option>
                      <option value="Japan">Japan</option>
                      <option value="Singapore">Singapore</option>
                      <option value="France">France</option>
                      <option value="Netherlands">Netherlands</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Complete Address</label>
                    <textarea
                      value={importerDetails.address}
                      onChange={(e) => setImporterDetails({ ...importerDetails, address: e.target.value })}
                      rows={3}
                      className="w-full rounded-lg border-gray-300 shadow-sm focus:border-amazon-orange focus:ring-amazon-orange"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Document Preview & Generation */}
            <div className="space-y-6">
              {/* Order Summary */}
              {selectedOrder ? (
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center mb-6">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-2" />
                    <h2 className="text-xl font-semibold text-amazon-gray-dark">Selected Order</h2>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-amazon-orange/5 rounded-lg p-4">
                      <div className="flex justify-between items-center mb-3">
                        <span className="font-semibold text-amazon-gray-dark">Order #{selectedOrder.id.slice(-6)}</span>
                        <span className={`px-3 py-1 text-sm rounded-full ${
                          selectedOrder.status === 'completed' ? 'bg-green-100 text-green-800' :
                          selectedOrder.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {selectedOrder.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Items:</span>
                          <span className="font-medium ml-2">{selectedOrder.items.length}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Terms:</span>
                          <span className="font-medium ml-2">{selectedOrder.shippingTerms}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Subtotal:</span>
                          <span className="font-medium ml-2">₹{selectedOrder.subtotal.toLocaleString()}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Total Duty:</span>
                          <span className="font-medium ml-2">₹{selectedOrder.totalDuty.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="mt-3 pt-3 border-t border-amazon-orange/20">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-semibold text-amazon-gray-dark">Grand Total:</span>
                          <span className="text-xl font-bold text-amazon-orange">₹{selectedOrder.total.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div>
                      <h4 className="font-medium text-amazon-gray-dark mb-3">Order Items:</h4>
                      <div className="space-y-2">
                        {selectedOrder.items.map((item) => {
                          const product = products.find(p => p.name === item.name);
                          return (
                            <div key={item.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                              <div>
                                <div className="font-medium text-amazon-gray-dark">{item.name}</div>
                                <div className="text-sm text-gray-500">
                                  HS: {product?.hsCode} | Duty: {item.dutyRate}%
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-medium">₹{(item.price * item.quantity).toLocaleString()}</div>
                                <div className="text-sm text-gray-500">Qty: {item.quantity}</div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center mb-4">
                    <AlertCircle className="h-6 w-6 text-gray-400 mr-2" />
                    <h2 className="text-xl font-semibold text-gray-500">No Order Selected</h2>
                  </div>
                  <p className="text-gray-500">Please select an order from the list above to generate documents.</p>
                </div>
              )}

              {/* Document Generation */}
              {selectedOrder && (
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center mb-6">
                    <FileText className="h-6 w-6 text-amazon-orange mr-2" />
                    <h2 className="text-xl font-semibold text-amazon-gray-dark">Generate Documents</h2>
                  </div>
                  
                  <div className="space-y-4 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 border-2 border-amazon-orange/20 rounded-lg bg-amazon-orange/5">
                        <div className="flex items-center mb-2">
                          <FileText className="h-5 w-5 text-amazon-orange mr-2" />
                          <h3 className="font-medium text-amazon-gray-dark">Commercial Invoice</h3>
                        </div>
                        <p className="text-sm text-gray-600">
                          Official invoice for customs clearance with all product details, pricing, and duty calculations.
                        </p>
                      </div>
                      <div className="p-4 border-2 border-amazon-orange/20 rounded-lg bg-amazon-orange/5">
                        <div className="flex items-center mb-2">
                          <Package className="h-5 w-5 text-amazon-orange mr-2" />
                          <h3 className="font-medium text-amazon-gray-dark">Packing List</h3>
                        </div>
                        <p className="text-sm text-gray-600">
                          Detailed list of package contents with weights and dimensions for shipping.
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={generateDocuments}
                    className="w-full inline-flex items-center justify-center px-6 py-4 border border-transparent rounded-lg shadow-sm text-lg font-medium text-white bg-amazon-orange hover:bg-amazon-orange-dark transform hover:scale-105 transition-all duration-200"
                  >
                    <Download className="h-6 w-6 mr-3" />
                    Generate & Download Documents
                  </button>
                  
                  <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5" />
                      <div className="text-sm text-blue-700">
                        <p className="font-medium mb-1">Documents will include:</p>
                        <ul className="list-disc list-inside space-y-1 text-blue-600">
                          <li>Commercial Invoice with all product details and pricing</li>
                          <li>Packing List with item descriptions and weights</li>
                          <li>All compliance information (IEC, AD Code, GST LUT)</li>
                          <li>Accurate HS codes and duty calculations</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}