const API_BASE_URL = "http://192.168.0.107:3000/api"
import type { Category } from '../types/CategoryType';

export const getCategories = async (): Promise<Category[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/categories`)
    if(!response.ok){
      throw new Error('Falha ao encontrar as categorias')
    }
    const categories = await response.json()
    return categories
  }catch(error){
    console.error('Erro ao buscar as categorias:', error)
    throw error
  }
}