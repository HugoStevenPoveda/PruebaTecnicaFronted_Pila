# Catálogo de Productos — Prueba Técnica Pila

Aplicación web desarrollada en **Angular 14** para visualizar, explorar y gestionar un catálogo de productos consumiendo la API pública [dummyjson.com/products](https://dummyjson.com/products).

---

## Tecnologías

| Herramienta | Versión | Propósito |
|---|---|---|
| Angular | 14 | Framework principal |
| Angular Material | 14 | Componentes UI exclusivamente |
| Angular CDK | 14 | Utilidades de layout y accesibilidad |
| Zod | 3.x | Validación y mapeo del JSON externo |
| TypeScript | 4.7 | Lenguaje principal |
| SCSS | — | Estilos con variables de diseño |

---

## Paleta de colores

| Token | Valor | Uso |
|---|---|---|
| `$color-background` | `#070A11` | Fondo oscuro principal |
| `$color-primary` | `#0D1E4C` | Encabezados e identificación institucional |
| `$color-on-primary` | `#FFFFFF` | Textos principales y botones |

Restricciones aplicadas: sin degradados, sin colores metálicos, sin brillos ni sombras excesivas, sin efectos de desvanecimiento.

---

## Arquitectura

El proyecto aplica los principios de **Domain-Driven Design (DDD)** de forma pragmática, adaptados a la escala del proyecto. Los nombres de carpetas siguen la convención natural de Angular, pero cada una cumple un rol arquitectónico claro.

```
Flujo de datos:

dummyjson API
     │
     ▼ (HTTP)
services/product-api.service       ← solo habla con el mundo exterior
     │
     ▼ (raw JSON)
schemas/product.schema              ← Zod valida la forma del JSON aquí
services/product.mapper             ← transforma raw → modelo de dominio
     │
     ▼ (domain models)
services/product.facade             ← orquesta lógica: API + ordenamiento
services/cart.facade                ← gestiona estado reactivo del carrito
     │
     ▼ (Observables)
catalog / product-detail / cart     ← presentación, solo consume y muestra
```

El JSON de la API **nunca supera la capa de servicios sin pasar por Zod**. Si la API cambia su forma de respuesta, el error aparece en el mapper de forma explícita y trazable, no como un `undefined` silencioso en un componente.

---

## Estructura de carpetas

```
src/app/
│
├── core/                              # Singleton global
│   ├── interceptors/
│   │   └── api-error.interceptor.ts   # Manejo centralizado de errores HTTP
│   └── core.module.ts
│
├── models/                            # Entidades de dominio (DDD: domain layer)
│   ├── product.model.ts               # Campos para la vista de lista
│   ├── product-detail.model.ts        # Extiende con description, dimensions, reviews
│   └── cart-item.model.ts             # Producto + cantidad
│
├── schemas/                           # Capa anti-corrupción (DDD: ACL)
│   └── product.schema.ts              # Zod schemas + tipos inferidos del JSON externo
│
├── services/                          # Lógica de aplicación e infraestructura
│   ├── product-api.service.ts         # HttpClient → dummyjson
│   ├── product.mapper.ts              # Zod.parse() + transformación al modelo de dominio
│   ├── product.facade.ts              # Orquesta API + ordenamiento por precio/rating
│   └── cart.facade.ts                 # BehaviorSubject: add / remove / estado actual
│
├── shared/                            # Componentes UI reutilizables
│   ├── image-carousel/                # Carrusel de imágenes (prev/next con MatIconButton)
│   ├── star-rating/                   # Estrellas visuales desde rating numérico
│   └── shared.module.ts
│
├── catalog/                           # Feature: listado de productos (lazy)
│   ├── components/
│   │   └── product-card/              # MatCard con carrusel, chip de categoría, botón carrito
│   ├── catalog.component.*            # Grid responsive + controles de ordenamiento
│   └── catalog.module.ts
│
├── product-detail/                    # Feature: detalle como MatDialog
│   ├── product-detail.component.*    # description, dimensions, reviews
│   └── product-detail.module.ts
│
├── cart/                              # Feature: carrito lateral MatSidenav
│   ├── cart-sidebar/                  # Lista de items, total, eliminar por línea
│   └── cart.module.ts
│
├── app-routing.module.ts              # Ruta / → CatalogModule (lazy load)
├── app.component.*                    # Shell: MatToolbar + MatSidenav
└── app.module.ts

src/
├── environments/
│   ├── environment.ts                 # apiUrl: 'https://dummyjson.com'
│   └── environment.prod.ts
└── styles/
    ├── _variables.scss                # Variables de color y tipografía
    ├── _theme.scss                    # Tema Angular Material personalizado
    └── _reset.scss                    # Normalización base
```

---

## Decisiones de diseño

### Zod como capa anti-corrupción
Los schemas Zod en `schemas/product.schema.ts` describen exactamente la forma del JSON que devuelve `dummyjson.com`. Los tipos TypeScript usados en toda la app se **infieren automáticamente** de estos schemas, no se escriben a mano. Esto garantiza que modelo externo y modelo interno nunca se desincronicen en silencio.

### Mapper explícito
`product.mapper.ts` es el único archivo que conoce tanto el schema externo como el modelo de dominio. Cualquier cambio en la API implica modificar un solo archivo.

### Estado del carrito con BehaviorSubject
`cart.facade.ts` gestiona el carrito con un `BehaviorSubject<CartItem[]>`. No se usa NgRx porque el estado es local y la escala del proyecto no lo justifica. La facade expone observables, por lo que migrar a NgRx en el futuro requiere solo cambiar la facade, sin tocar los componentes.

### Módulos lazy
`CatalogModule` se carga de forma lazy desde `app-routing.module.ts`. `ProductDetailModule` se abre como `MatDialog`. El resultado es que el bundle inicial es mínimo.

### Sin componentes standalone
Se usan módulos tradicionales de Angular (`NgModule`) para cumplir el requisito de compatibilidad con Angular 14 y directivas tradicionales.

---

## Instalación y ejecución

### Requisitos previos
- Node.js >= 16
- Angular CLI 14: `npm install -g @angular/cli@14`

### Instalar dependencias
```bash
npm install
```

### Ejecutar en desarrollo
```bash
ng serve
```
La aplicación queda disponible en `http://localhost:4200`.

### Build de producción
```bash
ng build --configuration production
```

---

## Funcionalidades

| Funcionalidad | Descripción |
|---|---|
| Catálogo de productos | Grid responsive con cards: nombre, precio, categoría, stock, rating e imágenes |
| Carrusel de imágenes | Navegación prev/next entre imágenes de un mismo producto |
| Vista de detalle | MatDialog con descripción, dimensiones y reviews del producto |
| Ordenamiento | Por precio y calificación (ascendente/descendente) con MatSelect |
| Carrito de compras | Agregar, eliminar y visualizar productos. Badge reactivo en el toolbar |
| Responsive design | Adaptado para móvil, tablet y escritorio con MatGridList |
| Feedback visual | Estado visual claro en botón de carrito (agregado/no agregado) |

---

## API utilizada

**Base URL:** `https://dummyjson.com`

| Endpoint | Uso |
|---|---|
| `GET /products` | Lista completa de productos |
| `GET /products/:id` | Detalle de un producto específico |

---

## Autor

Hugo Steven Poveda  
Prueba técnica — Jaime Torres C y CIA S.A
