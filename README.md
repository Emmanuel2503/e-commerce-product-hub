# ProductHub — E-Commerce Product Hub

Tienda interactiva construida con **Next.js 16 (App Router)**, **React 19**, **TypeScript** y **Tailwind CSS v4**, que consume datos en tiempo real de la [Fake Store API](https://fakestoreapi.com/). Diseño en modo claro (light mode), limpio y premium, con acento en verde esmeralda.

## Características

- **Banner Hero** con el producto destacado y botón de compra directa.
- **Barra de utilidades** con filtro por categoría y orden por precio, totalmente reactivos.
- **Grid de productos** responsivo con badges de categoría/disponibilidad y botón de añadido rápido.
- **Modal de detalle de producto**: al seleccionar una tarjeta se abre un recuadro con imagen, descripción completa, rating y botón "Añadir al Carrito".
- **Carrito de compras** (Context API) con sidebar deslizable, control de cantidades, eliminar ítems y total calculado en tiempo real.
- **Contenido localizado al español**, incluyendo títulos, descripciones y categorías de los productos.
- Manejo de **estados de carga** (skeletons) y **errores** en el fetch de la API.

## Stack técnico

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Fake Store API](https://fakestoreapi.com/) como fuente de datos

## Cómo correr el proyecto

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver el resultado.

## Estructura principal

```
app/               # Rutas y layout raíz (App Router)
components/        # Navbar, Hero, UtilityBar, ProductGrid, ProductCard, ProductModal, CartSidebar, etc.
context/           # CartContext (estado global del carrito)
lib/               # Tipos, fetch a la API y traducciones al español
```
