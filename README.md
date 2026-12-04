# 🚀 Catálogo Rick and Morty API

Aplicación web desarrollada con **Angular** que consume la API pública de Rick and Morty para mostrar un catálogo de personajes. Permite buscar personajes por nombre, navegar entre páginas, consultar detalles, administrar el acceso mediante autenticación y crear publicaciones mediante una petición POST a JSONPlaceholder.

El proyecto también implementa navegación con Angular Router, protección de rutas, carga diferida de componentes, diseño responsive con Bootstrap y ng-bootstrap, y animaciones para mejorar la experiencia de usuario.

## 📌 Características principales

- **Catálogo de personajes:** obtiene y muestra personajes desde Rick and Morty API.
- **Tarjetas dinámicas:** muestra imagen, nombre, especie y estado de cada personaje.
- **Buscador:** permite encontrar personajes por nombre.
- **Paginación:** navegación entre páginas mediante `ngb-pagination`.
- **Detalle de personajes:** consulta información individual mediante rutas con parámetros.
- **Manejo de errores:** muestra mensajes cuando ocurre un problema al consultar la API.
- **Estado de carga:** indica cuando se están obteniendo los datos.
- **Formulario POST:** permite enviar publicaciones a JSONPlaceholder y visualizar la respuesta del servidor.
- **Autenticación:** permite iniciar y cerrar sesión.
- **Rutas protegidas:** restringe el acceso a la sección de administración mediante guards.
- **Carga diferida:** utiliza lazy loading para cargar la sección de administración cuando se necesita.
- **Diseño responsive:** adapta la navegación y el contenido a móviles, tablets y escritorio.
- **Animaciones:** incorpora transiciones en tarjetas, menú lateral y navegación entre páginas.
- **Diseño temático:** interfaz inspirada en Rick and Morty, con fondo espacial, estrellas y colores verdes.

## 🛠️ Tecnologías utilizadas

- Angular
- TypeScript
- HTML5
- CSS3
- Bootstrap
- ng-bootstrap
- Angular Router
- HttpClient
- Angular Signals
- RxJS
- FormsModule
- Angular Animations
- CSS Animations
- View Transitions API

## 🌐 APIs utilizadas

### 1. Rick and Morty API

API pública utilizada para obtener la información de los personajes.

**Endpoints utilizados:**

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/character` | Obtener personajes |
| GET | `/api/character/:id` | Obtener un personaje por ID |
| GET | `/api/character?page=2` | Obtener personajes de otra página |
| GET | `/api/character?name=rick` | Buscar personajes por nombre |

**Campos utilizados:**

- `id`: identificador del personaje.
- `name`: nombre.
- `status`: estado.
- `species`: especie.
- `image`: imagen.

Documentación: https://rickandmortyapi.com/documentation

### 2. JSONPlaceholder

API utilizada para simular el envío de publicaciones mediante el método POST.

**Endpoint:**

`https://jsonplaceholder.typicode.com/posts`

**Datos enviados:**

- `title`: título de la publicación.
- `body`: contenido.
- `userId`: identificador del usuario.

La API devuelve el objeto creado con un identificador (`id`).

Documentación: https://jsonplaceholder.typicode.com/guide/

## 🧭 Navegación y rutas

El proyecto utiliza **Angular Router** para administrar la navegación entre las diferentes secciones.

| Ruta | Página | Descripción |
|---|---|---|
| `/inicio` | Inicio | Página principal |
| `/catalogo` | Catálogo | Lista de personajes |
| `/catalogo/:id` | Detalle | Información individual de un personaje |
| `/login` | Inicio de sesión | Acceso de usuario |
| `/admin` | Administración | Sección protegida |
| `**` | No encontrado | Página para rutas inexistentes |

### Funcionalidades del enrutamiento

- Navegación mediante `routerLink`.
- Identificación de la ruta activa con `routerLinkActive`.
- Uso de parámetros de ruta para consultar personajes individuales.
- Uso de parámetros de consulta para controlar la paginación, por ejemplo `?pagina=2`.
- Protección de rutas mediante `CanActivate`.
- Protección ante la salida de formularios mediante `CanDeactivate`, cuando existen cambios pendientes.
- Carga diferida de la sección de administración mediante `loadComponent` o `loadChildren`, según la configuración implementada.
- Redirección a la página de inicio de sesión cuando el usuario intenta acceder a una sección protegida sin autenticarse.
- Página de error 404 para rutas inexistentes.

## 🔐 Autenticación y protección

La aplicación incorpora un servicio de autenticación para administrar el estado de la sesión.

**Funcionalidades:**

- Inicio de sesión.
- Cierre de sesión.
- Comprobación del estado de autenticación.
- Protección de la sección de administración.
- Control de navegación mediante guards.
- Confirmación antes de cerrar sesión mediante una ventana modal.

La sección de administración requiere que el usuario tenga una sesión activa.

## 🎨 Bootstrap y ng-bootstrap

Se incorporó Bootstrap para mejorar la estructura visual y la adaptación de la aplicación a diferentes tamaños de pantalla.

También se utilizó ng-bootstrap para integrar componentes interactivos compatibles con Angular.

### Componentes y directivas utilizadas

| Directiva o componente | Función |
|---|---|
| `NgbCollapse` / `ngbCollapse` | Controlar la apertura y cierre del menú de navegación |
| `NgbDropdownModule` / `ngbDropdown` | Crear el menú desplegable de la cuenta |
| `ngbDropdownToggle` | Activar el menú desplegable |
| `ngbDropdownMenu` | Mostrar las opciones del menú |
| `ngbDropdownItem` | Definir las opciones del menú desplegable |
| `NgbModal` | Abrir ventanas modales |
| `NgbPagination` / `ngb-pagination` | Navegar entre páginas del catálogo |

### Elementos de Bootstrap utilizados

- Navbar para la navegación principal.
- Grid System para organizar las tarjetas.
- Cards para mostrar los personajes.
- Botones para las acciones de la aplicación.
- Formularios para capturar información.
- Badges para mostrar estados.
- Dropdowns para las opciones de cuenta.
- Diseño responsive mediante clases de Bootstrap.

### Comportamiento responsive de la navegación

La navegación cambia dependiendo del tamaño de pantalla:

| Dispositivo | Comportamiento |
|---|---|
| Móvil / iPhone | Menú hamburguesa |
| Tablet | Menú lateral animado |
| Escritorio | Navbar horizontal completo |

## 📱 Diseño responsive

Se adaptó la interfaz para funcionar en diferentes resoluciones.

**Resoluciones utilizadas para las pruebas:**

| Dispositivo | Ancho de pantalla | Diseño esperado |
|---|---:|---|
| Móvil | 375 px | Una tarjeta por fila y menú hamburguesa |
| Tablet | 768 px | Dos tarjetas por fila y menú lateral |
| Escritorio | 1280 px | Cuatro tarjetas por fila y navbar completo |

### Evidencias responsive

**Móvil — 375 px**

![Vista móvil de 375 px](docs/capturas-pantalla/Movil.png)

**Tablet — 768 px**

![Vista tablet de 768 px](docs/capturas-pantalla/Tablet.png)

**Escritorio — 1280 px**

![Vista escritorio de 1280 px](docs/capturas-pantalla/Escritorio.png)

## ✨ Animaciones y transiciones

Se incorporaron animaciones para mejorar la interacción y la navegación.

### Animaciones implementadas

| Elemento | Técnica utilizada | Descripción |
|---|---|---|
| Entrada de tarjetas | `animate.enter` | Efecto de aparición de las tarjetas |
| Salida de tarjetas | `animate.leave` | Efecto visual al eliminar elementos |
| Menú lateral | Angular Animations | Desplazamiento al abrir y cerrar el menú |
| Navegación entre páginas | View Transitions API | Transición visual entre rutas |

### Comparación: Angular Animations vs CSS Animations

| Característica | Angular Animations | CSS Animations |
|---|---|---|
| Implementación | Se configura desde TypeScript | Se configura mediante CSS |
| Integración | Integración con estados y componentes Angular | Se activa mediante clases o atributos |
| Control | Permite definir estados y transiciones | Utiliza keyframes y propiedades CSS |
| Uso en el proyecto | Menú lateral | Entrada y salida de tarjetas |
| Complejidad | Mayor configuración inicial | Más sencilla para efectos visuales |

**Conclusión:** Angular Animations resulta útil cuando la animación depende de estados del componente, como abrir o cerrar el menú lateral. CSS Animations es una alternativa más sencilla para efectos visuales de entrada y salida.

### View Transitions API

Se incorporó `withViewTransitions()` en la configuración del router para aplicar transiciones entre páginas.

Los efectos implementados incluyen:

- Desvanecimiento de la página anterior.
- Aparición de la nueva página.
- Movimiento vertical durante la transición.
- Duración aproximada de 200 ms para la salida y 300 ms para la entrada.

También se agregó una regla `prefers-reduced-motion` para reducir o desactivar las animaciones cuando el usuario tiene configurada una preferencia de movimiento reducido en su sistema operativo.

La compatibilidad de View Transitions depende del navegador utilizado.

## 📁 Estructura del proyecto

```text
src/
└── app/
    ├── animations/
    │   └── menu-lateral.animation.ts
    ├── components/
    │   ├── lista/
    │   │   ├── lista.ts
    │   │   ├── lista.html
    │   │   └── lista.css
    │   ├── tarjeta/
    │   │   ├── tarjeta.ts
    │   │   ├── tarjeta.html
    │   │   └── tarjeta.css
    │   └── confirmar-modal/
    ├── interfaces/
    │   └── personaje.ts
    ├── services/
    │   ├── api.ts
    │   └── auth.ts
    ├── app.ts
    ├── app.html
    ├── app.css
    ├── app.config.ts
    └── app.routes.ts
```

*La estructura muestra los archivos principales; puede variar según la organización de las páginas y componentes del proyecto.*

## ⚙️ Instalación y ejecución

### Requisitos

- Node.js
- npm
- Angular CLI
- Visual Studio Code

### Pasos

1. Clonar el repositorio:

```bash
git clone https://github.com/TU-USUARIO/catalogo-api.git
```

2. Entrar a la carpeta:

```bash
cd catalogo-api
```

3. Instalar dependencias:

```bash
npm install
```

4. Ejecutar el proyecto:

```bash
ng serve -o
```

5. Abrir en el navegador:

`http://localhost:4200`

## 🎯 Objetivo del proyecto

Practicar el consumo de APIs RESTful en Angular mediante HttpClient, modelar respuestas JSON con interfaces TypeScript, utilizar servicios para organizar las peticiones HTTP y administrar estados de carga y error mediante Signals.

Además, reforzar conocimientos de Angular Router, autenticación, guards, carga diferida, Bootstrap, ng-bootstrap, diseño responsive y animaciones.

---

**Proyecto académico desarrollado con Angular.**
