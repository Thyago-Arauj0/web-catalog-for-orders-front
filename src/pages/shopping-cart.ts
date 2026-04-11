// pages/home/index.ts

export function renderShoppingCart() {
  const app = document.getElementById("app");

  if (!app) return;

  app.innerHTML = `
    <h1>Área Carrinho de Compras</h1>
    <a href="/login" data-link>Fazer login</a>
  `;
}