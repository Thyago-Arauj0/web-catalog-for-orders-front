export default function ModalItemExisting(){
  return `
    <div id="productModal" class="fixed inset-0 bg-black/60 flex items-center justify-center z-50 opacity-0 invisible modal-transition">
      <div class="bg-white rounded-2xl max-w-md w-full mx-4 shadow-2xl">
        
        <!-- Header -->
        <div class="flex justify-between items-center border-b border-[#EAEAEA] p-5">
          <h3 class="text-xl font-bold flex items-center gap-2 text-[#333333]">
            <i class="fas fa-exclamation-circle text-yellow-400"></i>
            Item já adicionado
          </h3>
          <button id="closeModalBtn" class="text-gray-400 hover:text-gray-600 text-2xl leading-5 transition">&times;</button>
        </div>

        <!-- Content -->
        <div class="p-6 text-center">
          <p class="text-gray-600 mb-1">Este produto já está no seu carrinho.</p>
          <p class="text-sm text-gray-400">Deseja finalizar seu pedido?</p>
        </div>

        <!-- Footer -->
        <div class="border-t border-[#EAEAEA] p-5 flex flex-col sm:flex-row gap-3 justify-end">
          <button id="cancelProductBtn" class="px-6 py-2 border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition font-medium">
            Cancelar
          </button>
          <a href="/carrinho-de-compras" data-link id="goToCartBtn" class="px-6 py-2 bg-[#2ECC71] hover:bg-green-700 text-white font-semibold rounded-xl transition shadow-md flex items-center justify-center gap-2">
            <i data-lucide="shopping-cart" style="width: 25px; height: 25px; color: white;"></i> Ir para o carrinho
          </a>
        </div>

      </div>
    </div>
  `
}