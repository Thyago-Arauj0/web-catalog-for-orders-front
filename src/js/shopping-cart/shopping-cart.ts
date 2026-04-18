import type { Address } from "../../types/AdressType";
declare const lucide: any;
import ModalComponent from "../../layout/shopping-cart/ModalComponent.js";

const availableProducts = [
    { id: 1, name: "Abacate Orgânico", price: 12.90, image: "🥑", place: "Horto Fresco" },
    { id: 2, name: "Manga Rosa", price: 8.50, image: "🥭", place: "Feira Central" },
    { id: 3, name: "Café Especial 250g", price: 24.90, image: "☕", place: "Café do Sítio" },
    { id: 4, name: "Queijo Minas Artesanal", price: 32.00, image: "🧀", place: "Laticínios Vale" }
];

let cart = [
    { id: 1, name: "Abacate Orgânico", price: 12.90, quantity: 2, place: "Horto Fresco", image: "🥑" },
    { id: 2, name: "Manga Rosa", price: 8.50, quantity: 1, place: "Feira Central", image: "🥭" },
    { id: 3, name: "Café Especial 250g", price: 24.90, quantity: 1, place: "Café do Sítio", image: "☕" },
].filter(item => item.quantity > 0);

const DELIVERY_FEE = 8.90;


let registeredAddresses: Address[] = [
    { id: 101, neighborhood: "Centro", street: "Rua das Flores", number: "123", city: "São Paulo", state: "SP", zipCode: "01001-000", country: "Brasil", userId: 1 },
    { id: 102, neighborhood: "Jardim América", street: "Av. Paulista", number: "1578", city: "São Paulo", state: "SP", zipCode: "01310-200", country: "Brasil", userId: 1 }
];

let selectedAddressId: number | null = registeredAddresses[0]?.id ?? null;

// UI Variables
let currentModalOpen = false;

let modal: HTMLElement | null;
let addressListDiv: HTMLElement | null;
let formNewAddress: HTMLElement | null;
let btnNewAddress: HTMLElement | null;
let confirmOrderModal: HTMLElement | null;

// Render all products in cart
async function renderCart() {
    const container = document.getElementById('products-container');
    const emptyCart = document.getElementById('empty-cart');
    if (!container || !emptyCart) return;

    if (cart.length === 0) {
        container.innerHTML = '';
        emptyCart.classList.remove('hidden');
        updateSummary();
        return;
    }
    emptyCart.classList.add('hidden');
    container.innerHTML = '';
    
    cart.forEach(product => {
        const card = document.createElement('div');
        card.className = 'card-item bg-white rounded-2xl p-4 shadow-sm border border-[#EAEAEA] flex flex-wrap sm:flex-nowrap justify-between items-center gap-4';
        card.innerHTML = `
            <div class="flex items-center gap-4 flex-1 min-w-[160px]">
                <div class="text-4xl bg-[#EAEAEA] w-14 h-14 rounded-2xl flex items-center justify-center">${product.image || '🛒'}</div>
                <div>
                    <h3 class="font-bold text-[#333333]">${product.name}</h3>
                    <p class="text-sm text-gray-500"><i class="fas fa-store"></i> ${product.place || 'Partner store'}</p>
                    <p class="text-[#2ECC71] font-semibold">R$ ${product.price.toFixed(2)}</p>
                </div>
            </div>
            <div class="flex items-center gap-3">
                <div class="flex items-center border border-gray-300 rounded-full bg-gray-50">
                    <button data-id="${product.id}" data-op="decr" class="quantity-btn w-9 h-9 rounded-l-full hover:bg-[#EAEAEA] text-[#2ECC71] font-bold text-xl">−</button>
                    <span class="w-8 text-center font-medium">${product.quantity}</span>
                    <button data-id="${product.id}" data-op="incr" class="quantity-btn w-9 h-9 rounded-r-full hover:bg-[#EAEAEA] text-[#2ECC71] font-bold text-xl">+</button>
                </div>
                <button data-id="${product.id}" data-op="delete" class="delete-btn bg-red-50 hover:bg-red-100 text-red-500 w-9 h-9 rounded-full flex items-center justify-center transition">
                    <i data-lucide="trash" class="text-gray-400 group-focus-within:text-[#2ECC71] transition-colors" style="width: 20px; height: 20px;"></i>
                </button>
            </div>
        `;
        container.appendChild(card);
    });

    // Quantity and delete events
    document.querySelectorAll('.quantity-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt((btn as HTMLElement).dataset.id!);
            const operation = (btn as HTMLElement).dataset.op;
            if (operation === 'incr') changeQuantity(id, 1);
            else if (operation === 'decr') changeQuantity(id, -1);
        });
    });
    
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt((btn as HTMLElement).dataset.id!);
            removeItemCompletely(id);
        });
    });
    
    updateSummary();
}

function changeQuantity(productId: number, delta: number) {
    const index = cart.findIndex(p => p.id === productId);
    if (index !== -1 && cart[index]) {
        let newQuantity = cart[index].quantity + delta;
        if (newQuantity <= 0) {
            cart.splice(index, 1);
        } else {
            cart[index].quantity = newQuantity;
        }
        renderCart();
    } else {
        if (delta > 0) {
            const originalProduct = availableProducts.find(p => p.id === productId);
            if (originalProduct) {
                cart.push({
                    id: originalProduct.id,
                    name: originalProduct.name,
                    price: originalProduct.price,
                    quantity: 1,
                    place: originalProduct.place,
                    image: originalProduct.image
                });
                renderCart();
            }
        }
    }
}

function removeItemCompletely(productId: number) {
    cart = cart.filter(p => p.id !== productId);
    renderCart();
}

function updateSummary() {
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const totalWithFee = subtotal + DELIVERY_FEE;
    
    const subtotalElement = document.getElementById('subtotal-valor');
    const deliveryElement = document.getElementById('taxa-entrega-valor');
    const totalElement = document.getElementById('total-final-valor');
    
    if (subtotalElement) subtotalElement.innerText = `R$ ${subtotal.toFixed(2)}`;
    if (deliveryElement) deliveryElement.innerHTML = `R$ ${DELIVERY_FEE.toFixed(2)}`;
    if (totalElement) totalElement.innerHTML = `R$ ${totalWithFee.toFixed(2)}`;
}


function renderAddressesInModal() {
    if (!addressListDiv) return;
    
    if (registeredAddresses.length === 0) {
        addressListDiv.innerHTML = `<div class="text-center py-6 text-gray-400 bg-gray-50 rounded-xl"><i class="fas fa-info-circle"></i> No registered addresses. Add a new one.</div>`;
        if (confirmOrderModal) (confirmOrderModal as HTMLButtonElement).disabled = true;
        return;
    }
    
    if (confirmOrderModal) (confirmOrderModal as HTMLButtonElement).disabled = false;
    addressListDiv.innerHTML = '';
    
    registeredAddresses.forEach(addr => {
        const addressCard = document.createElement('div');
        const isSelected = (selectedAddressId === addr.id);
        addressCard.className = `p-3 rounded-xl border cursor-pointer transition flex justify-between items-center ${isSelected ? 'address-card-selected border-[#2ECC71] bg-green-50' : 'border-gray-200 hover:border-green-300 bg-white'}`;
        addressCard.innerHTML = `
            <div class="flex-1">
                <p class="font-semibold">${addr.street}, ${addr.number}</p>
                <p class="text-sm text-gray-600">${addr.neighborhood} - ${addr.city ? addr.city + ', ' : ''}${addr.state ? addr.state : ''} ${addr.zipCode ? `CEP ${addr.zipCode}` : ''}</p>
                <p class="text-xs text-gray-400">${addr.country || 'Brasil'}</p>
            </div>
            ${isSelected ? '<i class="fas fa-check-circle text-[#2ECC71] text-xl"></i>' : '<span class="text-gray-400 text-sm">select</span>'}
        `;
        addressCard.addEventListener('click', (e) => {
            if (addr.id !== undefined) {
                selectedAddressId = addr.id;
            }
            renderAddressesInModal();
        });
        addressListDiv?.appendChild(addressCard);
    });
}


function addAddress(newAddress: any) {
    const maxId = registeredAddresses.length > 0 ? Math.max(...registeredAddresses.map(e => e.id)) : 100;
    const newId = maxId + 1;
    const completeAddress: Address = {
        id: newId,
        neighborhood: newAddress.neighborhood || "",
        street: newAddress.street || "",
        number: newAddress.number || "",
        city: newAddress.city || "",
        state: newAddress.state || "",
        zipCode: newAddress.zipCode || "",
        country: newAddress.country || "Brasil",
        userId: 1
    };
    registeredAddresses.push(completeAddress);
    selectedAddressId = completeAddress.id ?? null;
    renderAddressesInModal();
    
    // Hide form
    if (formNewAddress) formNewAddress.classList.add('hidden');
    
    // Reset fields
    const neighborhoodInput = document.getElementById('novo-neighborhood') as HTMLInputElement;
    const streetInput = document.getElementById('novo-street') as HTMLInputElement;
    const numberInput = document.getElementById('novo-number') as HTMLInputElement;
    const cityInput = document.getElementById('novo-city') as HTMLInputElement;
    const stateInput = document.getElementById('novo-state') as HTMLInputElement;
    const zipCodeInput = document.getElementById('novo-zipCode') as HTMLInputElement;
    const countryInput = document.getElementById('novo-country') as HTMLInputElement;
    
    if (neighborhoodInput) neighborhoodInput.value = '';
    if (streetInput) streetInput.value = '';
    if (numberInput) numberInput.value = '';
    if (cityInput) cityInput.value = '';
    if (stateInput) stateInput.value = '';
    if (zipCodeInput) zipCodeInput.value = '';
    if (countryInput) countryInput.value = '';
}


async function openModal() {
    if (cart.length === 0) {
        alert("Your cart is empty, add items to checkout.");
        return;
    }
    renderAddressesInModal();
    if (modal) {
        modal.classList.remove('invisible', 'opacity-0');
        modal.classList.add('visible', 'opacity-100');
    }
    document.body.style.overflow = 'hidden';
    currentModalOpen = true;
    if (formNewAddress) formNewAddress.classList.add('hidden');
    
    const errorMsg = document.getElementById('modal-msg-erro');
    if(errorMsg) errorMsg.classList.add('hidden');
}

function closeModal() {
    if (modal) {
        modal.classList.add('invisible', 'opacity-0');
        modal.classList.remove('visible', 'opacity-100');
    }
    document.body.style.overflow = '';
    currentModalOpen = false;
    if (formNewAddress) formNewAddress.classList.add('hidden');
}

function confirmOrder() {
    if (!selectedAddressId) {
        const errorMsg = document.getElementById('modal-msg-erro');
        if (errorMsg) {
            errorMsg.innerText = "Please select a delivery address.";
            errorMsg.classList.remove('hidden');
        }
        return;
    }
    
    const selectedAddress = registeredAddresses.find(addr => addr.id === selectedAddressId);
    if (!selectedAddress) {
        alert("Invalid address.");
        return;
    }
    
    const subtotal = cart.reduce((acc, i) => acc + i.price * i.quantity, 0);
    const totalFinal = subtotal + DELIVERY_FEE;
    
    alert(`✅ Order completed successfully!\n\nAddress: ${selectedAddress.street}, ${selectedAddress.number} - ${selectedAddress.neighborhood}\nTotal: R$ ${totalFinal.toFixed(2)}\nDelivery fee: R$ ${DELIVERY_FEE.toFixed(2)}\n\nYour order will be delivered soon. Thank you!`);
    
    // Reset cart
    cart = [];
    renderCart();
    closeModal();
}


export async function initShoppingCart() {
    const shoppingCartContainer = document.getElementById("shopping-cart-container");

    if (shoppingCartContainer) {
      shoppingCartContainer.insertAdjacentHTML("beforeend", ModalComponent());
    }
    
    modal = document.getElementById('modal-adress');
    addressListDiv = document.getElementById('list-adress');
    formNewAddress = document.getElementById('form-new-adress');
    btnNewAddress = document.getElementById('btn-new-adress');
    confirmOrderModal = document.getElementById('confirm-order-modal');
    
    await renderCart();
    
    const finalizeBtn = document.getElementById('finalizar-pedido-btn');
    const closeModalBtn = document.getElementById('fechar-modal');
    const cancelModal = document.getElementById('cancelar-modal');
    const confirmOrderModalBtn = document.getElementById('confirm-order-modal');
    const goHomeBtn = document.getElementById('voltar-home-demo');
    
    if (finalizeBtn) finalizeBtn.addEventListener('click', openModal);
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
    if (cancelModal) cancelModal.addEventListener('click', closeModal);
    if (confirmOrderModalBtn) confirmOrderModalBtn.addEventListener('click', confirmOrder);
    
    if (goHomeBtn) {
        goHomeBtn.addEventListener('click', () => {
            if(cart.length === 0){
                cart.push({ id: 1, name: "Abacate Orgânico", price: 12.90, quantity: 1, place: "Horto Fresco", image: "🥑" });
                renderCart();
            }
        });
    }
    
    // New address logic
    if(btnNewAddress){
        btnNewAddress.addEventListener('click', () => {
            if (formNewAddress) formNewAddress.classList.remove('hidden');
        });
    }
    
    const cancelNewAddress = document.getElementById('cancelar-novo-endereco');
    if(cancelNewAddress){
        cancelNewAddress.addEventListener('click', () => {
            if (formNewAddress) formNewAddress.classList.add('hidden');
        });
    }
    
    const saveNewAddress = document.getElementById('salvar-novo-endereco');
    if(saveNewAddress){
        saveNewAddress.addEventListener('click', () => {
            const neighborhoodInput = document.getElementById('novo-neighborhood') as HTMLInputElement;
            const streetInput = document.getElementById('novo-street') as HTMLInputElement;
            const numberInput = document.getElementById('novo-number') as HTMLInputElement;
            
            const neighborhood = neighborhoodInput?.value.trim();
            const street = streetInput?.value.trim();
            const number = numberInput?.value.trim();
            
            if(!neighborhood || !street || !number){
                alert("Please fill in Neighborhood, Street and Number (required fields).");
                return;
            }
            
            const cityInput = document.getElementById('novo-city') as HTMLInputElement;
            const stateInput = document.getElementById('novo-state') as HTMLInputElement;
            const zipCodeInput = document.getElementById('novo-zipCode') as HTMLInputElement;
            const countryInput = document.getElementById('novo-country') as HTMLInputElement;
            
            const city = cityInput?.value.trim() || "";
            const state = stateInput?.value.trim() || "";
            const zipCode = zipCodeInput?.value.trim() || "";
            const country = countryInput?.value.trim() || "Brasil";
            
            addAddress({ neighborhood, street, number, city, state, zipCode, country });
        });
    }
    
    // Close modal clicking outside
    if (modal) {
        modal.addEventListener('click', (e) => {
            if(e.target === modal) closeModal();
        });
    }

    lucide.createIcons()
}