// Este componente crea un formulario para añadir productos
// Recibe un callback que se ejecuta cuando el usuario envía el formulario

export interface ProductFormData {
  name: string;
  price: number;
  description: string;
}

export function createProductForm(
  onSubmit: (data: ProductFormData) => void
): HTMLElement {
  // Creamos el formulario
  const form = document.createElement('form');

  // Campo: Nombre
  const nameLabel = document.createElement('label');
  nameLabel.textContent = 'Nombre:';
  const nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.name = 'name';
  nameInput.placeholder = 'Nombre del producto';
  nameInput.required = true;
  nameLabel.appendChild(nameInput);

  // Campo: Precio
  const priceLabel = document.createElement('label');
  priceLabel.textContent = 'Precio:';
  const priceInput = document.createElement('input');
  priceInput.type = 'number';
  priceInput.name = 'price';
  priceInput.placeholder = '0.00';
  priceInput.required = true;
  priceLabel.appendChild(priceInput);

  // Campo: Descripción
  const descLabel = document.createElement('label');
  descLabel.textContent = 'Descripción:';
  const descInput = document.createElement('textarea');
  descInput.name = 'description';
  descInput.placeholder = 'Descripción del producto';
  descInput.required = true;
  descLabel.appendChild(descInput);

  // Botón de enviar
  const button = document.createElement('button');
  button.type = 'submit';
  button.textContent = 'Añadir Producto';

  // Mensaje de error (oculto por defecto)
  const errorMsg = document.createElement('p');
  errorMsg.className = 'error';
  errorMsg.style.display = 'none';
  errorMsg.textContent = 'Por favor, rellena todos los campos';

  // Montamos todo en el formulario
  form.appendChild(nameLabel);
  form.appendChild(priceLabel);
  form.appendChild(descLabel);
  form.appendChild(errorMsg);
  form.appendChild(button);

  // Cuando el usuario envía el formulario...
  form.addEventListener('submit', (e) => {
    e.preventDefault(); // Evita que recargue la página

    const name = nameInput.value.trim();
    const price = Number(priceInput.value);
    const description = descInput.value.trim();

    // Validación básica
    if (!name || !description || isNaN(price)) {
      errorMsg.style.display = 'block';
      return;
    }

    errorMsg.style.display = 'none';

    // Llamamos al callback con los datos
    onSubmit({ name, price, description });

    // Limpiamos el formulario
    form.reset();
  });

  return form;
}
