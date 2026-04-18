export function renderFooterComponent(){
  const container = document.getElementById("footer-container")
  if(!container) return;

  container.innerHTML = `
  <footer class="bg-[#333333] text-white">
    <div class="container mx-auto flex flex-col items-center">
      <h2 class="text-sm mt-5">Anônimo © 2026 - Todos os direitos reservados</h2>
      <div class="my-5 text-sm">
        <h2>Desenvolvido por <a href="https://marketilize.com.br/">Marketilize</a></h2>
      </div>
    </div>
  </footer>
  `
}