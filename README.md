# Mi Tiendita React - Proyecto Final

Aplicación web de e-commerce desarrollada con **React**, **Vite**, **React Router** y **Firebase**.

## Funcionalidades principales

- **Catálogo e Inicio:** lectura de productos desde Firebase Firestore, con vista de productos en oferta en Inicio y catálogo completo en Productos.
- **Detalle y Carrito:** control de stock en tiempo real mediante `CartContext`, permitiendo agregar productos desde la tarjeta o el detalle, eliminar ítems individuales y vaciar el carrito.
- **Nosotros:** listado del equipo cargado dinámicamente desde Firestore.
- **Autenticación y Rutas Protegidas:** inicio de sesión y registro con Firebase Authentication `AuthContext`, restringiendo el acceso al panel de gestión.
- **Gestión (CRUD):** creación, edición y eliminación de productos con validaciones y confirmación, más creación y eliminación de cupones de descuento `cupones`.

## Tecnologías utilizadas

- React + Vite
- React Router DOM
- Firebase
- Vercel

## Instalación y ejecución local

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/NicolasBalverdi/pre-entrega-react.git
   cd pre-entrega-react
   ```

2. Instalar las dependencias:
   ```bash
   npm install
   ```

3. Crear un archivo `.env` en la raíz del proyecto con las credenciales de Firebase:
   ```env
   VITE_FIREBASE_API_KEY=tu_api_key
   VITE_FIREBASE_AUTH_DOMAIN=tu_auth_domain
   VITE_FIREBASE_PROJECT_ID=tu_project_id
   VITE_FIREBASE_STORAGE_BUCKET=tu_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=tu_messaging_sender_id
   VITE_FIREBASE_APP_ID=tu_app_id
   ```

4. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```

5. Abrir en el navegador la URL local que muestre la terminal (generalmente `http://localhost:5173`).