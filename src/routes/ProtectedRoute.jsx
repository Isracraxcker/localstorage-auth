// src/routes/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { getCurrentUser } from "../utils/auth";

const ProtectedRoute = ({ children }) => {
  // Obtiene el usuario actualmente autenticado (si existe)
  const user = getCurrentUser();

  // Si no hay usuario autenticado, redirige a la página de login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Si hay usuario, renderiza los componentes hijos protegidos
  return children;
};


export default ProtectedRoute;
