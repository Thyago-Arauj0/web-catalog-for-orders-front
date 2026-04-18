import type { Product } from '../../types/ProductType';

export default function ProductCardLayout (product: Product) {
  return `
  <div class="product-card max-w-[290px] cursor-pointer rounded-[10px] bg-gradient-to-br from-[#2ECC71] to-[#2ECC71] transition-all duration-300 hover:shadow-[0px_0px_30px_1px_rgba(0,255,117,0.30)]" data-id="${product.id}">
    <div class="w-full h-full bg-white rounded-[10px] transition-all duration-200 hover:scale-[0.98] py-2">
      <img src="${product.image}" alt="${product.name}" class="w-full h-40 object-cover rounded-[10px] px-2">
      <div class="p-2 text-black">
        <h2 class="text-lg break-words font-bold text-[#2ECC71]">${product.name}</h2>
        
        <div class="flex items-center justify-between my-3">
          <p class="text-lg w-1/2">R$ ${Number(product.price).toFixed(2)}</p>
        </div>
      </div>
    </div>
  </div>
  `
};
