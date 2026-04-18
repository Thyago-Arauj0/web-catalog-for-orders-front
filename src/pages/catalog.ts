import { initCatalog } from "../js/catalog/catalog.js";

export function renderCatalog() {
  const app = document.getElementById("app");

  if (!app) return;

  app.innerHTML = `
  <div id="catalog-page">
    <div id="header-container"></div>
    <main class="font-sans">
      <!-- Hero-Section -->
      <section class="relative h-screen">
        <div class="py-10 absolute inset-0 bg-[url('/public/assets/erwan-hesry-OlQ-NaEyVmQ-unsplash.jpg')] bg-cover bg-center"> </div>
        <div class="absolute inset-0 bg-black/50"></div>

        <div class="relative z-10 flex flex-col items-center justify-center h-full gap-5 container mx-auto text-white">
          <h1 class="mt-10 text-5xl md-text-8xl font-extrabold font-title tracking-wide">Catálogo de Produtos</h1>
          <div class="px-3 md-w-1/2 flex flex-col gap-4">
            <p class="text-center">Encontre produtos por categoria ou nome. Clique em um item para ver os detalhes ou iniciar um pedido.</p>
            <div class="rounded-[10px] bg-[#333333] mt-10 p-5">
              <div class="container mx-auto">
                <div>
                  <div>
                    <div id="categories-container" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3 justify-center">
                      <!-- <p class="text-gray-500">Carregando categorias...</p> -->
                    </div>
                  </div>
                </div>
              </div>
            <div class="flex justify-center mt-10 ">
                <div class="relative w-full max-w-xl group">
                  <div class="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                    <i data-lucide="search" class="text-gray-400 group-focus-within:text-[#2ECC71] transition-colors" style="width: 20px; height: 20px;"></i>
                  </div>
                  
                  <input 
                    type="text" 
                    id="search-products"
                    placeholder="O que você está procurando?" 
                    class="w-full text-[#333333] py-3 pl-12 pr-4 bg-white border border-gray-200 rounded-2xl shadow-sm outline-none transition-all focus:border-[#2ECC71] placeholder:text-gray-400"
                  >
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Catalog the products -->
      <section class="container px-3 mx-auto py-10 border-t-2 border-black">
        <h2 class="text-3xl font-medium my-10 md:my-14">
          CONFIRA NOSSOS PRODUTOS
        </h2>
        <div class="mt-16">
          <div class="w-full rounded-[10px]" id="products-container">
            <!-- Renderiza os produtos por categoria -->
          </div>
        </div>
      </section>

      <!-- Form -->
      <section class="container px-3 mx-auto py-10 mb-16">
        <h2 class="text-3xl font-medium mt-10">FORMULÁRIO DE CONTATO</h2>
        <div class="w-full mt-10">
          <div class="rounded-[10px] flex justify-between flex-col lg:flex-row">
            <div class="bg-[#333333] md:w-[40%] p-5 rounded-[10px]">
              <h2 class="font-title text-3xl tracking-wide my-5 text-white">
                Loja Online
              </h2>
              <div class="flex flex-col justify-center gap-5 h-[80%] p-2">
                <p class="font-sans text-sm text-gray-200 mb-6">
                  <i data-lucide="map-pin" style="width: 25px; height: 25px; color: white;"></i>
                </p>
                <p class="font-sans text-sm text-gray-200 mb-6">
                  <i data-lucide="mail" style="width: 25px; height: 25px; color: white;"></i>
                </p>
                <p class="font-sans text-sm text-gray-200 mb-6">
                  <i data-lucide="phone" style="width: 25px; height: 25px; color: white;"></i>
                </p>
                <div class="flex gap-5">
                  <div class="h-10 w-10 bg-white rounded-full"></div>
                  <div class="h-10 w-10 bg-white rounded-full"></div>
                  <div class="h-10 w-10 bg-white rounded-full"></div>
                </div>
              </div>
            </div>

            <form class="flex flex-col gap-4 md:w-[58%] px-2 md:p-5 mt-5">
              <div class="flex flex-col md:flex-row gap-3 mt-3 md:mt-0">
                <div>
                  <label class="text-sm font-sans">Nome</label>
                  <input 
                    type="text" 
                    placeholder="Seu nome"
                    class="w-full mt-1 p-3 rounded-xl bg-white/90 text-black outline-none focus:ring-2 focus:ring-green-400"
                  >
                </div>
                <div>
                  <label class="text-sm font-sans">WhatsApp (opcional)</label>
                  <input 
                    type="tel" 
                    placeholder="(75) 99999-9999"
                    class="w-full mt-1 p-3 rounded-xl bg-white/90 text-black outline-none focus:ring-2 focus:ring-green-400"
                  >
                </div>
              </div>
              <div>
                <label class="text-sm font-sans">Email</label>
                <input 
                  type="email" 
                  placeholder="seu@email.com"
                  class="w-full mt-1 p-3 rounded-xl bg-white/90 text-black outline-none focus:ring-2 focus:ring-green-400"
                >
              </div>
      
              <div>
                <label class="text-sm font-sans">Sua opinião</label>
                <textarea 
                  rows="4"
                  placeholder="O que você achou? Sugestões?"
                  class="w-full mt-1 p-3 rounded-xl bg-white/90 text-black outline-none focus:ring-2 focus:ring-green-400 resize-none"
                ></textarea>
              </div>
              <div class="flex items-start gap-2 text-sm">
                <input type="checkbox" class="mt-1 accent-green-500">
                <span>
                  Quero receber promoções e novidades
                </span>
              </div>
              <button type="submit" class="mt-2 bg-[#2ECC71] hover:bg-green-800 transition-all p-5 font-bold text-white rounded-[10px]">
                Enviar feedback
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>

    <div id="footer-container"></div>
  </div>
  `;

  initCatalog()
}