// pages/home/index.ts

export function renderLogin() {
  const app = document.getElementById("app");

  if (!app) return;

  app.innerHTML = `
    <h1>Área de Login</h1>
    <a href="/painel-de-controle" data-link>Ver Painel de Controle</a>
  `;
}