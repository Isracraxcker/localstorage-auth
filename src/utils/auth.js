// src/utils/auth.js

const USERS_KEY = "app_users";
const SESSION_KEY = "app_session";

// Usuario por defecto para login rápido
const defaultUser = {
  id: 1,
  name: "Admin",
  lastName: "Isra",
  username: "admin",
  password: "admin123",
};

// Inicializar usuarios en localStorage si no existen
export function initUsers() {
  const users = JSON.parse(localStorage.getItem(USERS_KEY));
  if (!users) {
    localStorage.setItem(USERS_KEY, JSON.stringify([defaultUser]));
  }
}

// Registrar un nuevo usuario
export function registerUser(name, lastName, username, password) {
  const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];

  const cleanUsername = username.trim().toLowerCase();
  const cleanPassword = password.trim();

  const userExists = users.some(
    (user) => user.username.trim().toLowerCase() === cleanUsername
  );
  if (userExists) {
    return { success: false, message: "El usuario ya existe" };
  }

  const newUser = {
    id: Date.now(),
    name: name.trim(),
    lastName: lastName.trim(),
    username: cleanUsername,
    password: cleanPassword,
  };

  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  return { success: true, message: "Usuario registrado correctamente" };
}

// Validar login
export function loginUser(username, password) {
  const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  const cleanUsername = username.trim().toLowerCase();
  const cleanPassword = password.trim();

  const user = users.find(
    (u) =>
      u.username.trim().toLowerCase() === cleanUsername &&
      u.password.trim() === cleanPassword
  );

  if (user) {
    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify({
        id: user.id,
        name: user.name,
        lastName: user.lastName,
        username: user.username,
      })
    );
    return { success: true };
  }

  return { success: false, message: "Credenciales incorrectas" };
}

// Obtener usuario logueado
export function getCurrentUser() {
  return JSON.parse(localStorage.getItem(SESSION_KEY));
}

// Logout
export function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
}
