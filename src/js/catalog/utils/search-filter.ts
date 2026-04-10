import type { Product } from "../../../types/ProductType";

export function searchFilter(text: string, allProducts: Product[]){
  const filtered = allProducts.filter(product =>
    product.name.toLowerCase().includes(text.toLowerCase())
  );
  return filtered
}