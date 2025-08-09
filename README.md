
# 🚀 Local Storage Auth - Sign Up & Sign In (React + Vite)

Este proyecto es una implementación sencilla y funcional de autenticación de usuarios **(registro e inicio de sesión)** usando **Local Storage** como almacenamiento en el navegador.
Está desarrollado con **React**, **Vite** y **JavaScript puro**.

---

## 📌 Características

* 📦 **Registro de usuarios (Sign Up)** guardando datos en `localStorage`
* 🔑 **Inicio de sesión (Sign In)** validando credenciales
* 🔒 **Protección de rutas privadas** (ProtectedRoute)
* 🗑 **Cerrar sesión (Logout)** eliminando la sesión activa
* 🎨 Estilizado con **Tailwind CSS** (o personalizable)
* ⚡ Desarrollado con **Vite** para carga rápida

---

## 🛠 Tecnologías usadas

* [React](https://reactjs.org/)
* [Vite](https://vitejs.dev/)
* [JavaScript](https://developer.mozilla.org/es/docs/Web/JavaScript)
* [Tailwind CSS](https://tailwindcss.com/) (opcional)



## ⚙️ Instalación y uso

1️⃣ **Clonar el repositorio**

```bash
git clone https://github.com/isracraxcker/localstorage-auth.git
cd localstorage-auth
```

2️⃣ **Instalar dependencias**

```bash
npm install
```

3️⃣ **Iniciar servidor de desarrollo**

```bash
npm run dev
```

4️⃣ **Abrir en el navegador**

```
http://localhost:5173
```

---

## 📜 Scripts disponibles

* `npm run dev` → Inicia el servidor de desarrollo
* `npm run build` → Compila el proyecto para producción
* `npm run preview` → Previsualiza la versión de producción

---

## 🔍 Funcionamiento

* **Registro (Sign Up):**
  Guarda el usuario y contraseña en `localStorage` bajo una clave (`app_users`).

* **Inicio de sesión (Sign In):**
  Valida las credenciales contra los usuarios guardados. Si son correctas, crea una sesión (`app_session`).

* **Protección de rutas:**
  Si no hay sesión activa, redirige al login.

* **Cerrar sesión:**
  Elimina `app_session` de `localStorage`.

---

## 📌 Notas

* **Seguridad:**
  Este método **no es seguro** para producción, ya que almacena credenciales en texto plano.
  Es ideal para **proyectos educativos** o prototipos.

* **Mejoras posibles:**

  * Cifrar contraseñas (ej. `bcryptjs`)
  * Manejar tokens simulados
  * Persistencia con backend real





