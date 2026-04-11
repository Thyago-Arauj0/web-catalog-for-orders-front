// router.ts
import { renderLogin } from "./pages/login.js";
import { renderControlPanel } from "./pages/control-panel.js";
import { renderShoppingCart } from "./pages/shopping-cart.js"
import { renderCatalog } from "./pages/catalog.js";

export function router() {
  console.log("oi")
  const path = window.location.pathname;

  if (path === "/") return renderCatalog()
  if (path === "/login") return renderLogin();
  if (path === "/painel-de-controle") return renderControlPanel();
  if (path === "/carrinho-de-compras") return renderShoppingCart();

  return renderCatalog();
}