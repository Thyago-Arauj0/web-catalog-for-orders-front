export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  status: boolean;
  image: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  categoryId: number | null;
};


export type ProductWithAdditionals = Product & {
  additionalsGroups: AdditionalGroup[];
};

type AdditionalGroup = {
  id: number;
  name: string;
  additionals: Additional[];
};

type Additional = {
  id: number;
  name: string;
  price: number;
  stock: number;
  status: boolean;
};


export type CartItem = {
  image: string;
  name: string;
  price: number;
  quantity: number;
  description: string;
  subtotal: number;
  additionals: {
    id: string;
    name: string;
    price: number;
    quantity: number;
  }[];
  additionalsTotal: number;
  total: number;
}