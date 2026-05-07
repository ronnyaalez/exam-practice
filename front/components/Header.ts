// Este "componente" crea un header y lo mete en el DOM
// Es como un mini-React pero con JavaScript puro

export function createHeader(title: string): HTMLElement {
  // Creamos el elemento <header>
  const header = document.createElement('header');

  // Creamos el <h1> con el título
  const h1 = document.createElement('h1');
  h1.textContent = title;

  // Creamos un <nav> con enlaces
  const nav = document.createElement('nav');
  const links = ['Inicio', 'Productos', 'Contacto'];

  links.forEach((linkText) => {
    const a = document.createElement('a');
    a.href = `#${linkText.toLowerCase()}`;
    a.textContent = linkText;
    nav.appendChild(a);
  });

  // Montamos todo dentro del header
  header.appendChild(h1);
  header.appendChild(nav);

  return header;
}
