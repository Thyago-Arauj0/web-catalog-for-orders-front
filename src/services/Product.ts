const API_BASE_URL = "http://192.168.0.107:3000/api"
import type { Product } from '../types/ProductType';

export const getProducts = async (): Promise<Product[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/products`)
    if(!response.ok){
      throw new Error('Falha ao encontrar os produtos')
    }
    const products = await response.json()
    return products
  }catch(error){
    console.error('Erro ao buscar os produtos:', error)
    throw error
  }
}

export const getProductsByCategory = async (categoryId: number, limit: number, offset: number): Promise<Product[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/products/category/${categoryId}?limit=${limit}&offset=${offset}`)
    if(!response.ok){
      throw new Error('Falha ao encontrar os produtos por categoria')
    }
    const products = await response.json()
    return products
  }catch(error){
    console.error('Erro ao buscar os produtos por categoria:', error)
    throw error
  }
}


export const getProductWithAdditionalGroup = async (productId: number) =>{
  try{
    const response = await fetch(`${API_BASE_URL}/products/additionals/${productId}`)
    if (!response.ok) {
      throw new Error("Erro ao buscar produto");
    }
    return await response.json();
  }catch(error){
    console.error('Erro ao buscar produtos e grupo de adicionais:', error)
    throw error
  }
}