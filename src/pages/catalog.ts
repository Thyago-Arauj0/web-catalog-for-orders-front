import { initCatalog } from "../js/catalog/catalog.js";

export function renderCatalog() {
  const app = document.getElementById("app");

  if (!app) return;

  app.innerHTML = `
  <header class="bg-[#333333] p-5 fixed z-20 w-full">
    <div class="flex justify-between items-center container mx-auto">
      <div class="flex items-center gap-3">
        <img class="rounded-full w-14" src="data:image/png;base64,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" alt="Logo da empresa">
        <h1 class="text-2xl text-white font-bold font-title tracking-wide">Anônimo</h1>
      </div>
      <div class="flex items-center gap-5">
        <a href="/carrinho-de-compras" data-link >
          <i data-lucide="shopping-bag" style="width: 25px; height: 25px; color: white;"></i>
        </a>
        <a class="text-white flex items-center rounded-[10px] px-5 py-3 gap-2 bg-[#2ECC71]" href="/login" data-link>Login</a>
      </div>
    </div>
  </header>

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

  <footer class="bg-[#333333] text-white">
    <div class="container mx-auto flex flex-col items-center">
      <h2 class="text-sm mt-5">Anônimo © 2026 - Todos os direitos reservados</h2>
      <div class="my-5 text-sm">
        <h2>Desenvolvido por <a href="https://marketilize.com.br/">Marketilize</a></h2>
      </div>
    </div>
  </footer>
  `;

  initCatalog()
}