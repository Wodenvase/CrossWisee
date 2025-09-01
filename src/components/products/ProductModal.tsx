import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Product } from '../../types/product';
import { JSONProduct } from '../../utils/jsonUtils';

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  initialData?: any;
  jsonProducts: JSONProduct[];
}

const countries = ['USA', 'UK', 'EU', 'Canada', 'Australia', 'Japan', 'Singapore', 'Germany', 'France', 'Netherlands'];

export default function ProductModal({ isOpen, onClose, onSubmit, initialData, jsonProducts }: ProductModalProps) {
  const [formData, setFormData] = useState(
    initialData || {
      name: '',
      destinationCountry: '',
      hsCode: '',
      price: 0,
      dutyRate: 0
    }
  );

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  if (!isOpen) return null;

  const handleProductSelect = (productName: string) => {
    const selectedProduct = jsonProducts.find(p => p.productName === productName);
    if (selectedProduct) {
      setFormData(prev => ({
        ...prev,
        name: selectedProduct.productName,
        hsCode: selectedProduct.hsCode,
        dutyRate: selectedProduct.dutyRate
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
    setFormData({
      name: '',
      destinationCountry: '',
      hsCode: '',
      price: 0,
      dutyRate: 0
    });
  };

  const selectedProduct = jsonProducts.find(p => p.productName === formData.name);

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center">
      <div className="relative p-8 border w-full max-w-md shadow-2xl rounded-xl bg-white">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-amazon-gray-dark">
            {initialData ? 'Edit Product' : 'Add New Product'}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500 transition-colors">
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Select Product</label>
            <select
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-amazon-orange focus:ring-amazon-orange"
              onChange={(e) => handleProductSelect(e.target.value)}
              value={formData.name}
            >
              <option value="">Choose a product...</option>
              {jsonProducts.map((product, index) => (
                <option key={index} value={product.productName}>
                  {product.productName} - {product.hsCode} ({product.dutyRate}%)
                </option>
              ))}
            </select>
            {selectedProduct && (
              <div className="mt-3 p-3 bg-amazon-orange/10 rounded-lg">
                <p className="text-sm text-gray-700">
                  <span className="font-medium">Category:</span> {selectedProduct.category}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-medium">Description:</span> {selectedProduct.description}
                </p>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Destination Country</label>
            <select
              required
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-amazon-orange focus:ring-amazon-orange"
              value={formData.destinationCountry}
              onChange={(e) => setFormData({ ...formData, destinationCountry: e.target.value })}
            >
              <option value="">Select a country</option>
              {countries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">HS Code</label>
              <input
                type="text"
                required
                className="w-full rounded-lg border-gray-300 shadow-sm focus:border-amazon-orange focus:ring-amazon-orange bg-gray-50"
                value={formData.hsCode}
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Duty Rate (%)</label>
              <input
                type="number"
                required
                className="w-full rounded-lg border-gray-300 shadow-sm focus:border-amazon-orange focus:ring-amazon-orange bg-gray-50"
                value={formData.dutyRate}
                readOnly
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Price (₹)</label>
            <input
              type="number"
              required
              min="0"
              step="0.01"
              className="w-full rounded-lg border-gray-300 shadow-sm focus:border-amazon-orange focus:ring-amazon-orange"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
            />
          </div>

          <div className="flex justify-end space-x-3 pt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 text-sm font-medium text-gray-700 bg-white border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-3 text-sm font-medium text-white bg-amazon-orange border border-transparent rounded-lg hover:bg-amazon-orange-dark transition-colors"
            >
              {initialData ? 'Update' : 'Add'} Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}