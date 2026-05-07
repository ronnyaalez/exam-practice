// RepoService es el "puente" entre el frontend y el backend
// Usa fetch para hacer peticiones HTTP a nuestra API

const API_URL = 'http://localhost:3000/products';

export const repoService = {
  // GET /products → trae todos los productos
  getAll: async (): Promise<any[]> => {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Error al obtener productos');
    return response.json();
  },

  // GET /products/:id → trae un producto por ID
  getById: async (id: number): Promise<any> => {
    const response = await fetch(`${API_URL}/${id}`);
    if (!response.ok) throw new Error('Producto no encontrado');
    return response.json();
  },

  // POST /products → crea un producto nuevo
  create: async (data: { name: string; price: number; description: string }): Promise<any> => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Error al crear producto');
    return response.json();
  },

  // DELETE /products/:id → elimina un producto
  delete: async (id: number): Promise<void> => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Error al eliminar producto');
  },
};
