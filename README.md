# 🚀 Catálogo Rick and Morty API

Aplicación web desarrollada con **Angular** que consume la API pública de Rick and Morty para mostrar un catálogo de personajes. Permite buscar personajes por nombre, navegar entre páginas y crear publicaciones mediante una petición POST a JSONPlaceholder.

## 📌 Características

- **Catálogo de personajes:** obtiene y muestra personajes desde Rick and Morty API.
- **Tarjetas dinámicas:** muestra imagen, nombre, especie y estado de cada personaje.
- **Buscador:** permite encontrar personajes por nombre.
- **Paginación:** navegación entre páginas mediante botones Anterior y Siguiente.
- **Manejo de errores:** muestra mensajes cuando ocurre un problema al consultar la API.
- **Estado de carga:** indica cuando se están obteniendo los datos.
- **Formulario POST:** permite enviar publicaciones a JSONPlaceholder y visualizar la respuesta del servidor.
- **Diseño temático:** interfaz inspirada en Rick and Morty, con fondo espacial, estrellas y colores verdes.

## 🛠️ Tecnologías utilizadas

- Angular
- TypeScript
- HTML5
- CSS3
- HttpClient
- Angular Signals
- RxJS
- FormsModule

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

## 📁 Estructura del proyecto

```text
src/
└── app/
    ├── interfaces/
    │   └── personaje.ts
    ├── services/
    │   └── api.service.ts
    ├── components/
    │   ├── lista/
    │   │   ├── lista.component.ts
    │   │   ├── lista.component.html
    │   │   └── lista.component.css
    │   └── tarjeta/
    │       ├── tarjeta.component.ts
    │       ├── tarjeta.component.html
    │       └── tarjeta.component.css
    ├── app.component.ts
    └── app.config.ts
```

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

## 🧩 Funcionalidades adicionales

El proyecto incluye tres funcionalidades adicionales:

1. **Paginación:** permite navegar entre los personajes utilizando la información `info.next` e `info.prev` proporcionada por la API.
2. **Buscador:** utiliza el parámetro `name` de Rick and Morty API para filtrar personajes.
3. **Formulario POST:** envía información a JSONPlaceholder y muestra el objeto devuelto por el servidor.

## 🎯 Objetivo del proyecto

Practicar el consumo de APIs RESTful en Angular mediante HttpClient, modelar respuestas JSON con interfaces TypeScript, utilizar servicios para organizar las peticiones HTTP y administrar estados de carga y error mediante Signals.

---

**Proyecto académico desarrollado con Angular.**
