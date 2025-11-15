# Evaluacion-APIS-


# API REST de Gestión de Médicos

**Institución:** Instituto Tenologico de Ensenada\
**Carrera:** Ingenieria En Sistemas Computacionales\
**Materia:** Desarrollo de Aplicaciones Web\
**Actividad:** API REST - Gestión de Médicos\
**Alumno:** Santiago Isaías Almazán Chávez\
**Número de control:** B18210451\
**Docente:** *\Xenia Padilla\
**Fecha:** *11/14/2025

------------------------------------------------------------------------

## 1. Instrucciones de instalación

### Requisitos previos

-   Node.js versión 18 o superior\
-   NPM\
-   Editor de código (VSCode recomendado)\
-   Thunder Client o Postman para pruebas

### Instalación

``` bash
git clone <URL-del-repositorio>
cd api-medicos
npm install
npm start
```

El servidor iniciará en:

    http://localhost:3000


## 2. Documentación de Endpoints

### Obtener todos los médicos

**GET /medicos**

**Respuesta:**

``` json
[
  {
    "id": 1,
    "nombre": "Juan Pérez",
    "especialidad": "Cardiología",
    "telefono": "6641234567"
  }
]
```

------------------------------------------------------------------------

### Obtener médico por ID

**GET /medicos/:id**

**Ejemplo respuesta:**

``` json
{
  "id": 1,
  "nombre": "Juan Pérez",
  "especialidad": "Cardiología",
  "telefono": "6641234567"
}
```

------------------------------------------------------------------------

### Buscar médicos por especialidad

**GET /medicos/especialidad/:especialidad**

------------------------------------------------------------------------

### Registrar médico

**POST /medicos**

**Body:**

``` json
{
  "nombre": "Luis Gómez",
  "especialidad": "Neurología",
  "telefono": "6649876543"
}
```

------------------------------------------------------------------------

### Actualizar médico

**PUT /medicos/:id**

------------------------------------------------------------------------

### Eliminar médico

**DELETE /medicos/:id**

------------------------------------------------------------------------

## 3. Casos de prueba realizados

### Caso 1: Obtener lista de médicos

-   **Método:** GET\
-   **Endpoint:** /medicos\
-   **Resultado esperado:** Lista completa\
-   **Estado esperado:** 200

### Caso 2: Buscar por ID

-   **Método:** GET\
-   **Endpoint:** /medicos/1\
-   **Resultado esperado:** Médico encontrado\
-   **Estado esperado:** 200

### Caso 3: Buscar por especialidad

-   **Método:** GET\
-   **Endpoint:** /medicos/especialidad/Cardiología\
-   **Estado esperado:** 200

### Caso 4: Insertar médico

-   **Método:** POST\
-   **Endpoint:** /medicos\
-   **Estado esperado:** 201

### Caso 5: Actualizar médico

-   **Método:** PUT\
-   **Endpoint:** /medicos/1\
-   **Estado esperado:** 200

### Caso 6: Eliminar médico

-   **Método:** DELETE\
-   **Endpoint:** /medicos/1\
-   **Estado esperado:** 200

------------------------------------------------------------------------

## 4. Archivos JSON Iniciales

### medicos.json

``` json
[
  {
    "id": 1,
    "nombre": "Juan Pérez",
    "especialidad": "Cardiología",
    "telefono": "6641234567"
  },
  {
    "id": 2,
    "nombre": "Ana Torres",
    "especialidad": "Pediatría",
    "telefono": "6647654321"
  },
  {
    "id": 3,
    "nombre": "Roberto Díaz",
    "especialidad": "Dermatología",
    "telefono": "6645558899"
  }
]
```
