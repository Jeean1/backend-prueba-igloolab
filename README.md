---

# Backend Prueba Técnica – Node + TypeScript + PostgreSQL

## Descripción

Pequeño backend en **TypeScript** con **Express** y **Sequelize** para manejar productos en **PostgreSQL**.
Permite crear, listar y eliminar productos.

---

## Instalación rápida

1. Clonar proyecto.
 ```bash
git clone git@github.com:Jeean1/backend-prueba-igloolab.git
cd back
```

3. Instalar dependencias:

```bash
npm install
```

3. Crear `.env` con tus datos de PostgreSQL:

```
DB_NAME=nombre_bd
DB_USER=usuario
DB_PASS=contraseña
DB_HOST=localhost
PORT=4000
```

4. Instalar driver de PostgreSQL:

```bash
npm install pg pg-hstore
```

---

## Ejecutar el proyecto

```bash
npm run dev
```

* Abre `http://localhost:4000` para probar el endpoint principal.
* Endpoints de productos:

| Método | Ruta           | Descripción                                     |
| ------ | -------------- | ----------------------------------------------- |
| GET    | /products      | Listar productos                                |
| POST   | /products      | Crear producto (`name`, `description`, `price`) |
| DELETE | /products/:id  | Eliminar producto por ID                        |

---

