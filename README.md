# 📩 Contact API - Portfolio Backend

API REST desarrollada para gestionar el envío de mensajes desde un formulario de contacto, con validación de datos, protección contra spam y envío automático de emails.

## 🚀 Demo

🔗 https://contact-husl.onrender.com

---

## 🧠 Descripción

Este proyecto implementa un backend completo para procesar formularios de contacto desde un frontend (portfolio), validando los datos ingresados por el usuario y enviando un email automáticamente mediante un servicio externo.

El objetivo es demostrar el manejo de un flujo real cliente-servidor:

**Frontend → API → Validación → Servicio de Email**

---

## 🛠️ Stack Tecnológico

* **Node.js**
* **Express.js**
* **Zod** → validación de datos
* **Resend** → envío de emails
* **express-rate-limit** → protección anti spam
* **Helmet** → seguridad HTTP
* **CORS** → control de acceso
* **dotenv** → variables de entorno

---

## ⚙️ Funcionalidad

1. El usuario completa un formulario de contacto
2. Se envía una request `POST` al backend
3. El servidor:

   * Valida los datos con Zod
   * Aplica rate limiting para evitar abuso
   * Procesa el envío del email
4. Devuelve una respuesta al cliente indicando éxito o error

---

## 🔌 Endpoints

### `GET /api/contact`

Verifica que la API esté funcionando

**Response:**

```json
"API funcionando"
```

---

### `POST /api/contact`

Envía un mensaje desde el formulario

**Body:**

```json
{
  "name": "Juan Perez",
  "email": "juan@email.com",
  "message": "Hola, este es un mensaje de prueba"
}
```

**Response (200):**

```json
{
  "message": "Mensaje enviado correctamente"
}
```

**Response (400):**

```json
{
  "error": "Error al enviar el mensaje",
  "details": "detalle del error"
}
```

---

## 🔐 Validación de Datos

Se utiliza **Zod** para asegurar que los datos cumplan con:

* `name`: mínimo 2 caracteres
* `email`: formato válido
* `message`: mínimo 10 caracteres

---

## 🛡️ Seguridad

* **Helmet** → protección de headers HTTP
* **CORS** → control de origen de requests
* **Rate Limiting**:

  * 20 requests cada 15 minutos por IP
  * Previene spam y abuso del endpoint

---

## 📧 Envío de Emails

Se utiliza **Resend** como proveedor de emails.

El contenido del mensaje incluye:

* Nombre del usuario
* Email
* Mensaje enviado

---

## 📁 Estructura del Proyecto

backend/
│
├── src/
│   ├── controllers/
│   │   └── contact.controller.js
│   ├── routes/
│   │   └── contact.routes.js
│   ├── services/
│   │   └── email.service.js
│   ├── middlewares/
│   │   └── rateLimit.js
│   ├── utils/
│   │   └── validate.js
│   └── app.js
│
├── server.js
├── .env
├── package.json

---

## 🔧 Variables de Entorno

Crear un archivo `.env` en la raíz con:

```
PORT=3000
RESEND_API_KEY=tu_api_key
FROM_EMAIL=tu_email_verificado
TO_EMAIL=email_destino
```

---

## ▶️ Instalación y uso local

```bash
# Clonar repositorio
git clone <tu-repo>

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Ejecutar en producción
npm start
```

---

## 🧪 Manejo de Errores

* Validación fallida → respuesta 400 con detalle
* Error en envío de email → capturado y retornado
* Respuestas consistentes en formato JSON

---

## 🧠 Decisiones Técnicas

* Se implementó un backend propio en lugar de soluciones como Netlify Forms para:

  * Tener control total sobre validación y lógica
  * Integrar servicios externos (email)
  * Simular un entorno real de producción

* Uso de arquitectura modular:

  * Controllers → lógica
  * Routes → endpoints
  * Services → integración externa
  * Middlewares → lógica transversal

---

## 📌 Posibles mejoras

* Autenticación básica para proteger endpoint
* Logs estructurados (winston / pino)
* Persistencia en base de datos
* Sistema de reintentos para emails fallidos
* Dashboard de mensajes

---

## 👨‍💻 Autor

Desarrollado como parte de portfolio profesional para demostrar manejo de backend y arquitectura básica de APIs.
