import React from 'react';
import { HelpCircle, Package, Calculator } from 'lucide-react';
import { OrderItem } from '../../types/order';
import { Link } from 'react-router-dom';

interface OrderSummaryProps {
  items: OrderItem[];
  subtotal: number;
  totalDuty: number;
  total: number;
  shippingTerms: 'DAP' | 'DDP';
}

export default function OrderSummary({ items, subtotal, totalDuty, total, shippingTerms }: OrderSummaryProps) {
  if (items.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 text-center">
        <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">Order Summary</h3>
        <p className="text-gray-500">Select a product to see order summary</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 sticky top-6">
      <div className="flex items-center mb-6">
        <Calculator className="h-6 w-6 text-amazon-orange mr-2" />
        <h2 className="text-xl font-semibold text-amazon-gray-dark">Order Summary</h2>
      </div>
      
      <div className="space-y-4 mb-6">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between py-3 border-b border-gray-100">
            <div className="flex-1">
              <p className="font-medium text-amazon-gray-dark">{item.name}</p>
              <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
              <p className="text-xs text-gray-400">Duty: {item.dutyRate}%</p>
            </div>
            <div className="text-right">
              <p className="font-medium">₹{(item.price * item.quantity).toFixed(2)}</p>
              <p className="text-sm text-gray-500">+₹{item.dutyAmount.toFixed(2)} duty</p>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-3 py-4 border-t border-gray-200">
        <div className="flex justify-between text-base">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-medium">₹{subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-base items-center">
          <span className="flex items-center text-gray-600">
            Estimated Duty
            <div className="group relative ml-1">
              <HelpCircle className="h-4 w-4 text-gray-400" />
              <div className="hidden group-hover:block absolute bottom-full left-1/2 transform -translate-x-1/2 w-48 p-2 bg-gray-800 text-white text-xs rounded z-10">
                Estimated import duties based on current rates. Final amount may vary.
              </div>
            </div>
          </span>
          <span className="font-medium text-amazon-orange">₹{totalDuty.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-lg font-bold pt-3 border-t border-gray-200">
          <span className="text-amazon-gray-dark">Total ({shippingTerms})</span>
          <span className="text-amazon-orange">₹{total.toFixed(2)}</span>
        </div>
      </div>

      <div className="mt-6 p-4 bg-amazon-orange/10 rounded-lg">
        <p className="text-sm text-gray-700 text-center">
          {shippingTerms === 'DDP' ? 
            '✓ Price includes all duties and taxes' : 
            '⚠️ Additional duties and taxes may be collected upon delivery'}
        </p>
      </div>

      <div className="mt-6 space-y-3">
        <Link 
          to="/documents"
          className="w-full bg-amazon-orange text-white py-3 px-4 rounded-lg hover:bg-amazon-orange-dark transition-colors font-medium text-center block"
        >
          Generate Documents
        </Link>
        <button className="w-full border-2 border-amazon-orange text-amazon-orange py-3 px-4 rounded-lg hover:bg-amazon-orange hover:text-white transition-colors font-medium">
          Save Order
        </button>
      </div>
    </div>
  );
}