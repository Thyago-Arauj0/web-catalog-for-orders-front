export default function ModalAddInCart(){
  return `
    <div id="productModal" class="fixed inset-0 bg-black/60 flex items-center justify-center z-50 opacity-0 invisible modal-transition">
        <div class="bg-white rounded-2xl max-w-4xl w-full mx-4 shadow-2xl transform transition-all scale-95 max-h-[90vh] overflow-hidden flex flex-col">
            
            <!-- Header -->
            <div class="flex justify-between items-center border-b border-[#EAEAEA] p-5 bg-white">
                <h3 class="text-xl font-bold flex items-center gap-2 text-[#333333]">
                    <i class="fas fa-box-open text-[#2ECC71]"></i> 
                    Detalhes do Produto
                </h3>
                <button id="closeModalBtn" class="text-gray-400 hover:text-gray-600 text-2xl leading-5 transition">&times;</button>
            </div>

            <!-- Content - Scrollável -->
            <div class="overflow-y-auto flex-1 p-6">
                <!-- Produto Principal -->
                <div class="flex flex-col md:flex-row gap-6 mb-6 pb-6 border-b border-[#EAEAEA]">
                    <div class="md:w-1/3 flex justify-center">
                        <div class="w-48 h-48 bg-[#EAEAEA] rounded-2xl flex items-center justify-center text-7xl shadow-inner">
                            <img class="image-product w-full h-full" src="" alt=""/>
                        </div>
                    </div>
                    <div class="md:w-2/3">
                        <span class="flex items-center text-green-600"><i class="fas fa-check-circle"></i> <span class="status-product">Disponível</span></span>
                        <h2 class="name-product text-2xl font-bold text-[#333333] mb-2">Pizza Margherita Especial</h2>
                        <p class="description-product text-gray-600 mb-3 text-sm leading-relaxed">
                            Pizza artesanal com molho de tomates frescos, mussarela de búfala, manjericão orgânico e azeite extra virgem. Massa fermentada naturalmente por 24h.
                        </p>
                        <div class="flex items-center gap-3 mb-3">
                            <span class="price-product text-3xl font-bold text-[#2ECC71]">R$ 49,90</span>
                            <span class="previous-price-product text-sm text-gray-500 line-through">R$ 59,90</span>
                            <span class="bg-green-100 text-[#2ECC71] text-xs px-2 py-1 rounded-full">-17%</span>
                        </div>
                        <div class="flex items-center gap-4 text-sm">
                            <span class="flex items-center gap-1 text-gray-600"><i class="fas fa-boxes"></i> <span class="stock-product">Estoque: 45 unid.</span></span>
                            <span class="flex items-center gap-1 text-gray-600"><i class="fas fa-tag"></i> <span class="category-product">Pizzas</span></span>
                        </div>
                    </div>
                </div>

                <!-- Quantidade do Produto -->
                <div class="mb-6 pb-6 border-b border-[#EAEAEA]">
                    <label class="block text-sm font-semibold text-[#333333] mb-3 flex items-center gap-2">
                        <i class="fas fa-sort-amount-up text-[#2ECC71]"></i> 
                        Quantidade
                    </label>
                    <div class="flex items-center gap-4">
                        <div class="flex items-center border-2 border-[#EAEAEA] rounded-full bg-gray-50">
                            <button id="productQtyDec" class="quantity-btn w-10 h-10 rounded-l-full hover:bg-[#EAEAEA] text-[#2ECC71] font-bold text-xl">−</button>
                            <span id="productQty" class="w-12 text-center font-semibold text-lg">1</span>
                            <button id="productQtyInc" class="quantity-btn w-10 h-10 rounded-r-full hover:bg-[#EAEAEA] text-[#2ECC71] font-bold text-xl">+</button>
                        </div>
                        <span class="text-sm text-gray-500">máx. 45 unidades</span>
                    </div>
                </div>

                <!-- Grupos de Adicionais -->
                <div class="mb-6 pb-6 border-b border-[#EAEAEA]">
                    <h4 class="text-md font-bold text-[#333333] mb-4 flex items-center gap-2">
                        <i class="fas fa-layer-group text-[#2ECC71]"></i> 
                        Adicionais e Complementos
                    </h4>
                    
                    <div class="additional-groups-container">
                         <!-- Render groups and aditionals-->
                    </div>
                </div>

                <!-- Descrição / Observações -->
                <div class="mb-4">
                    <label class="block text-sm font-semibold text-[#333333] mb-2 flex items-center gap-2">
                        <i class="fas fa-pen-alt text-[#2ECC71]"></i> 
                        Observações / Descrição
                    </label>
                    <textarea id="productDescription" rows="3" placeholder="Ex: Sem cebola, ponto da carne, trocar ingrediente..." 
                        class="w-full px-4 py-2 rounded-xl border border-[#EAEAEA] focus:border-[#2ECC71] focus:ring-2 focus:ring-[#2ECC71]/20 outline-none transition resize-none"></textarea>
                    <p class="text-xs text-gray-400 mt-1">Máximo 200 caracteres</p>
                </div>
            </div>

            <!-- Footer com botões -->
            <div class="border-t border-[#EAEAEA] p-5 bg-white flex flex-col sm:flex-row gap-3 justify-end">
                <button id="cancelProductBtn" class="px-6 py-2 border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition font-medium">
                    Cancelar
                </button>
                <button id="addToCartBtn" class="px-6 py-2 bg-[#2ECC71] hover:bg-green-700 text-white font-semibold rounded-xl transition shadow-md flex items-center justify-center gap-2">
                    <i data-lucide="shopping-cart" style="width: 25px; height: 25px; color: white;"></i> Adicionar ao carrinho
                </button>
            </div>
        </div>
    </div>

  `
}