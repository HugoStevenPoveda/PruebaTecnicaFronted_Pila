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


---

## Arquitectura

El proyecto aplica los principios de **Domain-Driven Design (DDD)** de forma pragmática.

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


## Autor
Hugo Steven Poveda  
Prueba técnica — Jaime Torres C y CIA S.A
