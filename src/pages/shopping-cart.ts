import { initShoppingCart } from "../js/shopping-cart/shopping-cart.js";

export function renderShoppingCart() {
  const app = document.getElementById("app");

  if (!app) return;

  app.innerHTML = `
   <div class="font-sans text-[#333333]" id="shopping-cart-container">
    <div class="max-w-6xl mx-auto px-4 py-8 md:py-12"><a href="/" class="flex gap-2"><i data-lucide="arrow-left" class="text-gray-400 group-focus-within:text-[#2ECC71] transition-colors" style="width: 20px; height: 20px;"></i>Voltar</a></div>

    <div class="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <div class="flex flex-wrap items-center justify-between mb-8 border-b pb-4 border-[#EAEAEA]">
            <div class="flex items-center gap-2">
                <i class="fas fa-shopping-bag text-3xl text-[#2ECC71]"></i>
                <h1 class="text-2xl md:text-3xl font-bold tracking-tight">Meu Carrinho</h1>
            </div>
            <div class="text-sm bg-[#EAEAEA] px-4 py-2 rounded-full">
                <i class="fas fa-map-marker-alt text-[#2ECC71] mr-1"></i> Entrega rápida
            </div>
        </div>

        <div class="flex flex-col lg:flex-row gap-8">
            <div class="flex-1">
                <div id="products-container" class="space-y-4">
                    <!-- Os produtos serão injetados via JS dinamicamente, mas com fallback / inicialização -->
                </div>
                <!-- Caso carrinho vazio -->
                <div id="empty-cart" class="hidden text-center py-12 bg-white rounded-2xl border border-[#EAEAEA] shadow-sm">
                    <i class="fas fa-box-open text-5xl text-gray-300 mb-3"></i>
                    <p class="text-gray-500 text-lg">Seu carrinho está vazio.</p>
                    <button id="voltar-home-demo" class="mt-4 bg-[#2ECC71] text-white px-5 py-2 rounded-xl inline-flex items-center gap-2 hover:bg-green-600 transition">Explorar produtos</button>
                </div>
            </div>

            <!-- RESUMO + TAXA DE ENTREGA (lado direito) -->
            <div class="w-full lg:w-96">
                <div class="bg-white rounded-2xl shadow-md p-5 border border-[#EAEAEA] sticky top-6">
                    <h2 class="text-xl font-bold border-b pb-2 border-[#EAEAEA] flex items-center gap-2">
                        <i class="fas fa-receipt text-[#2ECC71]"></i> Resumo do pedido
                    </h2>
                    <div class="mt-4 space-y-2">
                        <div class="flex justify-between text-base">
                            <span>Subtotal</span>
                            <span id="subtotal-valor">R$ 0,00</span>
                        </div>
                        <div class="flex justify-between text-base">
                            <span class="flex items-center gap-1"><i class="fas fa-truck"></i> Taxa de entrega</span>
                            <span id="taxa-entrega-valor">R$ 8,90</span>
                        </div>
                        <div class="border-t border-dashed border-[#EAEAEA] my-2"></div>
                        <div class="flex justify-between text-xl font-bold text-[#333333]">
                            <span>Total</span>
                            <span id="total-final-valor">R$ 0,00</span>
                        </div>
                    </div>
                    <button id="finalizar-pedido-btn" class="w-full mt-6 bg-[#2ECC71] hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2">
                        <i class="fas fa-check-circle"></i> Finalizar pedido
                    </button>
                    <p class="text-xs text-gray-400 text-center mt-3"><i class="fas fa-lock"></i> Compra segura</p>
                </div>
            </div>
        </div>
    </div>

    </div>
  `;

  initShoppingCart()
}