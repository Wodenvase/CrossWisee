export interface JSONProduct {
  productName: string;
  hsCode: string;
  dutyRate: number;
  category: string;
  description: string;
}

export const loadProductsFromJSON = async (): Promise<JSONProduct[]> => {
  try {
    const response = await fetch('/src/data/products.json');
    const products = await response.json();
    return products;
  } catch (error) {
    console.error('Error loading products:', error);
    return [];
  }
};

export const getProductByHSCode = (products: JSONProduct[], hsCode: string): JSONProduct | undefined => {
  return products.find(product => product.hsCode === hsCode);
};

export const getProductsByCategory = (products: JSONProduct[], category: string): JSONProduct[] => {
  return products.filter(product => product.category === category);
};

export const searchProducts = (products: JSONProduct[], query: string): JSONProduct[] => {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(product => 
    product.productName.toLowerCase().includes(lowercaseQuery) ||
    product.hsCode.includes(query) ||
    product.category.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery)
  );
};