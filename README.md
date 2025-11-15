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
-   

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

### citas.json
[
  {
    "id": "C001",
    "pacienteId": "P001",
    "doctorId": "D001",
    "fecha": "2025-11-10",
    "hora": "10:00",
    "motivo": "Revisión general",
    "estado": "cancelada"
  },
  {
    "id": "C002",
    "pacienteId": "P003",
    "doctorId": "D001",
    "fecha": "2025-11-18",
    "hora": "10:00",
    "motivo": "Revisión general",
    "estado": "cancelada"
  },
  {
    "id": "C003",
    "pacienteId": "P004",
    "doctorId": "D001",
    "fecha": "2025-11-18",
    "hora": "11:00",
    "motivo": "Revisión general",
    "estado": "cancelada"
  },
  {
    "id": "C004",
    "pacienteId": "P005",
    "doctorId": "D002",
    "fecha": "2025-11-18",
    "hora": "11:00",
    "motivo": "Revisión general",
    "estado": "programada"
  },
  {
    "id": "C005",
    "pacienteId": "P001",
    "doctorId": "D002",
    "fecha": "2025-11-19",
    "hora": "15:00",
    "motivo": "Revisión general",
    "estado": "programada"
  },
  {
    "id": "C006",
    "pacienteId": "P001",
    "doctorId": "D001",
    "fecha": "2025-11-18",
    "hora": "12:00",
    "motivo": "Revisión general",
    "estado": "cancelada"
  },
  {
    "id": "C007",
    "pacienteId": "P004",
    "doctorId": "D001",
    "fecha": "2025-11-18",
    "hora": "14:00",
    "motivo": "Revisión general",
    "estado": "programada"
  }
]

### pacientes.json

[
  {
    "id": "P001",
    "nombre": "María González",
    "edad": 35,
    "telefono": "555-0101",
    "email": "maria.g@email.com",
    "fechaRegistro": "2025-01-15"
  },
  {
    "id": "P6F6A",
    "nombre": "Juan Pérez",
    "edad": 28,
    "telefono": "555-4321",
    "email": "juan.perez@email.com",
    "fechaRegistro": "2025-11-12"
  },
  {
    "id": "P003",
    "nombre": "Santiago",
    "edad": 25,
    "telefono": "555-6658",
    "email": "santiago.almazan@email.com",
    "fechaRegistro": "2025-11-15"
  },
  {
    "id": "P004",
    "nombre": "Martha",
    "edad": 30,
    "telefono": "555-9986",
    "email": "martha.chavez@email.com",
    "fechaRegistro": "2025-11-15"
  },
  {
    "id": "P005",
    "nombre": "Julio",
    "edad": 30,
    "telefono": "555-8998",
    "email": "julito@email.com",
    "fechaRegistro": "2025-11-15"
  },
  {
    "id": "P006",
    "nombre": "Julian",
    "edad": 30,
    "telefono": "555-89999",
    "email": "juliansito@email.com",
    "fechaRegistro": "2025-11-15"
  }
]
