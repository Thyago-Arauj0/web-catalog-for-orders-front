import { slug } from "../../utils/slug.js"

export default function ProductContainerByCategoryLayout(categoryId: number = 0, categoryName: string = '', productsHtml: string = '') {
  return `
  <section class="productsByCategory" data-category-id="${categoryId}" data-offset="0">
    <div id="${slug(categoryName)}" class="text-2xl flex mt-16 font-medium  pb-2 scroll-mt-28">
       <h2 id="categories-name" class="text-xl uppercase border-2 border-gray-300 px-5 py-2 flex items-center rounded-[10px]">${categoryName}</h2>
    </div>

    <div class="product-container grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 items-center gap-5 mt-10">
      ${productsHtml}
    </div>
    <div class="w-full flex justify-center">
      <div class="w-full border-gray-400 border-b-2 text-center mt-10">
        <button class="btnShowMore bg-[#2ECC71] w-1/3 p-3 rounded-[10px] text-white my-10">Ver mais</button>
      </div>
    </div>
  </section>  
  `
}