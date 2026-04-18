//Services
import { getProductsByCategory, getProductWithAdditionalGroup } from "../../services/Product.js";
import { getCategories } from "../../services/Category.js";

//Layout
import ProductContainerByCategoryLayout from "../../layout/catalog/ProductContainerByCategoryLayout.js";
import ProductCardLayout from "../../layout/catalog/ProductCardLayout.js";
import { renderHeaderComponent } from "../../layout/catalog/Header.js";
import { renderFooterComponent } from "../../layout/catalog/Footer.js";

//Types
declare const lucide: any;
import type { Product } from "../../types/ProductType.js";
import type { Category } from "../../types/CategoryType.js";

//Utils
import { searchFilter } from "./utils/search-filter.js";
import { setupShowMore, getProductLimit } from "./utils/setup-show-more.js";
import { openModalProduct } from "./utils/add-in-cart.js";
import { slug } from "../../utils/slug.js";


let allProducts: Product[] = []

async function renderProductsByCategory() {
  const container = document.getElementById('products-container');

  if (!container) {
    console.error('Elemento de container de produtos não encontrado');
    return;
  }
  allProducts = []
  container.innerHTML = '<p class="text-gray-500">Carregando produtos...</p>';
  try {
    const categories: Category[] = await getCategories();

    const sortedCategories = categories.sort((a, b) => b.priority - a.priority)

    const results = await Promise.all(
      sortedCategories.map(async (category) => {
        const products = await getProductsByCategory(category.id, getProductLimit(), 0);
        if(products.length === 0 ){
          return null
        }
        const productsCardsHtml = products.map(product => ProductCardLayout(product)).join('');
        return {
          html: ProductContainerByCategoryLayout(category.id ,category.name, productsCardsHtml),
          products
        }
      })
    )
    const validResults = results.filter(
       (r): r is { html: string; products: Product[] } => r !== null
    );
    container.innerHTML = validResults.map(r => r!.html).join('');

    allProducts = validResults.flatMap(r => r!.products);
    setupShowMore(getProductLimit());
  }
  catch (error) {
    console.error('Erro ao carregar os produtos por categoria:', error);
    container.innerHTML = '<p class="text-red-500">Erro ao carregar os produtos por categoria. Por favor, tente novamente mais tarde.</p>';
  }
}

async function renderFilteredProducts(products: Product[]){
  const container = document.getElementById('products-container');
  if (!container) return

  if (products.length === 0) {
    container.innerHTML = '<p>Nenhum produto encontrado</p>';
    return;
  }
  container.classList.add("flex", "flex-wrap")

  container.innerHTML = products.map(product => {
    const productsCardsHtml = ProductCardLayout(product)
    return productsCardsHtml
  }).join('')
  
}


async function renderCategories() {
  const categoriesContainer = document.getElementById('categories-container');

  if (!categoriesContainer) {
    console.error('Elemento de container de categorias não encontrado');
    return;
  }

  categoriesContainer.innerHTML = '<p class="text-gray-500">Carregando categorias...</p>';
  try {
    const categories = await getCategories();

    categoriesContainer.innerHTML = categories.map(category => `
      <a href="#${slug(category.name)}" class="block">
        <div class="px-4 py-2 bg-[#2ECC71] text-white rounded-[10px] cursor-pointer">
          ${category.name}
        </div>
      </a>
    `).join('');

  }
  catch (error) {
    console.error('Erro ao carregar as categorias:', error);
    categoriesContainer.innerHTML = '<p class="text-red-500">Erro ao carregar as categorias. Por favor, tente novamente mais tarde.</p>';
  }
}


export async function initCatalog(){
  const inputSearchProducts = document.getElementById('search-products')

  renderHeaderComponent()
  renderFooterComponent()
  await renderProductsByCategory();
  await renderCategories();

  inputSearchProducts?.addEventListener("input", (e)=>{
    const value = (e.target as HTMLInputElement).value;
    if (!value) {
      renderProductsByCategory();
      return;
    }
    const filtered = searchFilter(value, allProducts);
    renderFilteredProducts(filtered);
    lucide.createIcons()
  })

  // -----------------------------------------------

  document.addEventListener("click", async (e) => {
    try{
      const button = (e.target as HTMLElement)?.closest(".product-card");

      if (!button) return;

      const id = Number(button.getAttribute("data-id"));

      const product = await getProductWithAdditionalGroup(id)

      if (!product) return;

      openModalProduct(product)
    }catch(error){
        console.error("Erro ao abrir modal:", error);
    }
  });


  lucide.createIcons()
}


