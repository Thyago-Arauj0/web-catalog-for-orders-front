// pages/home/index.ts

export function renderControlPanel() {
  const app = document.getElementById("app");

  if (!app) return;

  app.innerHTML = `
    <h1>Área Painel de Controle</h1>
    <a href="/carrinho-de-compras" data-link>Ver carrinho de compras</a>
  `;
}