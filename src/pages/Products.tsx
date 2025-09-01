import React, { useState, useEffect } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import ProductTable from '../components/products/ProductTable';
import ProductModal from '../components/products/ProductModal';
import { Product } from '../types/product';
import { loadProductsFromJSON, JSONProduct, searchProducts, getProductsByCategory } from '../utils/jsonUtils';
import { useAppStore } from '../store/appStore';

export default function Products() {
  const { products, addProduct, updateProduct, deleteProduct } = useAppStore();
  const [jsonProducts, setJsonProducts] = useState<JSONProduct[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    loadProductsFromJSON().then(jsonProducts => {
      setJsonProducts(jsonProducts);
      setFilteredProducts(products);
    });
  }, [products]);

  const categories = ['All', ...Array.from(new Set(jsonProducts.map(p => p.category)))];

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    applyFilters(query, selectedCategory);
  };

  const handleCategoryFilter = (category: string) => {
    setSelectedCategory(category);
    applyFilters(searchQuery, category);
  };

  const applyFilters = (query: string, category: string) => {
    let filtered = products;

    if (query) {
      const searchResults = searchProducts(jsonProducts, query);
      filtered = products.filter(p => 
        searchResults.some(sr => sr.productName === p.name)
      );
    }

    if (category !== 'All') {
      const categoryProducts = getProductsByCategory(jsonProducts, category);
      filtered = filtered.filter(p => 
        categoryProducts.some(cp => cp.productName === p.name)
      );
    }

    setFilteredProducts(filtered);
  };

  const handleAddProduct = (formData: any) => {
    const jsonProduct = jsonProducts.find(jp => jp.productName === formData.name);
    if (!jsonProduct) return;

    const newProduct: Product = {
      id: Date.now().toString(),
      name: formData.name,
      destinationCountry: formData.destinationCountry,
      hsCode: jsonProduct.hsCode,
      dutyRate: jsonProduct.dutyRate,
      price: formData.price,
      totalPrice: formData.price * (1 + jsonProduct.dutyRate / 100)
    };

    addProduct(newProduct);
  };

  const handleEditProduct = (formData: any) => {
    if (!editingProduct) return;

    const jsonProduct = jsonProducts.find(jp => jp.productName === formData.name);
    if (!jsonProduct) return;

    const updatedProduct: Product = {
      id: editingProduct.id,
      name: formData.name,
      destinationCountry: formData.destinationCountry,
      hsCode: jsonProduct.hsCode,
      dutyRate: jsonProduct.dutyRate,
      price: formData.price,
      totalPrice: formData.price * (1 + jsonProduct.dutyRate / 100)
    };

    updateProduct(editingProduct.id, updatedProduct);
    setEditingProduct(null);
  };

  const handleDelete = deleteProduct;

  return (
    <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div className="px-4 sm:px-0">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-amazon-gray-dark">HS Code Finder</h1>
            <p className="text-gray-600 mt-2">AI-powered product classification</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center px-6 py-3 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-amazon-orange hover:bg-amazon-orange-dark transition-colors"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Product
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amazon-orange focus:border-amazon-orange"
                placeholder="Search products, HS codes, or categories..."
              />
            </div>
            <div className="sm:w-64">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <select
                  value={selectedCategory}
                  onChange={(e) => handleCategoryFilter(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amazon-orange focus:border-amazon-orange"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <ProductTable
            products={filteredProducts}
            onEdit={(product) => {
              setEditingProduct(product);
              setIsModalOpen(true);
            }}
            onDelete={handleDelete}
          />
        </div>
      </div>

      <ProductModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProduct(null);
        }}
        onSubmit={editingProduct ? handleEditProduct : handleAddProduct}
        initialData={editingProduct ? {
          name: editingProduct.name,
          destinationCountry: editingProduct.destinationCountry,
          hsCode: editingProduct.hsCode,
          price: editingProduct.price,
          dutyRate: editingProduct.dutyRate
        } : undefined}
        jsonProducts={jsonProducts}
      />
    </div>
  );
}