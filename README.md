# CarCol CRUD Lambda API

API REST para gestionar un catálogo de automóviles utilizando AWS Lambda y DynamoDB.

## Base URL

```
https://api.example.com/api/v1
```

## Endpoints

### 1. Crear Auto

**POST** `/car`

Crea un nuevo automóvil en la base de datos.

**Request Body:**
```json
{
  "modelo": "string",
  "color": "string",
  "urlImagen": "string",
  "precio": "number"
}
```

**Response (200):**
```json
{
  "id": "uuid",
  "modelo": "string",
  "color": "string",
  "urlImagen": "string",
  "precio": "number"
}
```

**Response (500):**
```json
{
  "error": "string"
}
```

---

### 2. Obtener Auto por ID

**GET** `/car/{id}`

Obtiene un automóvil específico por su ID.

**Path Parameters:**
- `id` (string, required): UUID del automóvil

**Response (200):**
```json
{
  "id": "uuid",
  "modelo": "string",
  "color": "string",
  "urlImagen": "string",
  "precio": "number"
}
```

**Response (404):**
```json
{
  "error": "Car not found."
}
```

**Response (500):**
```json
{
  "error": "string"
}
```

---

### 3. Obtener Todos los Autos

**GET** `/car`

Obtiene la lista de todos los automóviles disponibles.

**Response (200):**
```json
[
  {
    "id": "uuid",
    "modelo": "string",
    "color": "string",
    "urlImagen": "string",
    "precio": "number"
  }
]
```

**Response (500):**
```json
{
  "error": "string"
}
```

---

### 4. Actualizar Auto

**PUT** `/car`

Actualiza los datos de un automóvil existente.

**Request Body:**
```json
{
  "id": "uuid",
  "modelo": "string",
  "color": "string",
  "urlImagen": "string",
  "precio": "number"
}
```

**Response (200):**
```json
{
  "id": "uuid",
  "modelo": "string",
  "color": "string",
  "urlImagen": "string",
  "precio": "number"
}
```

**Response (500):**
```json
{
  "error": "string"
}
```

---

### 5. Eliminar Auto

**DELETE** `/car/{id}`

Elimina un automóvil de la base de datos.

**Path Parameters:**
- `id` (string, required): UUID del automóvil

**Response (200):**
```json
{
  "id": "uuid",
  "modelo": "string",
  "color": "string",
  "urlImagen": "string",
  "precio": "number"
}
```

**Response (404):**
```json
{
  "error": "Car not found."
}
```

**Response (500):**
```json
{
  "error": "string"
}
```

## Configuración

La aplicación utiliza las siguientes variables de entorno:
- `DB_TABLE`: Nombre de la tabla DynamoDB (por defecto: `carCol-db`)

## Tecnologías

- Node.js 20.x
- AWS Lambda
- DynamoDB
- Serverless Framework