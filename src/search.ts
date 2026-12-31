export interface Product {
  name: string;
  price: number;
  stock: number;
}

export const search = (products: Product[], text: string): Product[] =>
  products.filter(({ name }) => name.toLowerCase().includes(text.trim().toLowerCase()));
