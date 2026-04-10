import type { Product } from '../../types/ProductType';

export default function ProductCardLayout (product: Product) {
  return `
  <div class="product-card cursor-pointer rounded-[10px] bg-gradient-to-br from-[#2ECC71] to-[#2ECC71] transition-all duration-300 hover:shadow-[0px_0px_30px_1px_rgba(0,255,117,0.30)]">
    <div class="w-full h-full bg-white rounded-[10px] transition-all duration-200 hover:scale-[0.98] py-2">
      <img src="${product.image}" alt="${product.name}" class="w-full h-40 object-cover rounded-[10px] px-2">
      <div class="p-2 text-black">
        <h2 class="text-lg">${product.name}</h2>
        
        <div class="flex items-center justify-between mt-3">
          <p class="text-sm font-medium w-1/2">R$ ${Number(product.price).toFixed(2)}</p>
          <button class="bg-[#2ECC71] w-full max-w-[80px] rounded-[10px] flex justify-center py-2"><i data-lucide="shopping-bag" style="width: 25px; height: 25px; color: white;"></i></button>
        </div>
      </div>
    </div>
  </div>
  `
};
