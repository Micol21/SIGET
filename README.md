# 📦 SIGET - Sistema de Gestión de Entregas Tecnológicas

SIGET es una aplicación web desarrollada para gestionar la entrega, devolución e inventario de insumos tecnológicos dentro de una organización.

## 🚀 Tecnologías utilizadas

### Backend (API)
- Node.js
- Express
- MongoDB
- JWT (Autenticación)

### Frontend (Web)
- React
- Vite
- TailwindCSS

---

## 📁 Estructura del proyecto
siget/
│
├── apps/
│ ├── api/ # Backend (Node + Express)
│ └── web/ # Frontend (React)
│
├── .gitignore
├── package.json
└── README.md
---

## ⚙️ Configuración del proyecto

### 1. Clonar el repositorio

```bash
git clone https://github.com/Micol21/SIGET.git
cd SIGET

### 2. Configurar variables de entorno
Ir a:

apps/api/

Crear un archivo .env basado en .env.example:

PORT=4000
MONGODB_URI=mongodb://localhost:27017
MONGO_DB_NAME=siget
JWT_SECRET=tu_clave_secreta
JWT_EXPIRES=1d

▶️ Ejecutar el proyecto

cd apps/api
npm install
npm run dev

Servidor corriendo en:

http://localhost:4000

En otra terminal:

cd apps/web
npm install
npm run dev

Aplicación disponible en:

http://localhost:5173

🔐 Funcionalidades principales
Registro y login de usuarios
Gestión de técnicos
Registro de entregas
Devoluciones de insumos
Control de inventario
Reportes
📌 Notas
No se incluyen carpetas node_modules ni archivos .env por seguridad.
Asegurarse de tener MongoDB corriendo localmente.

👩‍💻 Autora

Proyecto desarrollado por Micol Chesta como parte de su formación en Analista de Sistemas.

📄 Licencia

Este proyecto es de uso educativo.
