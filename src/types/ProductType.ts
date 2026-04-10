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



  // category          Category?         @relation(fields: [categoryId], references: [id])
  // orderItems        OrderItem[]
  // additionalsGroups AdditionalGroup[] @relation("ProductAdditionalsGroups")