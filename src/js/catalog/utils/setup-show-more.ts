import ProductCardLayout from "../../../layout/catalog/productCardLayout.js" 
import { getProductsByCategory } from "../../../services/Product.js"
declare const lucide: any;

export function setupShowMore(limit = 6){
  const productsByCategory = document.querySelectorAll(".productsByCategory")

  productsByCategory.forEach((product)=>{
    const container = product.querySelector(".product-container") as HTMLElement
    const button = product.querySelector(".btnShowMore") as HTMLElement

    if(!button || !container) return;

    let offset = limit;
    const categoryId = Number(product.getAttribute("data-category-id"));

    let expanded = false;
    let hasMore = true;

    checkIfHasMore();

    async function checkIfHasMore(){
      const test = await getProductsByCategory(categoryId, 1, offset);
      if(test.length === 0){
        hasMore = false;
        button.style.display = "none";
      }
    }

    button.addEventListener('click', async ()=>{
      if(expanded){
        const items = container.querySelectorAll(".product-card");

        items.forEach((item, index)=>{
          if(index >= limit){
            item.remove();
          }
        });

        offset = limit;
        expanded = false;
        hasMore = true;

        button.textContent = "Ver mais";
        return;
      }

      if(!hasMore) return;

      button.textContent = "Carregando..."

      try{
        const newProducts = await getProductsByCategory(categoryId, limit, offset);

        if(newProducts.length === 0){
          hasMore = false;
          button.style.display = "none";
          return;
        }

        offset += limit;

        const html = newProducts.map(p => ProductCardLayout(p)).join('');
        container.insertAdjacentHTML("beforeend", html);
        lucide.createIcons();

        if(newProducts.length < limit){
          hasMore = false;
          expanded = true;
          button.textContent = "Ver menos";
        } else {
          button.textContent = "Ver mais";
        }

      }catch (error) {
        console.error("Erro ao carregar mais produtos:", error);
        button.textContent = "Ver mais";
      }
    })
  })
}

export function getProductLimit() {
  const width = window.innerWidth;

  if (width < 640) return 4;      // mobile
  if (width < 1024) return 6;     // tablet
  return 8;                       // desktop
}
