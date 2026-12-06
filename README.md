# Sweet Moments — Tienda Virtual de Pastelería

Aplicación web desarrollada con **React**, **JavaScript**, **Vite** y **CSS** para realizar pedidos de postres en línea con persistencia local mediante `LocalStorage` (sin bases de datos ni servicios externos).

## Funcionalidades

- **Inicio:** Banner principal, presentación de la pastelería, postres destacados y acceso rápido al catálogo.
- **Catálogo:** Pasteles, cupcakes, brownies, cheesecakes y galletas con filtros por categoría, búsqueda, información completa y botón para agregar al carrito.
- **Carrito:** Control de cantidades (`+` / `−`), eliminación de productos, vaciado y cálculo automático de totales.
- **Pedidos:** Formulario con validación de campos obligatorios (nombre, teléfono, fecha, hora, método de entrega y dirección si es a domicilio), ventana de resumen previo a confirmar, guardado en `LocalStorage` e historial para consultar pedidos realizados.
- **Notificaciones:** Mensajes emergentes al agregar productos o confirmar pedidos.

## Estructura del Proyecto (pensada para 4 integrantes en Git/GitHub)

Cada sección cuenta con su propia carpeta y hoja de estilos independiente para reducir conflictos al trabajar en ramas separadas:

```text
sweet-moments/
├── public/images/              # Fotografías locales de los postres y banner
├── src/
│   ├── components/
│   │   ├── layout/             # Navbar, Footer y Toast (compartidos)
│   │   ├── inicio/             # Integrante 1 -> rama feature/inicio
│   │   │   ├── InicioSection.jsx
│   │   │   └── InicioSection.css
│   │   ├── catalogo/           # Integrante 2 -> rama feature/catalogo
│   │   │   ├── CatalogoSection.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   └── CatalogoSection.css
│   │   ├── carrito/            # Integrante 3 -> rama feature/carrito
│   │   │   ├── CarritoSection.jsx
│   │   │   ├── CartItem.jsx
│   │   │   └── CarritoSection.css
│   │   └── pedidos/            # Integrante 4 -> rama feature/pedidos
│   │       ├── PedidosSection.jsx
│   │       ├── OrderSummaryModal.jsx
│   │       ├── OrderHistory.jsx
│   │       └── PedidosSection.css
│   ├── data/
│   │   └── products.js         # Catálogo de productos de ejemplo
│   ├── styles/
│   │   └── variables.css       # Paleta pastel compartida (rosa claro, blanco, beige, café suave)
│   ├── utils/
│   │   └── storage.js          # Helpers de LocalStorage y formato de precios
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
└── package.json
```

## Flujo de Trabajo Sugerido con Git y GitHub

1. Crear las 4 ramas a partir de `main`:
   - `git checkout -b feature/inicio` (Integrante 1: carpeta `src/components/inicio/`)
   - `git checkout -b feature/catalogo` (Integrante 2: carpeta `src/components/catalogo/`)
   - `git checkout -b feature/carrito` (Integrante 3: carpeta `src/components/carrito/`)
   - `git checkout -b feature/pedidos` (Integrante 4: carpeta `src/components/pedidos/`)
2. Cada integrante realiza commits únicamente dentro de su carpeta asignada.
3. Subir cada rama a GitHub (`git push -u origin feature/<seccion>`) y abrir un Pull Request hacia `main`.

## Cómo ejecutar el proyecto

```bash
npm install
npm run dev
```

Para generar la versión de producción:

```bash
npm run build
npm run preview
```
