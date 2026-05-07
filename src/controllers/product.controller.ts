import { Request, Response } from 'express';
import { productService } from '../services/product.service';

// El controller es el "intermediario" entre las peticiones HTTP y el servicio
// Recibe req (lo que pide el usuario) y res (lo que le respondemos)

export const productController = {

  // GET /products → devuelve todos los productos
  getAllProducts: (req: Request, res: Response): void => {
    const products = productService.getAll();
    res.status(200).json(products);
  },

  // GET /products/:id → devuelve un producto por su ID
  getProductById: (req: Request, res: Response): void => {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      res.status(400).json({ error: 'ID inválido' });
      return;
    }

    const product = productService.getById(id);

    if (!product) {
      res.status(404).json({ error: 'Producto no encontrado' });
      return;
    }

    res.status(200).json(product);
  },

  // POST /products → crea un producto nuevo
  createProduct: (req: Request, res: Response): void => {
    const { name, price, description } = req.body;

    if (!name || price === undefined || !description) {
      res.status(400).json({ error: 'Faltan campos obligatorios' });
      return;
    }

    if (typeof price !== 'number' || price < 0) {
      res.status(400).json({ error: 'El precio debe ser un número positivo' });
      return;
    }

    const newProduct = productService.create({ name, price, description });
    res.status(201).json(newProduct);
  },

  // PUT /products/:id → actualiza un producto existente
  updateProduct: (req: Request, res: Response): void => {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      res.status(400).json({ error: 'ID inválido' });
      return;
    }

    const { name, price, description } = req.body;

    if (price !== undefined && (typeof price !== 'number' || price < 0)) {
      res.status(400).json({ error: 'El precio debe ser un número positivo' });
      return;
    }

    const updated = productService.update(id, { name, price, description });

    if (!updated) {
      res.status(404).json({ error: 'Producto no encontrado' });
      return;
    }

    res.status(200).json(updated);
  },

  // DELETE /products/:id → elimina un producto
  deleteProduct: (req: Request, res: Response): void => {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      res.status(400).json({ error: 'ID inválido' });
      return;
    }

    const deleted = productService.delete(id);

    if (!deleted) {
      res.status(404).json({ error: 'Producto no encontrado' });
      return;
    }

    res.status(204).send();
  },
};
