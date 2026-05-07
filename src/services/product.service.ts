import { Product } from '../models/product.model';

// Este array simula una base de datos
// En el examen real podría ser PostgreSQL, pero para tests usamos esto
let products: Product[] = [
  { id: 1, name: 'Laptop', price: 999, description: 'Portátil gaming' },
  { id: 2, name: 'Ratón', price: 29, description: 'Ratón inalámbrico' },
];

// Variable para generar IDs únicos (como un autoincrement de la BD)
let nextId = 3;

export const productService = {
  // Devuelve todos los productos
  getAll: (): Product[] => {
    return products;
  },

  // Busca un producto por su ID, devuelve undefined si no existe
  getById: (id: number): Product | undefined => {
    return products.find((p) => p.id === id);
  },

  // Crea un producto nuevo y lo devuelve con su ID asignado
  create: (data: Omit<Product, 'id'>): Product => {
    const newProduct: Product = { id: nextId++, ...data };
    products.push(newProduct);
    return newProduct;
  },

  // Actualiza un producto existente. Devuelve el producto actualizado o undefined
  update: (id: number, data: Partial<Omit<Product, 'id'>>): Product | undefined => {
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return undefined;
    products[index] = { ...products[index], ...data };
    return products[index];
  },

  // Elimina un producto. Devuelve true si lo borró, false si no existía
  delete: (id: number): boolean => {
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return false;
    products.splice(index, 1);
    return true;
  },

  // Para los tests: resetea los datos al estado inicial
  reset: (): void => {
    products = [
      { id: 1, name: 'Laptop', price: 999, description: 'Portátil gaming' },
      { id: 2, name: 'Ratón', price: 29, description: 'Ratón inalámbrico' },
    ];
    nextId = 3;
  },
};
