
export default function ModalComponent () {
  return `
    <div id="modal-adress" class="fixed inset-0 bg-black/60 flex items-center justify-center z-50 opacity-0 invisible modal-transition transition-all duration-300">
        <div class="bg-white rounded-2xl max-w-2xl w-full mx-4 shadow-2xl transform transition-all scale-95">
            <div class="flex justify-between items-center border-b border-[#EAEAEA] p-5">
                <h3 class="text-xl font-bold flex items-center gap-2"><i class="fas fa-map-pin text-[#2ECC71]"></i> Escolha o endereço de entrega</h3>
                <button id="fechar-modal" class="text-gray-400 hover:text-gray-600 text-2xl leading-5">&times;</button>
            </div>
            <div class="p-5 max-h-[60vh] overflow-y-auto">
                <!-- Renderização dos endereços cadastrados (mock) -->
                <div id="list-adress" class="space-y-3 mb-5">
                    <!-- endereços dinâmicos via JS -->
                </div>
                <!-- Botão adicionar novo endereço -->
                <button id="btn-new-adress" class="w-full mt-2 border-2 border-dashed border-[#2ECC71] text-[#2ECC71] bg-white rounded-xl py-3 font-medium flex items-center justify-center gap-2 hover:bg-green-50 transition">
                    <i class="fas fa-plus-circle"></i> Adicionar novo endereço
                </button>

                <!-- Formulário dinâmico para novo endereço (aparece após clique) -->
                <div id="form-new-adress" class="hidden mt-5 p-4 bg-[#EAEAEA] rounded-xl transition-all">
                    <h4 class="font-semibold mb-3 text-[#333]">Novo endereço</h4>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <input type="text" id="novo-neighborhood" placeholder="Bairro *" class="px-3 py-2 rounded-lg border border-gray-300 focus:ring-[#2ECC71] focus:outline-none">
                        <input type="text" id="novo-street" placeholder="Rua *" class="px-3 py-2 rounded-lg border border-gray-300">
                        <input type="text" id="novo-number" placeholder="Número *" class="px-3 py-2 rounded-lg border border-gray-300">
                        <input type="text" id="novo-city" placeholder="Cidade" class="px-3 py-2 rounded-lg border border-gray-300">
                        <input type="text" id="novo-state" placeholder="Estado (UF)" class="px-3 py-2 rounded-lg border border-gray-300">
                        <input type="text" id="novo-zipCode" placeholder="CEP" class="px-3 py-2 rounded-lg border border-gray-300">
                        <input type="text" id="novo-country" placeholder="País (ex: Brasil)" class="px-3 py-2 rounded-lg border border-gray-300">
                    </div>
                    <div class="flex justify-end gap-3 mt-4">
                        <button id="cancelar-novo-endereco" class="px-4 py-2 rounded-lg bg-gray-200 text-gray-700">Cancelar</button>
                        <button id="salvar-novo-endereco" class="px-5 py-2 rounded-lg bg-[#2ECC71] text-white font-semibold">Salvar endereço</button>
                    </div>
                </div>
            </div>
            <div class="border-t border-[#EAEAEA] p-5 flex justify-end gap-3">
                <button id="confirm-order-modal" class="bg-[#2ECC71] disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold px-6 py-2 rounded-xl transition">Confirmar pedido</button>
                <button id="cancelar-modal" class="px-5 py-2 border border-gray-300 rounded-xl hover:bg-gray-100">Cancelar</button>
            </div>
            <div id="modal-msg-erro" class="px-5 pb-4 text-red-500 text-sm hidden"></div>
        </div>
    </div>
  `
}