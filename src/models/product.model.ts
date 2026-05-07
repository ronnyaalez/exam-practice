// Esto define la "forma" de un producto
// Es como un molde: todo producto DEBE tener estos campos
export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}
