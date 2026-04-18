import ModalAddInCart from "../../../layout/catalog/ModalAddInCart.js";
import ModalItemExisting from "../../../layout/catalog/ModalItemExisting.js";
import type { Product, ProductWithAdditionals, CartItem } from "../../../types/ProductType";
declare const lucide: any;
import { formatPriceEnding } from "../../../utils/formatPriceEnding.js";

//Abrir modal
export function openModalProduct(product: ProductWithAdditionals) {
  const catalogPage = document.getElementById("catalog-page");
  if (!catalogPage) return;

  // Remove modal existente antes de criar um novo
  document.getElementById('productModal')?.remove();

  // Verifica se o produto já está no carrinho
  const itemsInCart: CartItem[] = getCart();
  const alreadyInCart = itemsInCart.some((item) => item.name === product.name);

  if (alreadyInCart) {
    catalogPage.insertAdjacentHTML("beforeend", ModalItemExisting());
    const modal = document.getElementById('productModal');
    lucide.createIcons();
    if (!modal) return;
    const { closeModal } = setupModalEvents(modal);
    setTimeout(() => {
      modal.classList.remove("opacity-0", "invisible");
      modal.classList.add("opacity-100", "visible");
    }, 10);
    return;
  }

  // Fluxo normal
  catalogPage.insertAdjacentHTML("beforeend", ModalAddInCart());
  const modal = document.getElementById('productModal');
  if (!modal) return;

  fillModalWithProduct(modal, product);
  fillModalWithAdditionalGroup(modal, product);
  setupAdditionalQuantityControls(modal);

  setTimeout(() => {
    modal.classList.remove("opacity-0", "invisible");
    modal.classList.add("opacity-100", "visible");
  }, 10);

  const { closeModal } = setupModalEvents(modal);
  setupQuantityControls(modal, product.stock || 1);
  addToCart(modal, closeModal);

  lucide.createIcons();
}
//Preencher modal com dados do produto
function fillModalWithProduct(modal:HTMLElement, product: Product){
    const image = modal.querySelector(".image-product") as HTMLImageElement | null;
    const name = modal.querySelector(".name-product")
    const description = modal.querySelector(".description-product")
    const price = modal.querySelector(".price-product")
    const previousPrice = modal.querySelector(".previous-price-product")
    const stock = modal.querySelector(".stock-product")
    const status = modal.querySelector(".status-product")
    const category = modal.querySelector(".category-product")

    const priceValue = Number(product.price);

    if (image) {
        const imgSrc = product.image;

        if (imgSrc) {
            image.src = imgSrc;
        } else {
            image.src = "/placeholder.png"; // fallback
        }

        image.alt = product.name || "Produto";
    }
    if (name) name.textContent = product.name
    if (description) description.textContent = product.description
    if (price){
        if (!isNaN(priceValue)) {
            price.textContent = `R$ ${priceValue.toFixed(2)}`;
            const previousRaw = priceValue * 1.17;
            const previousFormatted = formatPriceEnding(previousRaw);
            if (previousPrice) {
            previousPrice.textContent = `R$ ${previousFormatted.toFixed(2)}`;
            }
        } else {
            price.textContent = "R$ --";
        }
    }

    if (stock) stock.textContent = String("Estoque: " + product.stock || "Estoque: " + 0)
    if (status) {
        const statusProduct =  product.status
        if(statusProduct == true){
            status.textContent = "Disponível"
        }else{
            status.textContent = "Indisponível"
        }
    } 
    if (category) category.textContent = String(product.categoryId)
}

//Preencher modal com grupos de adicionais
function fillModalWithAdditionalGroup(modal: HTMLElement, product: ProductWithAdditionals) {
  const container = modal.querySelector(".additional-groups-container");

  if (!container) return;

  container.innerHTML = product.additionalsGroups.map(group => {

    const additionalsHtml = group.additionals.map(add => `
      <div class="additional-item border-1 border-black bg-white rounded-lg p-3 flex flex-wrap items-center justify-between gap-3 transition">
        <div class="flex-1 min-w-[150px]">
          <p class="name-additional font-medium text-[#333333]">${add.name}</p>
          <p class="price-additional text-sm text-[#2ECC71] font-semibold">+ R$ ${Number(add.price).toFixed(2)}</p>
          <span class="flex items-center gap-1 text-gray-600"><i class="fas fa-boxes"></i> <span class="stock-additional">Estoque: ${add.stock}</span></span>
        </div>

        <div class="flex items-center gap-3">
          <div class="flex items-center border border-gray-300 rounded-full bg-gray-50">
            <button data-add-id="${add.id}" data-add-op="decr" data-add-stock="${add.stock}"
              class="add-qty-btn w-8 h-8 rounded-l-full hover:bg-[#EAEAEA] text-[#2ECC71] font-bold">−</button>

            <span id="addQty-${add.id}" class="w-8 text-center text-sm">0</span>

            <button data-add-id="${add.id}" data-add-op="incr" data-add-stock="${add.stock}"
              class="add-qty-btn w-8 h-8 rounded-r-full hover:bg-[#EAEAEA] text-[#2ECC71] font-bold">+</button>
          </div>
        </div>
      </div>
    `).join("");

    return `
      <div class="additional-group-card bg-[#EAEAEA]/30 rounded-xl p-4 mb-4">

        <div class="flex justify-between items-center mb-3">
          <h5 class="font-semibold text-[#333333] flex items-center gap-2">
            <i class="fas fa-layer-group text-[#2ECC71]"></i> ${group.name}
          </h5>
        </div>

        <div class="space-y-2">
          ${additionalsHtml}
        </div>

      </div>
    `;
    
  }).join(""); 
}

//Configurações do Modal (Fechar, Cancelar, Clicar fora)
function setupModalEvents(modal: HTMLElement){
    const closeBtn = modal.querySelector("#closeModalBtn");
    const cancelBtn = modal.querySelector("#cancelProductBtn");

    function closeModal() {
     modal.classList.add("opacity-0", "invisible");
     modal.classList.remove("opacity-100", "visible");

     setTimeout(() => {
      modal.remove();
     }, 200);
    }

    closeBtn?.addEventListener("click", closeModal);
    cancelBtn?.addEventListener("click", closeModal);

    //Fechar clicando fora
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
        closeModal();
        }
    });

    //Fechar com ESC
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
        closeModal();
        }
    });

    return { closeModal }
}

function setupQuantityControls(modal: HTMLElement, stock: number){
    const qtyElement = modal.querySelector("#productQty") as HTMLElement
    const btnInc = modal.querySelector("#productQtyInc")
    const btnDec = modal.querySelector("#productQtyDec")

    let quantity = 1

    function updateUI(){
        qtyElement.textContent = String(quantity)
    }

    btnInc?.addEventListener("click", ()=>{
        if(quantity < stock){
            quantity++
            updateUI()
        }
    })
    btnDec?.addEventListener("click", ()=>{
        if(quantity > 1){
            quantity--
            updateUI()
        }
    })
}

function setupAdditionalQuantityControls(modal: HTMLElement){
  const container = modal.querySelector(".additional-groups-container")
  if(!container) return
  const quantities: Record<string, number> = {}

  container.addEventListener("click", (e)=>{
    //pego o botão clicado
    const btn = (e.target as HTMLElement).closest(".add-qty-btn")
    if(!btn) return

    //pego o id do adicional salvo nesse botão
    const addId = btn.getAttribute("data-add-id")
    //Vejo se é para incrementar ou decrementar
    const op = btn.getAttribute("data-add-op")
    //Vejo a quantidade disponivel do estoque
    const stock = btn.getAttribute("data-add-stock")
    if(!addId || !op || !stock) return;

    //Inicializo se ainda não existe
    quantities[addId] ??= 0

    if(op === "incr" && quantities[addId] < Number(stock)){
      quantities[addId]++
    }else if(op === "decr" && quantities[addId] > 0 ){
      quantities[addId]--
    }

    //atualiza o span na tela
    const span = modal.querySelector(`#addQty-${addId}`)
    if (span) span.textContent = String(quantities[addId])
  })
}

function addToCart(modal: HTMLElement, closeModal: () => void) {
  const addBTN = modal.querySelector("#addToCartBtn");
  if (!addBTN) return;

  addBTN.addEventListener("click", () => {
    // Pega os dados do produto no momento do clique
    const image = (modal.querySelector(".image-product") as HTMLImageElement)?.src ?? "";
    const name = modal.querySelector(".name-product")?.textContent ?? "";
    const priceText = modal.querySelector(".price-product")?.textContent ?? "0";
    const price = parseFloat(priceText.replace("R$", "").replace(",", ".").trim());
    const quantity = parseInt(modal.querySelector("#productQty")?.textContent ?? "1");
    const descriptionEl = modal.querySelector("#productDescription") as HTMLTextAreaElement | null;
    const description = descriptionEl?.value ?? "";

    // Pega todos os adicionais selecionados (qty > 0)
    const additionals: { id: string; name: string; price: number; quantity: number }[] = [];

    modal.querySelectorAll(".additional-item").forEach((item) => {
      const nameEl = item.querySelector(".name-additional");
      const priceEl = item.querySelector(".price-additional");
      const qtyBtn = item.querySelector(".add-qty-btn[data-add-id]");
      const addId = qtyBtn?.getAttribute("data-add-id") ?? "";
      const qtyEl = modal.querySelector(`#addQty-${addId}`);

      const addQty = parseInt(qtyEl?.textContent ?? "0");
      if (addQty === 0) return; // ignora adicionais não selecionados

      const addPrice = parseFloat(
        (priceEl?.textContent ?? "0").replace("+ R$", "").replace(",", ".").trim()
      );

      additionals.push({
        id: addId,
        name: nameEl?.textContent ?? "",
        price: addPrice,
        quantity: addQty,
      });
    });

    // Calcula os totais
    const additionalsTotal = additionals.reduce((sum, add) => sum + add.price * add.quantity, 0);
    const subtotal = price * quantity;
    const total = subtotal + additionalsTotal;

    // Monta o objeto do carrinho
    const cartItem = {
      image,
      name,
      price,
      quantity,
      description,
      subtotal,
      additionals,
      additionalsTotal,
      total,
    };

    // Salva no localStorage
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push(cartItem);
    localStorage.setItem("cart", JSON.stringify(cart));

    closeModal()
  });
}


function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}